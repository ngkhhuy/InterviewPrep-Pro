import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { reviewCard } from '@/lib/srs-service'
import { formatInterval } from '@/lib/srs'
import type { Rating } from '@/types'

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { questionId, rating, sessionId, timeSpent, usedCue, checkedKeyPoints, userNotes } = body

    if (!questionId || !rating) {
      return NextResponse.json(
        { error: 'questionId và rating là bắt buộc' },
        { status: 400 }
      )
    }

    if (!['again', 'hard', 'good'].includes(rating)) {
      return NextResponse.json(
        { error: 'rating phải là again, hard, hoặc good' },
        { status: 400 }
      )
    }

    const newProgress = await reviewCard(
      session.user.id,
      questionId,
      rating as Rating,
      sessionId,
      {
        timeSpent: timeSpent ?? 0,
        usedCue: usedCue ?? false,
        checkedKeyPoints: checkedKeyPoints ?? [],
        userNotes: userNotes ?? '',
      }
    )

    return NextResponse.json({
      success: true,
      newProgress,
      nextReviewFormatted: formatInterval(newProgress.interval),
    })
  } catch (error) {
    console.error('Error reviewing card:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi đánh giá thẻ' },
      { status: 500 }
    )
  }
}
