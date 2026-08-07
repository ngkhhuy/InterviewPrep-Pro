import { prisma } from './db'
import { calculateSRS, createNewCardProgress, isDue, sortCardsByPriority } from './srs'
import type { CardProgress, CardWithQuestion, Rating, TodayStats } from '@/types'
import type { CardStatus, Prisma } from '@prisma/client'

// ============================================
// SRS SERVICE LAYER
// ============================================

interface ReviewMetadata {
  timeSpent: number
  usedCue: boolean
  checkedKeyPoints: number[]
  userNotes?: string
}

/**
 * Lấy danh sách thẻ cần ôn hôm nay cho user, theo thứ tự ưu tiên.
 * Bao gồm: relearning > overdue review > new (giới hạn bởi dailyNewCardLimit).
 */
export async function getDueCards(userId: string): Promise<CardWithQuestion[]> {
  const user = await prisma.user.findUnique({
    where: { id: userId },
  })

  if (!user) {
    return []
  }

  const now = new Date()

  // Lấy tất cả progress của user kèm câu hỏi
  const allProgress = await prisma.userCardProgress.findMany({
    where: { userId },
    include: { question: true },
  })

  // Lấy tất cả câu hỏi chưa từng ôn (new cards)
  const studiedQuestionIds = allProgress.map((p) => p.questionId)
  const newQuestions = await prisma.question.findMany({
    where: {
      id: { notIn: studiedQuestionIds },
    },
    take: user.dailyNewCardLimit,
    orderBy: { createdAt: 'desc' },
  })

  // Build cards:
  // 1. Cards có progress (relearning, review, learning)
  const studiedCards: CardWithQuestion[] = allProgress.map((p) => ({
    ...p.question,
    progress: {
      easeFactor: p.easeFactor,
      interval: p.interval,
      repetitions: p.repetitions,
      status: p.status as CardProgress['status'],
      nextReviewDate: p.nextReviewDate,
      lastReviewDate: p.lastReviewDate,
      lastRating: p.lastRating as CardProgress['lastRating'],
    },
  }))

  // 2. New cards
  const newCards: CardWithQuestion[] = newQuestions.map((q) => ({
    ...q,
    progress: createNewCardProgress(),
  }))

  // Kết hợp, lọc thẻ due, sắp xếp theo ưu tiên
  const dueCards = [...studiedCards, ...newCards].filter((card) =>
    isDue(card.progress, now)
  )

  // Sắp xếp: relearning > review (cũ nhất) > learning > new
  const sorted = sortCardsByPriority(
    dueCards.map((card) => ({ id: card.id, progress: card.progress }))
  )

  // Trả về theo thứ tự đã sắp xếp
  const sortedIds = sorted.map((c) => c.id)
  const cardMap = new Map(dueCards.map((c) => [c.id, c]))
  return sortedIds.map((id) => cardMap.get(id)!).filter(Boolean)
}

/**
 * Xử lý khi user đánh giá 1 thẻ.
 * 1. Tính SRS mới bằng calculateSRS()
 * 2. Cập nhật UserCardProgress trong DB
 * 3. Cập nhật DailyStats
 * 4. Return progress mới
 */
