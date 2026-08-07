import { NextResponse } from 'next/server'
import { auth } from '@/lib/auth'
import { prisma } from '@/lib/db'
import { getDueCards, getOrCreateDailyStats } from '@/lib/srs-service'

export async function GET() {
  try {
    const session = await auth()
    if (!session?.user?.id) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const userId = session.user.id
    const now = new Date()
    const todayStart = new Date(now)
    todayStart.setHours(0, 0, 0, 0)

    // User settings
    const user = await prisma.user.findUnique({
      where: { id: userId },
      select: { dailyNewCardLimit: true, name: true },
    })

    // Today stats
    const todayStats = await getOrCreateDailyStats(userId)

    // Due cards
    const dueCards = await getDueCards(userId)

    // Check if today studied
    const todayStudied = (todayStats.newCardsStudied + todayStats.reviewCardsStudied) > 0

    // All daily stats for streak calculation & weekly data
    const last7Days: Array<{ date: string; again: number; hard: number; good: number }> = []

    for (let i = 6; i >= 0; i--) {
      const d = new Date(todayStart)
      d.setDate(d.getDate() - i)
      const dayStr = d.toISOString().split('T')[0]

      const dayStat = await prisma.dailyStats.findUnique({
        where: {
          userId_date: { userId, date: d },
        },
      })

      last7Days.push({
        date: dayStr,
        again: dayStat?.againCount ?? 0,
        hard: dayStat?.hardCount ?? 0,
        good: dayStat?.goodCount ?? 0,
      })
    }

    // Streak info
    const allDailyStats = await prisma.dailyStats.findMany({
      where: { userId },
      orderBy: { date: 'desc' },
    })

    let bestStreak = 0
    for (const stat of allDailyStats) {
      if (stat.streakDay > bestStreak) {
        bestStreak = stat.streakDay
      }
    }

    const streakInfo = {
      current: todayStats.streakDay,
      best: Math.max(bestStreak, todayStats.streakDay),
      atRisk: !todayStudied && todayStats.streakDay > 0,
    }

    // Recent session
    const recentStudySession = await prisma.studySession.findFirst({
      where: { userId },
      orderBy: { startedAt: 'desc' },
    })

    const recentSession = recentStudySession
      ? {
          mode: recentStudySession.mode,
          startedAt: recentStudySession.startedAt,
          totalCards: recentStudySession.totalCards,
          goodCount: recentStudySession.goodCount,
          againCount: recentStudySession.againCount,
          duration: recentStudySession.endedAt
            ? Math.round((new Date(recentStudySession.endedAt).getTime() - new Date(recentStudySession.startedAt).getTime()) / 1000)
            : 0,
        }
      : null

    return NextResponse.json({
      userName: user?.name || 'bạn',
      streak: streakInfo,
      today: {
        newCardsStudied: todayStats.newCardsStudied,
        newCardLimit: user?.dailyNewCardLimit ?? 10,
        reviewDue: dueCards.length,
        completed: todayStats.newCardsStudied + todayStats.reviewCardsStudied,
      },
      weeklyData: last7Days,
      recentSession,
    })
  } catch (error) {
    console.error('Error fetching dashboard stats:', error)
    return NextResponse.json(
      { error: 'Đã xảy ra lỗi khi lấy thống kê' },
      { status: 500 }
    )
  }
}
