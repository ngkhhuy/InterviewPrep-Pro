'use client'

import styles from './Flashcard.module.css'

interface StudyProgressBarProps {
  current: number
  total: number
}

export default function StudyProgressBar({ current, total }: StudyProgressBarProps) {
  const percentage = total > 0 ? (current / total) * 100 : 0

  return (
    <div className={styles.progressContainer}>
      <span className={styles.progressText}>
        Thẻ {current}/{total}
      </span>
      <div className={styles.progressBar}>
        <div
          className={styles.progressFill}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}
