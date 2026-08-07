'use client'

import { useState } from 'react'
import ReactMarkdown from 'react-markdown'
import { BookOpen, CheckCircle2, XCircle } from 'lucide-react'
import KeyPointsChecklist from '@/components/flashcard/KeyPointsChecklist'
import styles from './MockInterview.module.css'
import type { CardWithQuestion } from '@/types'

interface MockReviewProps {
  card: CardWithQuestion
  onRate: (rating: 'good' | 'again', checkedKeyPoints: number[]) => void
}

export default function MockReview({ card, onRate }: MockReviewProps) {
  const [checkedKeyPoints, setCheckedKeyPoints] = useState<number[]>([])

  return (
    <div className={styles.reviewCard}>
      <div className={styles.answerHeader}>
        <BookOpen size={16} strokeWidth={1.5} color="var(--accent)" />
        <span>Đáp án mẫu:</span>
      </div>

      <div className={styles.answerContent}>
        <ReactMarkdown>{card.answerText}</ReactMarkdown>
      </div>

      <KeyPointsChecklist
        keyPoints={card.keyPoints}
        onCheckedChange={setCheckedKeyPoints}
      />

      <div className={styles.twoButtons}>
        <button
          className={`${styles.reviewBtn} ${styles.reviewBtnPass}`}
          onClick={() => onRate('good', checkedKeyPoints)}
        >
          <CheckCircle2 size={18} strokeWidth={1.5} />
          <span>Đã nắm</span>
        </button>

        <button
          className={`${styles.reviewBtn} ${styles.reviewBtnFail}`}
          onClick={() => onRate('again', checkedKeyPoints)}
        >
          <XCircle size={18} strokeWidth={1.5} />
          <span>Cần ôn lại</span>
        </button>
      </div>
    </div>
  )
}
