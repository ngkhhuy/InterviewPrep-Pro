import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { createNewCardProgress } from '@/lib/srs'
import type { CardWithQuestion } from '@/types'
import type { QuestionType, ExperienceLevel } from '@prisma/client'

export async function POST(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const body = await request.json()
    const questionCount = body.questionCount ?? 10
    const topics: string[] = body.topics ?? []
    const timePerQuestion: number | null = body.timePerQuestion ?? null
    const experienceLevel: string | null = body.experienceLevel ?? null
    const targetRole: string | null = body.targetRole ?? null

    // Build where clause for questions
    const whereClause: Record<string, unknown> = {}
    if (topics.length > 0) {
      whereClause.OR = [
        { type: { in: topics as QuestionType[] } },
        { topic: { in: topics } },
      ]
    }

    if (experienceLevel && ['intern', 'fresher', 'junior', 'mid', 'senior', 'lead'].includes(experienceLevel)) {
      whereClause.experienceLevel = experienceLevel as ExperienceLevel
    }

    if (targetRole) {
      whereClause.targetRole = targetRole
    }

    // Fetch matching questions
    const allQuestions = await prisma.question.findMany({
      where: whereClause,
    })

    if (allQuestions.length === 0) {
      return NextResponse.json(
        { error: 'Không tìm thấy câu hỏi phù hợp với bộ lọc' },
        { status: 400 }
      )
    }

    // Shuffle questions and take questionCount
    const shuffled = [...allQuestions].sort(() => Math.random() - 0.5)
    const selectedQuestions = shuffled.slice(0, Math.min(questionCount, shuffled.length))

    // Fetch user card progress for these questions
    const questionIds = selectedQuestions.map((q) => q.id)
    const cardProgresses = await prisma.userCardProgress.findMany({
      where: {
        userId: session.user.id,
        questionId: { in: questionIds },
      },
    })

    const progressMap = new Map(cardProgresses.map((p) => [p.questionId, p]))

    const cards: CardWithQuestion[] = selectedQuestions.map((q) => {
      const p = progressMap.get(q.id)
      return {
        ...q,
        progress: p
          ? {
              easeFactor: p.easeFactor,
              interval: p.interval,
              repetitions: p.repetitions,
              status: p.status as CardWithQuestion['progress']['status'],
              nextReviewDate: p.nextReviewDate,
              lastReviewDate: p.lastReviewDate,
              lastRating: p.lastRating as CardWithQuestion['progress']['lastRating'],
            }
          : createNewCardProgress(),
      }
    })

    // Create study session
    const studySession = await prisma.studySession.create({
      data: {
        userId: session.user.id,
        mode: 'mock_interview',
        topicFilter: topics.length > 0 ? topics.join(',') : null,
      },
    })

    return NextResponse.json({
      sessionId: studySession.id,
      questions: cards,
      timePerQuestion,
    })
  } catch (error) {
    console.error('Error starting mock interview:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi tạo phiên phỏng vấn' },
      { status: 500 }
    )
  }
}
