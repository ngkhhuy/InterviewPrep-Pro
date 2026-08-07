'use client'

import { useEffect, useState } from 'react'
import StreakCard from './StreakCard'
import TodayStatsCard from './TodayStatsCard'
import WeeklyChart from './WeeklyChart'
import StudyModeCards from './StudyModeCards'
import RecentSession from './RecentSession'
import StreakBadgeModal from './StreakBadgeModal'
import styles from './Dashboard.module.css'
import flashStyles from '@/components/flashcard/Flashcard.module.css'

interface DashboardData {
  userName: string
  streak: { current: number; best: number; atRisk: boolean }
  today: {
    newCardsStudied: number
    newCardLimit: number
    reviewDue: number
    completed: number
  }
  weeklyData: Array<{ date: string; again: number; hard: number; good: number }>
  recentSession: {
    mode: string
    startedAt: string
    totalCards: number
    goodCount: number
    againCount: number
    duration: number
  } | null
}

export default function DashboardPage() {
  const [loading, setLoading] = useState(true)
  const [data, setData] = useState<DashboardData | null>(null)

  useEffect(() => {
    async function loadDashboardData() {
      try {
        const res = await fetch('/api/dashboard/stats')
        const json = await res.json()
        setData(json)
      } catch (error) {
        console.error('Error loading dashboard stats:', error)
      } finally {
        setLoading(false)
      }
    }

    loadDashboardData()
  }, [])

  if (loading) {
    return (
      <div className={flashStyles.loadingContainer}>
        <div className={flashStyles.spinner} />
        <div className={flashStyles.loadingText}>Đang tải Dashboard...</div>
      </div>
    )
  }

  if (!data) return null

  return (
    <div className={styles.container}>
      <h1 className={styles.greeting}>Chào, {data.userName}! 👋</h1>

      {/* Top grid: Streak + Today Stats */}
      <div className={styles.topGrid}>
        <StreakCard
          current={data.streak.current}
          best={data.streak.best}
          atRisk={data.streak.atRisk}
        />
        <TodayStatsCard
          newCardsStudied={data.today.newCardsStudied}
          newCardLimit={data.today.newCardLimit}
          reviewDue={data.today.reviewDue}
          completed={data.today.completed}
        />
      </div>

      {/* Weekly Stacked Chart */}
      <WeeklyChart data={data.weeklyData} />

      {/* 4 Study Mode Cards */}
      <StudyModeCards dueCount={data.today.reviewDue} />

      {/* Recent Session */}
      <RecentSession session={data.recentSession} />

      {/* Streak Badge Celebration Modal */}
      <StreakBadgeModal currentStreak={data.streak.current} />
    </div>
  )
}
