import type { CardProgress, CardStatus, Rating, SRSUpdate } from '@/types'

// ============================================
// SM-2 Spaced Repetition Algorithm
// ============================================

// Ánh xạ Rating → Quality score
const RATING_QUALITY: Record<Rating, number> = {
  again: 1,
  hard: 3,
  good: 5,
}

// Interval cho lần Again (≈ 10 phút tính bằng ngày)
const AGAIN_INTERVAL_DAYS = 10 / (60 * 24) // 0.00694... ≈ 0.007

// Ease Factor tối thiểu
const MIN_EASE_FACTOR = 1.3

// Ease Factor khởi tạo
const DEFAULT_EASE_FACTOR = 2.5

/**
 * Tính toán SRS mới dựa trên đánh giá hiện tại.
 */
export function calculateSRS(
  progress: CardProgress,
  rating: Rating,
  now: Date = new Date()
): SRSUpdate {
  const q = RATING_QUALITY[rating]
  let { easeFactor, interval, repetitions, status } = progress

  // Bước 1: Cập nhật Ease Factor (chỉ khi q >= 3)
  if (q >= 3) {
    easeFactor = easeFactor + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02))
    if (easeFactor < MIN_EASE_FACTOR) {
      easeFactor = MIN_EASE_FACTOR
    }
  }

  // Bước 2: Cập nhật Interval & Repetitions
  if (rating === 'good') {
    repetitions += 1
    if (repetitions === 1) {
      interval = 1
    } else if (repetitions === 2) {
      interval = 3
    } else {
      interval = interval * easeFactor
    }
  } else if (rating === 'hard') {
    repetitions += 1
    if (repetitions === 1) {
      interval = 1
    } else if (repetitions === 2) {
      interval = 2
    } else {
      interval = interval * 1.2 // tăng chậm hơn
    }
  } else {
    // again
    repetitions = 0
    interval = AGAIN_INTERVAL_DAYS
  }

  // Bước 3: Cập nhật Status
  if (rating === 'again') {
    status = progress.status === 'review' ? 'relearning' : 'learning'
  } else {
    status = interval >= 1 ? 'review' : 'learning'
  }

  // Bước 4: Tính nextReviewDate
  const nextReviewDate = new Date(now.getTime() + interval * 24 * 60 * 60 * 1000)

  return {
    easeFactor,
    interval,
    repetitions,
    status,
    nextReviewDate,
  }
}

/**
 * Tạo CardProgress mặc định cho thẻ mới.
 */
export function createNewCardProgress(): CardProgress {
  return {
    easeFactor: DEFAULT_EASE_FACTOR,
    interval: 0,
    repetitions: 0,
    status: 'new_card',
    nextReviewDate: null,
    lastReviewDate: null,
    lastRating: null,
  }
}

/**
 * Kiểm tra thẻ có đến hạn ôn không.
 */
export function isDue(progress: CardProgress, now: Date = new Date()): boolean {
  if (progress.status === 'new_card') return true
  if (progress.nextReviewDate === null) return true
  return progress.nextReviewDate.getTime() <= now.getTime()
}

/**
 * Sắp xếp thẻ theo thứ tự ưu tiên:
 * relearning (urgent) > overdue review (cũ nhất trước) > new_card
 */
export function sortCardsByPriority(
  cards: Array<{ id: string; progress: CardProgress }>
): Array<{ id: string; progress: CardProgress }> {
  const priorityMap: Record<CardStatus, number> = {
    relearning: 0,
    review: 1,
    learning: 2,
    new_card: 3,
  }

  return [...cards].sort((a, b) => {
    const pa = priorityMap[a.progress.status]
    const pb = priorityMap[b.progress.status]

    if (pa !== pb) return pa - pb

    // Cùng status review: overdue lâu nhất trước
    if (a.progress.status === 'review' && b.progress.status === 'review') {
      const da = a.progress.nextReviewDate?.getTime() ?? 0
      const db = b.progress.nextReviewDate?.getTime() ?? 0
      return da - db
    }

    return 0
  })
}

/**
 * Format interval (ngày) thành chuỗi đọc được.
 */
export function formatInterval(intervalDays: number): string {
  if (intervalDays < 1 / 24) {
    // < 1 giờ → phút
    const minutes = Math.round(intervalDays * 24 * 60)
    return `${minutes} phút`
  }

  if (intervalDays < 1) {
    // < 1 ngày → giờ
    const hours = Math.round(intervalDays * 24)
    return `${hours} giờ`
  }

  if (intervalDays < 7) {
    // < 1 tuần → ngày
    if (Number.isInteger(intervalDays)) {
      return `${intervalDays} ngày`
    }
    return `${intervalDays} ngày`
  }

  if (intervalDays < 30) {
    // < 1 tháng → tuần
    const weeks = Math.round(intervalDays / 7)
    return `${weeks} tuần`
  }

  if (intervalDays < 365) {
    // < 1 năm → tháng
    const months = Math.round(intervalDays / 30)
    return `${months} tháng`
  }

  // >= 1 năm
  const years = Math.round(intervalDays / 365)
  return `${years} năm`
}

/**
 * Format nextReviewDate thành chuỗi tương đối.
 */
export function formatNextReview(date: Date, now: Date = new Date()): string {
  const diffMs = date.getTime() - now.getTime()
  const diffMin = Math.floor(diffMs / (60 * 1000))
  const diffHour = Math.floor(diffMs / (60 * 60 * 1000))
  const diffDay = Math.floor(diffMs / (24 * 60 * 60 * 1000))
  const diffWeek = Math.floor(diffDay / 7)

  if (diffMin < 1) return 'trong ít phút'
  if (diffMin < 60) return `trong ${diffMin} phút`
  if (diffHour < 24) return `trong ${diffHour} giờ`
  if (diffDay < 7) return `trong ${diffDay} ngày`
  return `trong ${diffWeek} tuần`
}