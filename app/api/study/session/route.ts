import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import type { StudyMode } from '@prisma/client'

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const mode = (body.mode ?? 'flashcard') as StudyMode

    const studySession = await prisma.studySession.create({
      data: {
        userId: session.user.id,
        mode,
        topicFilter: body.topicFilter ?? null,
      },
    })

    return NextResponse.json({ sessionId: studySession.id })
  } catch (error) {
    console.error('Error creating study session:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi tạo phiên học' },
      { status: 500 }
    )
  }
}
