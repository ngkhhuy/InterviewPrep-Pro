import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { reviewCard } from '@/lib/srs-service'
import type { Rating } from '@/types'

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const { sessionId, questionId, rating, timeSpent, checkedKeyPoints } = body

    if (!questionId || !rating) {
      return NextResponse.json(
        { error: 'questionId và rating là bắt buộc' },
        { status: 400 }
      )
    }

    const srsRating: Rating = rating === 'good' || rating === 'passed' ? 'good' : 'again'

    await reviewCard(
      session.user.id,
      questionId,
      srsRating,
      sessionId,
      {
        timeSpent: timeSpent ?? 0,
        usedCue: false,
        checkedKeyPoints: checkedKeyPoints ?? [],
      }
    )

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error reviewing mock question:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi đánh giá câu hỏi' },
      { status: 500 }
    )
  }
}
