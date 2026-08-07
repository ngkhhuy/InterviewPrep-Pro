'use client'

import Link from 'next/link'
import { PartyPopper, LayoutDashboard, RotateCcw } from 'lucide-react'
import Button from '@/components/ui/Button'
import styles from './Flashcard.module.css'

interface ReviewResult {
  questionId: string
  questionText: string
  rating: 'again' | 'hard' | 'good'
}

interface StudySummaryProps {
  results: ReviewResult[]
  totalTime: number // seconds
  onRetryFailed: () => void
}

export default function StudySummary({ results, totalTime, onRetryFailed }: StudySummaryProps) {
  const againCount = results.filter((r) => r.rating === 'again').length
  const hardCount = results.filter((r) => r.rating === 'hard').length
  const goodCount = results.filter((r) => r.rating === 'good').length
  const total = results.length
  const failedCards = results.filter((r) => r.rating === 'again')

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60)
    if (mins < 1) return 'dưới 1 phút'
    return `${mins} phút`
  }

  return (
    <div className={styles.summary}>
      <div className={styles.summaryIconContainer}>
        <PartyPopper size={48} strokeWidth={1.5} color="var(--color-gold)" />
      </div>
      <h2 className={styles.summaryTitle}>Phiên ôn tập hoàn tất!</h2>
      <p className={styles.summarySubtitle}>
        Đã ôn {total} thẻ · Thời gian {formatTime(totalTime)}
      </p>

      <div className={styles.summaryStats}>
        <div className={`${styles.statCard} ${styles.again}`}>
          <div className={styles.statValue}>{againCount}</div>
          <div className={styles.statLabel}>
            Quên ({total > 0 ? Math.round((againCount / total) * 100) : 0}%)
          </div>
        </div>
        <div className={`${styles.statCard} ${styles.hard}`}>
          <div className={styles.statValue}>{hardCount}</div>
          <div className={styles.statLabel}>
            Khó ({total > 0 ? Math.round((hardCount / total) * 100) : 0}%)
          </div>
        </div>
        <div className={`${styles.statCard} ${styles.good}`}>
          <div className={styles.statValue}>{goodCount}</div>
          <div className={styles.statLabel}>
            Dễ ({total > 0 ? Math.round((goodCount / total) * 100) : 0}%)
          </div>
        </div>
      </div>

      {failedCards.length > 0 && (
        <div className={styles.retrySection}>
          <div className={styles.retrySectionTitle}>Câu cần ôn lại sớm:</div>
          {failedCards.slice(0, 5).map((card) => (
            <div key={card.questionId} className={styles.retryItem}>
              {card.questionText.length > 80
                ? card.questionText.slice(0, 80) + '...'
                : card.questionText}
            </div>
          ))}
          {failedCards.length > 5 && (
            <div className={styles.retryItem} style={{ color: 'var(--text-muted)' }}>
              ... và {failedCards.length - 5} câu khác
            </div>
          )}
        </div>
      )}

      <div className={styles.summaryActions}>
        <Link href="/dashboard">
          <Button variant="secondary">
            <LayoutDashboard size={16} strokeWidth={1.5} />
            <span>Về Dashboard</span>
          </Button>
        </Link>
        {failedCards.length > 0 && (
          <Button variant="primary" onClick={onRetryFailed}>
            <RotateCcw size={16} strokeWidth={1.5} />
            <span>Ôn lại câu sai</span>
          </Button>
        )}
      </div>
    </div>
  )
}
