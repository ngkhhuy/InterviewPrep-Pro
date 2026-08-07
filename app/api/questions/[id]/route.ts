import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import type { QuestionType, DifficultyLevel, ExperienceLevel } from '@prisma/client'

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    const question = await prisma.question.findUnique({
      where: { id },
      include: {
        cardProgress: {
          where: { userId: session.user.id },
        },
      },
    })

    if (!question) {
      return NextResponse.json({ error: 'Không tìm thấy câu hỏi' }, { status: 404 })
    }

    const userProgress = question.cardProgress[0] || null

    return NextResponse.json({
      question: {
        ...question,
        cardProgress: undefined,
      },
      userProgress,
    })
  } catch (error) {
    console.error('Error fetching question detail:', error)
    return NextResponse.json({ error: 'Đã xảy ra lỗi' }, { status: 500 })
  }
}

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    const existing = await prisma.question.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Không tìm thấy câu hỏi' }, { status: 404 })
    }

    // Only allow edit if user created it and not system default
    if (existing.isDefault || existing.createdBy !== session.user.id) {
      return NextResponse.json(
        { error: 'Không có quyền chỉnh sửa câu hỏi mặc định của hệ thống' },
        { status: 403 }
      )
    }

    const body = await request.json()
    const {
      type,
      topic,
      tags,
      questionText,
      answerText,
      keyPoints,
      cueKeywords,
      defaultTimeLimit,
      difficultyLevel,
      experienceLevel,
      targetRole,
    } = body

    const updated = await prisma.question.update({
      where: { id },
      data: {
        type: type as QuestionType,
        topic,
        tags,
        questionText,
        answerText,
        keyPoints,
        cueKeywords,
        defaultTimeLimit: defaultTimeLimit ? parseInt(defaultTimeLimit, 10) : 90,
        difficultyLevel: difficultyLevel as DifficultyLevel,
        experienceLevel: (experienceLevel as ExperienceLevel) || undefined,
        targetRole: targetRole || undefined,
      },
    })

    return NextResponse.json({ question: updated })
  } catch (error) {
    console.error('Error updating question:', error)
    return NextResponse.json({ error: 'Đã xảy ra lỗi khi cập nhật' }, { status: 500 })
  }
}

export async function DELETE(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { id } = await params

    const existing = await prisma.question.findUnique({ where: { id } })
    if (!existing) {
      return NextResponse.json({ error: 'Không tìm thấy câu hỏi' }, { status: 404 })
    }

    if (existing.isDefault || existing.createdBy !== session.user.id) {
      return NextResponse.json(
        { error: 'Không có quyền xóa câu hỏi mặc định của hệ thống' },
        { status: 403 }
      )
    }

    await prisma.question.delete({ where: { id } })

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error('Error deleting question:', error)
    return NextResponse.json({ error: 'Đã xảy ra lỗi khi xóa' }, { status: 500 })
  }
}
