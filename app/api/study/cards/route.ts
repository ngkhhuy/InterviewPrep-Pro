import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { getDueCards } from '@/lib/srs-service'

export async function GET(request: Request) {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const { searchParams } = new URL(request.url)
    const topic = searchParams.get('topic')
    const experienceLevel = searchParams.get('experienceLevel')
    const targetRole = searchParams.get('targetRole')

    let cards = await getDueCards(session.user.id)

    // Filter by topic if specified
    if (topic) {
      cards = cards.filter(
        (card) => card.type === topic || card.topic === topic
      )
    }

    // Filter by experience level if specified
    if (experienceLevel) {
      cards = cards.filter((card) => card.experienceLevel === experienceLevel)
    }

    // Filter by target role if specified
    if (targetRole) {
      cards = cards.filter((card) => card.targetRole === targetRole)
    }

    // Calculate stats
    const stats = {
      totalDue: cards.length,
      newCount: cards.filter((c) => c.progress.status === 'new_card').length,
      reviewCount: cards.filter((c) => c.progress.status === 'review').length,
      relearningCount: cards.filter((c) => c.progress.status === 'relearning').length,
    }

    return NextResponse.json({ cards, stats })
  } catch (error) {
    console.error('Error fetching study cards:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi tải thẻ ôn tập' },
      { status: 500 }
    )
  }
}