export async function reviewCard(
  userId: string,
  questionId: string,
  rating: Rating,
  sessionId?: string,
  metadata: ReviewMetadata = { timeSpent: 0, usedCue: false, checkedKeyPoints: [] }
) {
  const now = new Date()

  // Lấy progress hiện tại hoặc tạo mới
  let progress = await prisma.userCardProgress.findUnique({
    where: {
      userId_questionId: { userId, questionId },
    },
  })

  let isNewCard = false

  if (!progress) {
    isNewCard = true
    const newProgress = createNewCardProgress()
    progress = await prisma.userCardProgress.create({
      data: {
        userId,
        questionId,
        easeFactor: newProgress.easeFactor,
        interval: newProgress.interval,
        repetitions: newProgress.repetitions,
        status: newProgress.status as CardStatus,
      },
    })
  }

  // Tính SRS mới
  const cardProgress: CardProgress = {
    easeFactor: progress.easeFactor,
    interval: progress.interval,
    repetitions: progress.repetitions,
    status: progress.status as CardProgress['status'],
    nextReviewDate: progress.nextReviewDate,
    lastReviewDate: progress.lastReviewDate,
    lastRating: progress.lastRating as CardProgress['lastRating'],
  }

  const srsUpdate = calculateSRS(cardProgress, rating, now)

  // Lưu snapshot cũ để undo (dùng global memory - 1 snapshot gần nhất)
  undoSnapshot = {
    userId,
    questionId,
    easeFactor: progress.easeFactor,
    interval: progress.interval,
    repetitions: progress.repetitions,
    status: progress.status as CardStatus,
    nextReviewDate: progress.nextReviewDate,
    lastReviewDate: progress.lastReviewDate,
    lastRating: progress.lastRating as CardProgress['lastRating'],
    totalReviews: progress.totalReviews,
    againCount: progress.againCount,
    hardCount: progress.hardCount,
    goodCount: progress.goodCount,
  }

  // Cập nhật progress trong DB
  const ratingCountUpdate: Prisma.UserCardProgressUpdateInput = {}
  if (rating === 'again') ratingCountUpdate.againCount = { increment: 1 }
  if (rating === 'hard') ratingCountUpdate.hardCount = { increment: 1 }
  if (rating === 'good') ratingCountUpdate.goodCount = { increment: 1 }

  const updated = await prisma.userCardProgress.update({
    where: { id: progress.id },
    data: {
      easeFactor: srsUpdate.easeFactor,
      interval: srsUpdate.interval,
      repetitions: srsUpdate.repetitions,
      status: srsUpdate.status,
      nextReviewDate: srsUpdate.nextReviewDate,
      lastReviewDate: now,
      lastRating: rating,
      totalReviews: { increment: 1 },
      ...ratingCountUpdate,
    },
  })

  // Lưu SessionReview nếu có session
  if (sessionId) {
    await prisma.sessionReview.create({
      data: {
        sessionId,
        questionId,
        rating: rating,
        timeSpent: metadata.timeSpent,
        usedCue: metadata.usedCue,
        checkedKeyPoints: metadata.checkedKeyPoints,
        userNotes: metadata.userNotes,
      },
    })

    // Cập nhật StudySession counts
    const session = await prisma.studySession.findUnique({
      where: { id: sessionId },
    })
    if (session) {
      const counts: Prisma.StudySessionUpdateInput = {}
      if (rating === 'again') counts.againCount = { increment: 1 }
      if (rating === 'hard') counts.hardCount = { increment: 1 }
      if (rating === 'good') counts.goodCount = { increment: 1 }
      counts.totalCards = { increment: 1 }

      await prisma.studySession.update({
        where: { id: sessionId },
        data: counts,
      })
    }
  }

  // Cập nhật DailyStats
  await updateDailyStats(userId, rating, isNewCard, now)

  return {
    easeFactor: updated.easeFactor,
    interval: updated.interval,
    repetitions: updated.repetitions,
    status: updated.status,
    nextReviewDate: updated.nextReviewDate!,
  }
}

// Snapshot cho undo
interface UndoSnapshot {
  userId: string
  questionId: string
  easeFactor: number
  interval: number
  repetitions: number
  status: CardStatus
  nextReviewDate: Date | null
  lastReviewDate: Date | null
  lastRating: Rating | null
  totalReviews: number
  againCount: number
  hardCount: number
  goodCount: number
}

let undoSnapshot: UndoSnapshot | null = null

/**
 * Hoàn tác đánh giá cuối cùng.
 * Khôi phục UserCardProgress về trạng thái trước đó.
 * Chỉ undo được 1 lần (lần đánh giá gần nhất).
 */
export async function undoLastReview(userId: string): Promise<boolean> {
  if (!undoSnapshot || undoSnapshot.userId !== userId) {
    return false
  }

  const snapshot = undoSnapshot

  await prisma.userCardProgress.update({
    where: {
      userId_questionId: {
        userId: snapshot.userId,
        questionId: snapshot.questionId,
      },
    },
    data: {
      easeFactor: snapshot.easeFactor,
      interval: snapshot.interval,
      repetitions: snapshot.repetitions,
      status: snapshot.status,
      nextReviewDate: snapshot.nextReviewDate,
      lastReviewDate: snapshot.lastReviewDate,
      lastRating: snapshot.lastRating,
      totalReviews: snapshot.totalReviews,
      againCount: snapshot.againCount,
      hardCount: snapshot.hardCount,
      goodCount: snapshot.goodCount,
    },
  })

  undoSnapshot = null
  return true
}

