import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { undoLastReview } from '@/lib/srs-service'

export async function POST() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const success = await undoLastReview(session.user.id)

    if (!success) {
      return NextResponse.json(
        { error: 'Không có đánh giá nào để hoàn tác' },
        { status: 400 }
      )
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error undoing review:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi hoàn tác' },
      { status: 500 }
    )
  }
}
