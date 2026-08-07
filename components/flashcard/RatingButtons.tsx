'use client'

import { RotateCcw, TrendingDown, Check } from 'lucide-react'
import styles from './Flashcard.module.css'
import type { Rating } from '@/types'

interface RatingButtonsProps {
  intervals: { again: string; hard: string; good: string }
  onRate: (rating: Rating) => void
  disabled?: boolean
}

export default function RatingButtons({ intervals, onRate, disabled }: RatingButtonsProps) {
  return (
    <div className={styles.ratingContainer}>
      <div className={styles.ratingLabel}>Tiếp theo ôn lại:</div>
      <div className={styles.ratingButtons}>
        <button
          className={`${styles.ratingBtn} ${styles.ratingBtnAgain}`}
          onClick={() => onRate('again')}
          disabled={disabled}
        >
          <span className={styles.ratingBtnTitle}>
            <RotateCcw size={16} strokeWidth={2} />
            <span>Quên</span>
          </span>
          <span className={styles.ratingInterval}>{intervals.again}</span>
          <span className={styles.ratingShortcut}>phím 1</span>
        </button>

        <button
          className={`${styles.ratingBtn} ${styles.ratingBtnHard}`}
          onClick={() => onRate('hard')}
          disabled={disabled}
        >
          <span className={styles.ratingBtnTitle}>
            <TrendingDown size={16} strokeWidth={2} />
            <span>Khó</span>
          </span>
          <span className={styles.ratingInterval}>{intervals.hard}</span>
          <span className={styles.ratingShortcut}>phím 2</span>
        </button>

        <button
          className={`${styles.ratingBtn} ${styles.ratingBtnGood}`}
          onClick={() => onRate('good')}
          disabled={disabled}
        >
          <span className={styles.ratingBtnTitle}>
            <Check size={16} strokeWidth={2} />
            <span>Dễ</span>
          </span>
          <span className={styles.ratingInterval}>{intervals.good}</span>
          <span className={styles.ratingShortcut}>phím 3</span>
        </button>
      </div>
    </div>
  )
}