/**
 * Cập nhật DailyStats cho user.
 */
async function updateDailyStats(
  userId: string,
  rating: Rating,
  isNewCard: boolean,
  date: Date
) {
  const startOfDay = new Date(date)
  startOfDay.setHours(0, 0, 0, 0)

  const dailyStats = await prisma.dailyStats.findUnique({
    where: {
      userId_date: { userId, date: startOfDay },
    },
  })

  const updateData: Prisma.DailyStatsUpdateInput = {}

  if (isNewCard) {
    updateData.newCardsStudied = { increment: 1 }
  } else {
    updateData.reviewCardsStudied = { increment: 1 }
  }

  if (rating === 'again') updateData.againCount = { increment: 1 }
  if (rating === 'hard') updateData.hardCount = { increment: 1 }
  if (rating === 'good') updateData.goodCount = { increment: 1 }

  // Tính streak
  const streak = await calculateStreak(userId, date)

  if (dailyStats) {
    await prisma.dailyStats.update({
      where: { id: dailyStats.id },
      data: { ...updateData, streakDay: streak },
    })
  } else {
    await prisma.dailyStats.create({
      data: {
        userId,
        date: startOfDay,
        streakDay: streak,
        newCardsStudied: isNewCard ? 1 : 0,
        reviewCardsStudied: isNewCard ? 0 : 1,
        againCount: rating === 'again' ? 1 : 0,
        hardCount: rating === 'hard' ? 1 : 0,
        goodCount: rating === 'good' ? 1 : 0,
      },
    })
  }
}

/**
 * Tính streak dựa trên các ngày liên tiếp có ôn tập.
 */
async function calculateStreak(userId: string, date: Date): Promise<number> {
  const allStats = await prisma.dailyStats.findMany({
    where: { userId },
    orderBy: { date: 'desc' },
  })

  if (allStats.length === 0) {
    return 1
  }

  const today = new Date(date)
  today.setHours(0, 0, 0, 0)

  // Tính streak từ hôm nay trở về trước
  let streak = 0
  let cursor = today

  // Kiểm tra hôm nay hoặc hôm qua
  const todayStr = today.toDateString()
  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  // Nếu hôm nay chưa ôn nhưng hôm qua có → streak vẫn giữ
  const hasToday = allStats.some((s) => new Date(s.date).toDateString() === todayStr)

  if (hasToday) {
    cursor = today
  } else {
    // Kiểm tra hôm qua
    const yesterdayStr = yesterday.toDateString()
    const hasYesterday = allStats.some(
      (s) => new Date(s.date).toDateString() === yesterdayStr
    )
    if (!hasYesterday) {
      return hasToday ? 1 : 0
    }
    cursor = yesterday
  }

  // Đếm ngược liên tiếp
  while (true) {
    const cursorStr = cursor.toDateString()
    const hasCursor = allStats.some((s) => new Date(s.date).toDateString() === cursorStr)
    if (!hasCursor) break
    streak++
    cursor.setDate(cursor.getDate() - 1)
  }

  return streak
}

/**
 * Lấy thống kê hôm nay cho user.
 */
export async function getTodayStats(userId: string): Promise<TodayStats> {
  const startOfDay = new Date()
  startOfDay.setHours(0, 0, 0, 0)

  const [dailyStats, dueCards] = await Promise.all([
    prisma.dailyStats.findUnique({
      where: {
        userId_date: { userId, date: startOfDay },
      },
    }),
    getDueCards(userId),
  ])

  return {
    newCardsStudied: dailyStats?.newCardsStudied ?? 0,
    reviewCardsStudied: dailyStats?.reviewCardsStudied ?? 0,
    totalDue: dueCards.length,
    streakDays: dailyStats?.streakDay ?? 0,
  }
}

/**
 * Tạo hoặc lấy DailyStats cho ngày hôm nay.
 */
export async function getOrCreateDailyStats(userId: string) {
  const startOfDay = new Date()
  startOfDay.setHours(0, 0, 0, 0)

  let dailyStats = await prisma.dailyStats.findUnique({
    where: {
      userId_date: { userId, date: startOfDay },
    },
  })

  if (!dailyStats) {
    const streak = await calculateStreak(userId, new Date())
    dailyStats = await prisma.dailyStats.create({
      data: {
        userId,
        date: startOfDay,
        streakDay: streak,
      },
    })
  }

  return dailyStats
}