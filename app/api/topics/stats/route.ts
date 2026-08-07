import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { isDue } from '@/lib/srs'
import type { QuestionType } from '@prisma/client'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const userId = session.user.id
    const now = new Date()

    // Fetch all questions and user card progresses
    const [questions, progresses] = await Promise.all([
      prisma.question.findMany(),
      prisma.userCardProgress.findMany({ where: { userId } }),
    ])

    const progressMap = new Map(progresses.map((p) => [p.questionId, p]))

    // Define main types
    const questionTypes: QuestionType[] = ['behavioral', 'technical', 'situational', 'brainteaser']

    const topicsStats = questionTypes.map((type) => {
      const typeQuestions = questions.filter((q) => q.type === type)
      let dueCount = 0
      let masteredCount = 0

      // Subtopics count
      const subtopicMap = new Map<string, number>()

      for (const q of typeQuestions) {
        subtopicMap.set(q.topic, (subtopicMap.get(q.topic) ?? 0) + 1)

        const p = progressMap.get(q.id)
        if (!p) {
          dueCount++
        } else {
          const cardProgress = {
            easeFactor: p.easeFactor,
            interval: p.interval,
            repetitions: p.repetitions,
            status: p.status as 'new_card' | 'learning' | 'review' | 'relearning',
            nextReviewDate: p.nextReviewDate,
            lastReviewDate: p.lastReviewDate,
            lastRating: p.lastRating as 'again' | 'hard' | 'good' | null,
          }
          if (isDue(cardProgress, now)) {
            dueCount++
          }
          if (p.interval >= 21) {
            masteredCount++
          }
        }
      }

      const subtopics = Array.from(subtopicMap.entries()).map(([name, count]) => ({
        name,
        count,
      }))

      return {
        type,
        totalQuestions: typeQuestions.length,
        dueCount,
        masteredCount,
        subtopics,
      }
    })

    return NextResponse.json({ topics: topicsStats })
  } catch (error) {
    console.error('Error fetching topic stats:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi lấy thống kê chủ đề' },
      { status: 500 }
    )
  }
}
