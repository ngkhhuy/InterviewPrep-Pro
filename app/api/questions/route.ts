import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import type { QuestionType, DifficultyLevel, ExperienceLevel, Prisma } from '@prisma/client'

export async function GET(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search') || ''
    const type = searchParams.get('type') || ''
    const topic = searchParams.get('topic') || ''
    const difficulty = searchParams.get('difficulty') || ''
    const experienceLevel = searchParams.get('experienceLevel') || ''
    const targetRole = searchParams.get('targetRole') || ''
    const sort = searchParams.get('sort') || 'newest'
    const page = parseInt(searchParams.get('page') || '1', 10)
    const limit = parseInt(searchParams.get('limit') || '20', 10)

    // Build Prisma query
    const where: Prisma.QuestionWhereInput = {}

    if (search) {
      where.OR = [
        { questionText: { contains: search, mode: 'insensitive' } },
        { answerText: { contains: search, mode: 'insensitive' } },
        { topic: { contains: search, mode: 'insensitive' } },
      ]
    }

    if (type && ['behavioral', 'technical', 'situational', 'brainteaser'].includes(type)) {
      where.type = type as QuestionType
    }

    if (topic) {
      where.topic = topic
    }

    if (difficulty && ['easy', 'medium', 'hard'].includes(difficulty)) {
      where.difficultyLevel = difficulty as DifficultyLevel
    }

    if (experienceLevel && ['intern', 'fresher', 'junior', 'mid', 'senior', 'lead'].includes(experienceLevel)) {
      where.experienceLevel = experienceLevel as ExperienceLevel
    }

    if (targetRole) {
      where.targetRole = targetRole
    }

    // Order by
    let orderBy: Prisma.QuestionOrderByWithRelationInput = { createdAt: 'desc' }
    if (sort === 'oldest') orderBy = { createdAt: 'asc' }

    const total = await prisma.question.count({ where })
    const questions = await prisma.question.findMany({
      where,
      orderBy,
      skip: (page - 1) * limit,
      take: limit,
      include: {
        cardProgress: {
          where: { userId: session.user.id },
        },
      },
    })

    const formattedQuestions = questions.map((q) => {
      const p = q.cardProgress[0] || null
      return {
        ...q,
        cardProgress: undefined,
        userProgress: p
          ? {
              status: p.status,
              totalReviews: p.totalReviews,
              againCount: p.againCount,
              hardCount: p.hardCount,
              goodCount: p.goodCount,
              easeFactor: p.easeFactor,
              interval: p.interval,
              nextReviewDate: p.nextReviewDate,
            }
          : null,
      }
    })

    return NextResponse.json({
      questions: formattedQuestions,
      total,
      page,
      totalPages: Math.ceil(total / limit),
    })
  } catch (error) {
    console.error('Error fetching questions:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi lấy danh sách câu hỏi' },
      { status: 500 }
    )
  }
}

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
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

    if (!questionText || questionText.trim().length < 10) {
      return NextResponse.json({ error: 'Câu hỏi phải có ít nhất 10 ký tự' }, { status: 400 })
    }
    if (!answerText || answerText.trim().length < 20) {
      return NextResponse.json({ error: 'Đáp án mẫu phải có ít nhất 20 ký tự' }, { status: 400 })
    }

    const newQuestion = await prisma.question.create({
      data: {
        type: (type as QuestionType) || 'behavioral',
        topic: topic || 'general',
        tags: tags || [],
        questionText,
        answerText,
        keyPoints: keyPoints || [],
        cueKeywords: cueKeywords || [],
        defaultTimeLimit: defaultTimeLimit ? parseInt(defaultTimeLimit, 10) : 90,
        difficultyLevel: (difficultyLevel as DifficultyLevel) || 'medium',
        experienceLevel: (experienceLevel as ExperienceLevel) || 'fresher',
        targetRole: targetRole || 'general',
        isDefault: false,
        createdBy: session.user.id,
      },
    })

    return NextResponse.json({ question: newQuestion }, { status: 201 })
  } catch (error) {
    console.error('Error creating question:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi thêm câu hỏi' },
      { status: 500 }
    )
  }
}
