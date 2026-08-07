'use client'

import { useState } from 'react'
import { UserCheck, ArrowRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import CountdownTimer from './CountdownTimer'
import styles from './MockInterview.module.css'
import type { CardWithQuestion } from '@/types'

interface MockQuestionProps {
  card: CardWithQuestion
  currentIndex: number
  totalCards: number
  timeLimit: number
  onDone: (userNotes: string) => void
}

export default function MockQuestion({
  card,
  currentIndex,
  totalCards,
  timeLimit,
  onDone,
}: MockQuestionProps) {
  const [userNotes, setUserNotes] = useState('')

  const handleFinish = () => {
    onDone(userNotes)
  }

  const difficultyVariant = card.difficultyLevel

  return (
    <div className={styles.questionCard}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 'var(--space-2)' }}>
        <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', fontWeight: 600, fontFamily: 'var(--font-mono)' }}>
          CÂU {currentIndex + 1}/{totalCards}
        </span>
      </div>

      {/* Timer */}
      <CountdownTimer totalSeconds={timeLimit} onTimeUp={handleFinish} />

      {/* Chat bubble / Interviewer dialogue */}
      <div className={styles.interviewerHeader}>
        <UserCheck size={16} strokeWidth={1.5} color="var(--accent)" />
        <span>Interviewer:</span>
      </div>

      <div className={styles.questionBubble}>
        <div className={styles.questionText}>&ldquo;{card.questionText}&rdquo;</div>
        <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
          <Badge variant="default">{card.type}</Badge>
          <Badge variant="default">{card.topic}</Badge>
          <Badge variant={difficultyVariant}>{card.difficultyLevel}</Badge>
        </div>
      </div>

      {/* Notes textarea */}
      <div className={styles.notesArea}>
        <label className={styles.formLabel}>Ghi chú nhanh (tùy chọn):</label>
        <textarea
          className={styles.notesTextarea}
          placeholder="Gõ ý chính câu trả lời của bạn..."
          rows={3}
          value={userNotes}
          onChange={(e) => setUserNotes(e.target.value)}
        />
      </div>

      <div className={styles.actionRow}>
        <Button variant="primary" size="lg" onClick={handleFinish}>
          <span>Xong, xem đáp án</span>
          <ArrowRight size={16} strokeWidth={1.5} />
        </Button>
      </div>
    </div>
  )
}
