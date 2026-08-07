import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ sessionId: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { sessionId } = await params

    const studySession = await prisma.studySession.findUnique({
      where: { id: sessionId },
      include: { reviews: true },
    })

    if (!studySession || studySession.userId !== session.user.id) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    const endedAt = new Date()
    const durationSeconds = Math.round(
      (endedAt.getTime() - new Date(studySession.startedAt).getTime()) / 1000
    )

    const updated = await prisma.studySession.update({
      where: { id: sessionId },
      data: {
        endedAt,
        averageTimePerCard:
          studySession.reviews.length > 0
            ? durationSeconds / studySession.reviews.length
            : 0,
      },
    })

    return NextResponse.json({
      success: true,
      summary: {
        totalCards: updated.totalCards,
        goodCount: updated.goodCount,
        againCount: updated.againCount,
        duration: durationSeconds,
      },
    })
  } catch (error) {
    console.error('Error ending mock session:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi kết thúc phiên phỏng vấn' },
      { status: 500 }
    )
  }
}
