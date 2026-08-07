import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'

export async function POST() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const userId = session.user.id

    const [deletedProgress, deletedSessions, deletedStats] = await Promise.all([
      prisma.userCardProgress.deleteMany({ where: { userId } }),
      prisma.studySession.deleteMany({ where: { userId } }),
      prisma.dailyStats.deleteMany({ where: { userId } }),
    ])

    return NextResponse.json({
      success: true,
      deletedCount: {
        cards: deletedProgress.count,
        sessions: deletedSessions.count,
        stats: deletedStats.count,
      },
    })
  } catch (error) {
    console.error('Error resetting progress:', error)
    return NextResponse.json({ error: 'Đã xảy ra lỗi khi reset tiến độ' }, { status: 500 })
  }
}
