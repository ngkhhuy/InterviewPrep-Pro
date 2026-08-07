import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { createNewCardProgress } from '@/lib/srs'

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id: questionId } = await params
    const userId = session.user.id
    const now = new Date()

    let progress = await prisma.userCardProgress.findUnique({
      where: {
        userId_questionId: { userId, questionId },
      },
    })

    if (!progress) {
      const defaultP = createNewCardProgress()
      progress = await prisma.userCardProgress.create({
        data: {
          userId,
          questionId,
          easeFactor: defaultP.easeFactor,
          interval: 0,
          repetitions: 0,
          status: 'relearning',
          nextReviewDate: now,
        },
      })
    } else {
      progress = await prisma.userCardProgress.update({
        where: { id: progress.id },
        data: {
          nextReviewDate: now,
          status: 'relearning',
        },
      })
    }

    return NextResponse.json({ success: true, progress })
  } catch (error) {
    console.error('Error setting card due now:', error)
    return NextResponse.json({ error: 'Đã xảy ra lỗi' }, { status: 500 })
  }
}
