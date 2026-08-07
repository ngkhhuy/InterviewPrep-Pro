'use client'

import Link from 'next/link'
import { BarChart3, ArrowRight } from 'lucide-react'
import Button from '@/components/ui/Button'
import styles from './Dashboard.module.css'

interface TodayStatsCardProps {
  newCardsStudied: number
  newCardLimit: number
  reviewDue: number
  completed: number
}

export default function TodayStatsCard({
  newCardsStudied,
  newCardLimit,
  reviewDue,
  completed,
}: TodayStatsCardProps) {
  const newPercent = newCardLimit > 0 ? Math.min(100, (newCardsStudied / newCardLimit) * 100) : 0

  return (
    <div className={styles.todayCard}>
      <div>
        <div className={styles.cardTitle}>
          <BarChart3 size={18} strokeWidth={1.5} color="var(--accent)" />
          <span>Thống kê hôm nay</span>
        </div>

        <div className={styles.statRow}>
          <span>Thẻ mới:</span>
          <span className={styles.statValueMono}>
            {newCardsStudied}/{newCardLimit === 0 ? '∞' : newCardLimit}
            <span className={styles.miniProgressBar}>
              <span className={styles.miniProgressFill} style={{ width: `${newPercent}%` }} />
            </span>
          </span>
        </div>

        <div className={styles.statRow}>
          <span>Ôn lại đến hạn:</span>
          <span className={styles.statValueMono} style={{ color: reviewDue > 0 ? 'var(--accent)' : 'inherit' }}>
            {reviewDue} thẻ
          </span>
        </div>

        <div className={styles.statRow}>
          <span>Đã hoàn thành hôm nay:</span>
          <span className={styles.statValueMono} style={{ color: 'var(--color-good)' }}>
            {completed} thẻ
          </span>
        </div>
      </div>

      {reviewDue > 0 ? (
        <Link href="/study" style={{ textDecoration: 'none', marginTop: 'var(--space-4)' }}>
          <Button variant="primary" fullWidth>
            <span>Bắt đầu ôn ({reviewDue} thẻ)</span>
            <ArrowRight size={16} />
          </Button>
        </Link>
      ) : (
        <div style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', textAlign: 'center', marginTop: 'var(--space-4)' }}>
          Đã hoàn thành tất cả thẻ đến hạn!
        </div>
      )}
    </div>
  )
}
