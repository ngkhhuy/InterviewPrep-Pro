import { describe, expect, test } from 'vitest'
import {
  calculateSRS,
  createNewCardProgress,
  formatInterval,
  formatNextReview,
  isDue,
  sortCardsByPriority,
} from '../srs'
import type { CardProgress } from '@/types'

// Helper: tạo CardProgress với các giá trị tùy chỉnh
function makeProgress(overrides: Partial<CardProgress> = {}): CardProgress {
  return {
    easeFactor: 2.5,
    interval: 0,
    repetitions: 0,
    status: 'new_card',
    nextReviewDate: null,
    lastReviewDate: null,
    lastRating: null,
    ...overrides,
  }
}

describe('calculateSRS', () => {
  describe('Thẻ mới (new_card) - lần ôn đầu tiên', () => {
    test('Bấm Good → interval = 1 ngày, status = review, repetitions = 1', () => {
      const result = calculateSRS(makeProgress(), 'good', new Date('2026-08-07T00:00:00Z'))
      expect(result.interval).toBe(1)
      expect(result.status).toBe('review')
      expect(result.repetitions).toBe(1)
      expect(result.nextReviewDate).toEqual(new Date('2026-08-08T00:00:00Z'))
    })

    test('Bấm Hard → interval = 1 ngày, status = review, repetitions = 1', () => {
      const result = calculateSRS(makeProgress(), 'hard', new Date('2026-08-07T00:00:00Z'))
      expect(result.interval).toBe(1)
      expect(result.status).toBe('review')
      expect(result.repetitions).toBe(1)
    })

    test('Bấm Again → interval ≈ 10 phút, status = learning, repetitions = 0', () => {
      const result = calculateSRS(makeProgress(), 'again', new Date('2026-08-07T00:00:00Z'))
      expect(result.interval).toBeCloseTo(10 / (60 * 24), 5)
      expect(result.status).toBe('learning')
      expect(result.repetitions).toBe(0)
    })
  })

  describe('Thẻ đang learning', () => {
    test('Bấm Good sau Again → interval = 1 ngày, status = review', () => {
      const progress = makeProgress({
        status: 'learning',
        interval: 10 / (60 * 24),
        repetitions: 0,
      })
      const result = calculateSRS(progress, 'good', new Date('2026-08-07T00:00:00Z'))
      expect(result.interval).toBe(1)
      expect(result.status).toBe('review')
      expect(result.repetitions).toBe(1)
    })

    test('Bấm Again liên tiếp → luôn giữ interval ≈ 10 phút', () => {
      const progress = makeProgress({
        status: 'learning',
        interval: 10 / (60 * 24),
        repetitions: 0,
      })
      const result1 = calculateSRS(progress, 'again', new Date('2026-08-07T00:00:00Z'))
      expect(result1.interval).toBeCloseTo(10 / (60 * 24), 5)
      expect(result1.status).toBe('learning')

      const result2 = calculateSRS(
        { ...progress, ...result1 },
        'again',
        new Date('2026-08-07T00:10:00Z')
      )
      expect(result2.interval).toBeCloseTo(10 / (60 * 24), 5)
      expect(result2.status).toBe('learning')
    })
  })

  describe('Thẻ đang review - ôn theo lịch', () => {
    test('Good lần 2 → interval = 3 ngày', () => {
      const progress = makeProgress({
        status: 'review',
        interval: 1,
        repetitions: 1,
      })
      const result = calculateSRS(progress, 'good', new Date('2026-08-08T00:00:00Z'))
      expect(result.interval).toBe(3)
      expect(result.repetitions).toBe(2)
    })

    test('Good lần 3 → interval = 3 × EF', () => {
      const progress = makeProgress({
        status: 'review',
        interval: 3,
        repetitions: 2,
        easeFactor: 2.5,
      })
      const result = calculateSRS(progress, 'good', new Date('2026-08-11T00:00:00Z'))
      // EF mới = 2.5 + (0.1 - 0) = 2.6
      expect(result.easeFactor).toBeCloseTo(2.6, 5)
      expect(result.interval).toBeCloseTo(3 * 2.6, 5)
      expect(result.repetitions).toBe(3)
    })

    test('Good lần 4 → interval tiếp tục tăng', () => {
      const progress = makeProgress({
        status: 'review',
        interval: 3 * 2.6,
        repetitions: 3,
        easeFactor: 2.6,
      })
      const result = calculateSRS(progress, 'good', new Date('2026-08-19T00:00:00Z'))
      // EF mới = 2.6 + 0.1 = 2.7
      expect(result.easeFactor).toBeCloseTo(2.7, 5)
      expect(result.interval).toBeCloseTo(3 * 2.6 * 2.7, 5)
      expect(result.repetitions).toBe(4)
    })

    test('Hard → interval = interval_cũ × 1.2 (tăng chậm)', () => {
      const progress = makeProgress({
        status: 'review',
        interval: 3,
        repetitions: 2,
      })
      const result = calculateSRS(progress, 'hard', new Date('2026-08-11T00:00:00Z'))
      expect(result.interval).toBeCloseTo(3 * 1.2, 5)
      expect(result.repetitions).toBe(3)
    })

    test('Again → reset repetitions = 0, status = relearning, interval ≈ 10 phút', () => {
      const progress = makeProgress({
        status: 'review',
        interval: 3,
        repetitions: 2,
      })
      const result = calculateSRS(progress, 'again', new Date('2026-08-11T00:00:00Z'))
      expect(result.repetitions).toBe(0)
      expect(result.status).toBe('relearning')
      expect(result.interval).toBeCloseTo(10 / (60 * 24), 5)
    })
  })

  describe('Ease Factor', () => {
    test('Good liên tục → EF tăng dần (tối đa không giới hạn)', () => {
      let progress = makeProgress()
      let prevEF = 2.5

      for (let i = 0; i < 5; i++) {
        const result = calculateSRS(progress, 'good', new Date('2026-08-07T00:00:00Z'))
        expect(result.easeFactor).toBeGreaterThan(prevEF)
        prevEF = result.easeFactor
        progress = { ...progress, ...result }
      }
    })

    test('Hard liên tục → EF giảm dần cho đến khi đạt sàn 1.3 rồi giữ nguyên', () => {
      let progress = makeProgress()
      let prevEF = 2.5
      let reachedFloor = false

      for (let i = 0; i < 10; i++) {
        const result = calculateSRS(progress, 'hard', new Date('2026-08-07T00:00:00Z'))
        // EF luôn >= sàn 1.3
        expect(result.easeFactor).toBeGreaterThanOrEqual(1.3)

        // Trước khi đạt sàn, EF giảm dần
        if (!reachedFloor) {
          expect(result.easeFactor).toBeLessThan(prevEF)
          if (result.easeFactor === 1.3) {
            reachedFloor = true
          }
        } else {
          // Sau khi đạt sàn, EF giữ nguyên 1.3
          expect(result.easeFactor).toBe(1.3)
        }

        prevEF = result.easeFactor
        progress = { ...progress, ...result }
      }

      // Sau nhiều lần Hard, EF phải đạt sàn
      expect(prevEF).toBe(1.3)
    })

    test('Again → EF không thay đổi', () => {
      const progress = makeProgress({ easeFactor: 2.5 })
      const result = calculateSRS(progress, 'again', new Date('2026-08-07T00:00:00Z'))
      expect(result.easeFactor).toBe(2.5)
    })

    test('EF không bao giờ dưới 1.3', () => {
      const progress = makeProgress({ easeFactor: 1.3, status: 'review', interval: 1, repetitions: 1 })
      const result = calculateSRS(progress, 'hard', new Date('2026-08-07T00:00:00Z'))
      expect(result.easeFactor).toBeGreaterThanOrEqual(1.3)
    })
  })

  describe('Edge cases', () => {
    test('Thẻ overdue (quá hạn 5 ngày) bấm Good → interval tính dựa trên interval cũ, không phải thời gian thực tế', () => {
      const progress = makeProgress({
        status: 'review',
        interval: 3,
        repetitions: 2,
        nextReviewDate: new Date('2026-08-02T00:00:00Z'), // 5 ngày trước
      })
      const result = calculateSRS(progress, 'good', new Date('2026-08-07T00:00:00Z'))
      // interval = 3 × EF mới, không phải 5 × EF
      expect(result.interval).toBeCloseTo(3 * 2.6, 5)
    })

    test('Interval rất lớn (> 365 ngày) vẫn tính đúng', () => {
      const progress = makeProgress({
        status: 'review',
        interval: 400,
        repetitions: 5,
        easeFactor: 2.5,
      })
      const result = calculateSRS(progress, 'good', new Date('2026-08-07T00:00:00Z'))
      expect(result.interval).toBeCloseTo(400 * 2.6, 5)
      expect(result.nextReviewDate.getTime()).toBeGreaterThan(
        new Date('2027-08-07T00:00:00Z').getTime()
      )
    })

    test('Nhiều lần Again liên tiếp rồi Good → recovery đúng', () => {
      let progress = makeProgress()
      for (let i = 0; i < 3; i++) {
        const result = calculateSRS(progress, 'again', new Date('2026-08-07T00:00:00Z'))
        progress = { ...progress, ...result }
      }
      expect(progress.repetitions).toBe(0)
      expect(progress.status).toBe('learning')

      const result = calculateSRS(progress, 'good', new Date('2026-08-07T00:10:00Z'))
      expect(result.repetitions).toBe(1)
      expect(result.interval).toBe(1)
      expect(result.status).toBe('review')
    })
  })
})

