'use client'

import { Flame } from 'lucide-react'
import styles from './Dashboard.module.css'

interface StreakCardProps {
  current: number
  best: number
  atRisk?: boolean
}

export default function StreakCard({ current, best, atRisk }: StreakCardProps) {
  return (
    <div className={styles.streakCard}>
      <div className={styles.streakHeader}>
        <Flame size={16} strokeWidth={2} />
        <span>Chuỗi ngày ôn tập</span>
      </div>

      <div className={styles.streakValueContainer}>
        {current > 0 ? (
          <>
            <span className={styles.streakValue}>{current}</span>
            <span className={styles.streakUnit}>ngày liên tiếp</span>
          </>
        ) : (
          <span style={{ fontSize: 'var(--text-lg)', fontWeight: 600, color: 'var(--text-secondary)' }}>
            Bắt đầu streak hôm nay! 🚀
          </span>
        )}
      </div>

      <div>
        <div className={styles.streakBest}>Kỷ lục cá nhân: {best} ngày</div>
        {atRisk && (
          <div className={styles.atRiskWarning}>
            ⚠️ Ôn tập ngay hôm nay để giữ chuỗi streak!
          </div>
        )}
      </div>
    </div>
  )
}
