'use client'

import { Clock, BarChart2, Timer, History } from 'lucide-react'
import { formatRelativeTime, formatDuration } from '@/lib/utils'
import styles from './Dashboard.module.css'

interface RecentSessionData {
  mode: string
  startedAt: string | Date
  totalCards: number
  goodCount: number
  againCount: number
  duration: number
}

interface RecentSessionProps {
  session: RecentSessionData | null
}

const modeLabels: Record<string, string> = {
  flashcard: 'Flashcard Study',
  mock_interview: 'Mock Interview',
  practice_out_loud: 'Practice Out Loud',
  topic_review: 'Topic Review',
}

export default function RecentSession({ session }: RecentSessionProps) {
  if (!session) {
    return (
      <div className={styles.sessionCard}>
        <div className={styles.cardTitle}>
          <History size={18} strokeWidth={1.5} color="var(--accent)" />
          <span>Phiên gần nhất</span>
        </div>
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)' }}>
          Chưa có phiên học nào gần đây. Hãy chọn một chế độ phía trên để bắt đầu!
        </div>
      </div>
    )
  }

  const passRate =
    session.totalCards > 0
      ? Math.round((session.goodCount / session.totalCards) * 100)
      : 0

  return (
    <div className={styles.sessionCard}>
      <div className={styles.cardTitle}>
        <History size={18} strokeWidth={1.5} color="var(--accent)" />
        <span>Phiên gần nhất: {modeLabels[session.mode] || session.mode}</span>
      </div>

      <div className={styles.sessionDetails}>
        <span className={styles.sessionItem}>
          <Clock size={14} strokeWidth={1.5} />
          <span>{formatRelativeTime(session.startedAt)}</span>
        </span>
        <span className={styles.sessionItem}>
          <BarChart2 size={14} strokeWidth={1.5} />
          <span>
            Đạt: <strong>{session.goodCount}/{session.totalCards} ({passRate}%)</strong>
          </span>
        </span>
        <span className={styles.sessionItem}>
          <Timer size={14} strokeWidth={1.5} />
          <span>{formatDuration(session.duration)}</span>
        </span>
      </div>
    </div>
  )
}