describe('isDue', () => {
  test('Thẻ new_card → luôn due', () => {
    expect(isDue(makeProgress())).toBe(true)
  })

  test('Thẻ có nextReviewDate trong quá khứ → due', () => {
    const progress = makeProgress({
      status: 'review',
      nextReviewDate: new Date('2026-08-06T00:00:00Z'),
    })
    expect(isDue(progress, new Date('2026-08-07T00:00:00Z'))).toBe(true)
  })

  test('Thẻ có nextReviewDate trong tương lai → không due', () => {
    const progress = makeProgress({
      status: 'review',
      nextReviewDate: new Date('2026-08-08T00:00:00Z'),
    })
    expect(isDue(progress, new Date('2026-08-07T00:00:00Z'))).toBe(false)
  })

  test('Thẻ có nextReviewDate = null → due', () => {
    const progress = makeProgress({
      status: 'learning',
      nextReviewDate: null,
    })
    expect(isDue(progress)).toBe(true)
  })
})

describe('sortCardsByPriority', () => {
  test('relearning cards xếp trước review cards', () => {
    const cards = [
      { id: '1', progress: makeProgress({ status: 'review' as const }) },
      { id: '2', progress: makeProgress({ status: 'relearning' as const }) },
    ]
    const sorted = sortCardsByPriority(cards)
    expect(sorted[0].id).toBe('2')
    expect(sorted[1].id).toBe('1')
  })

  test('review cards xếp trước new cards', () => {
    const cards = [
      { id: '1', progress: makeProgress({ status: 'new_card' as const }) },
      { id: '2', progress: makeProgress({ status: 'review' as const }) },
    ]
    const sorted = sortCardsByPriority(cards)
    expect(sorted[0].id).toBe('2')
    expect(sorted[1].id).toBe('1')
  })

  test('Trong nhóm review, overdue lâu nhất xếp trước', () => {
    const cards = [
      {
        id: '1',
        progress: makeProgress({
          status: 'review' as const,
          nextReviewDate: new Date('2026-08-05T00:00:00Z'),
        }),
      },
      {
        id: '2',
        progress: makeProgress({
          status: 'review' as const,
          nextReviewDate: new Date('2026-08-01T00:00:00Z'),
        }),
      },
      {
        id: '3',
        progress: makeProgress({
          status: 'review' as const,
          nextReviewDate: new Date('2026-08-03T00:00:00Z'),
        }),
      },
    ]
    const sorted = sortCardsByPriority(cards)
    expect(sorted.map((c) => c.id)).toEqual(['2', '3', '1'])
  })
})

