import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function PATCH(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    const studySession = await prisma.studySession.findUnique({
      where: { id },
    })

    if (!studySession || studySession.userId !== session.user.id) {
      return NextResponse.json({ error: 'Session not found' }, { status: 404 })
    }

    const body = await request.json()

    const updated = await prisma.studySession.update({
      where: { id },
      data: {
        endedAt: body.endedAt ? new Date(body.endedAt) : new Date(),
      },
    })

    return NextResponse.json({ success: true, session: updated })
  } catch (error) {
    console.error('Error ending study session:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi kết thúc phiên' },
      { status: 500 }
    )
  }
}