describe('formatInterval', () => {
  test('0.007 → "10 phút"', () => {
    expect(formatInterval(0.007)).toBe('10 phút')
  })

  test('1 → "1 ngày"', () => {
    expect(formatInterval(1)).toBe('1 ngày')
  })

  test('7 → "1 tuần"', () => {
    expect(formatInterval(7)).toBe('1 tuần')
  })

  test('30 → "1 tháng"', () => {
    expect(formatInterval(30)).toBe('1 tháng')
  })
})

describe('formatNextReview', () => {
  const now = new Date('2026-08-07T00:00:00Z')

  test('Trong 10 phút', () => {
    const date = new Date('2026-08-07T00:10:00Z')
    expect(formatNextReview(date, now)).toBe('trong 10 phút')
  })

  test('Trong 5 giờ', () => {
    const date = new Date('2026-08-07T05:00:00Z')
    expect(formatNextReview(date, now)).toBe('trong 5 giờ')
  })

  test('Trong 3 ngày', () => {
    const date = new Date('2026-08-10T00:00:00Z')
    expect(formatNextReview(date, now)).toBe('trong 3 ngày')
  })

  test('Trong 2 tuần', () => {
    const date = new Date('2026-08-21T00:00:00Z')
    expect(formatNextReview(date, now)).toBe('trong 2 tuần')
  })
})