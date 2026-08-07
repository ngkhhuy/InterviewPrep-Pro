'use client'

import { useState, useRef, useMemo, useCallback } from 'react'
import ReactMarkdown from 'react-markdown'
import Badge from '@/components/ui/Badge'
import CueHint from './CueHint'
import KeyPointsChecklist from './KeyPointsChecklist'
import RatingButtons from './RatingButtons'
import { calculateSRS, createNewCardProgress, formatInterval } from '@/lib/srs'
import styles from './Flashcard.module.css'
import type { CardWithQuestion, Rating } from '@/types'

interface ReviewMetadata {
  timeSpent: number
  usedCue: boolean
  checkedKeyPoints: number[]
}

interface FlashcardViewProps {
  card: CardWithQuestion
  onRate: (rating: Rating, metadata: ReviewMetadata) => void
}

export default function FlashcardView({ card, onRate }: FlashcardViewProps) {
  const [isFlipped, setIsFlipped] = useState(false)
  const [showCue, setShowCue] = useState(false)
  const [checkedKeyPoints, setCheckedKeyPoints] = useState<number[]>([])
  const [isRating, setIsRating] = useState(false)
  const startTimeRef = useRef(Date.now())
  const cueUsedRef = useRef(false)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  // Reset state when card changes
  const cardIdRef = useRef(card.id)
  if (cardIdRef.current !== card.id) {
    cardIdRef.current = card.id
    setIsFlipped(false)
    setShowCue(false)
    setCheckedKeyPoints([])
    setIsRating(false)
    startTimeRef.current = Date.now()
    cueUsedRef.current = false
  }

  // Calculate preview intervals for each rating
  const intervals = useMemo(() => {
    const progress = card.progress.status === 'new_card'
      ? createNewCardProgress()
      : card.progress

    const againResult = calculateSRS(progress, 'again')
    const hardResult = calculateSRS(progress, 'hard')
    const goodResult = calculateSRS(progress, 'good')

    return {
      again: formatInterval(againResult.interval),
      hard: formatInterval(hardResult.interval),
      good: formatInterval(goodResult.interval),
    }
  }, [card.progress])

  const handleFlip = useCallback(() => {
    if (!isFlipped) {
      setIsFlipped(true)
    }
  }, [isFlipped])

  const handleToggleCue = useCallback(() => {
    setShowCue((prev) => {
      if (!prev) cueUsedRef.current = true
      return !prev
    })
  }, [])

  const handleRate = useCallback((rating: Rating) => {
    if (isRating) return
    setIsRating(true)

    const timeSpent = Math.round((Date.now() - startTimeRef.current) / 1000)

    onRate(rating, {
      timeSpent,
      usedCue: cueUsedRef.current,
      checkedKeyPoints,
    })
  }, [isRating, checkedKeyPoints, onRate])

  const handleCheckedChange = useCallback((indices: number[]) => {
    setCheckedKeyPoints(indices)
  }, [])

  const difficultyVariant = card.difficultyLevel

  return (
    <div className={`${styles.flashcardContainer} ${styles.noFlip}`}>
      <div className={styles.flashcardInner}>
        {/* Front side */}
        <div className={`${styles.flashcardFront} ${isFlipped ? styles.hidden : ''}`}>
          <div className={styles.badgeRow}>
            <Badge variant="default">{card.type}</Badge>
            <Badge variant="default">{card.topic}</Badge>
            <Badge variant={difficultyVariant}>{card.difficultyLevel}</Badge>
          </div>

          <div className={styles.questionText}>{card.questionText}</div>

          <CueHint keywords={card.cueKeywords} visible={showCue} />

          <div className={styles.answerArea}>
            <textarea
              ref={textareaRef}
              className={styles.answerTextarea}
              placeholder="Gõ câu trả lời ở đây... (không bắt buộc)"
              rows={4}
            />
          </div>

          <div className={styles.frontActions}>
            <button className={styles.cueBtn} onClick={handleToggleCue}>
              💡 {showCue ? 'Ẩn gợi ý' : 'Gợi ý'}
            </button>
            <button className={styles.flipBtn} onClick={handleFlip}>
              Xem đáp án
            </button>
          </div>
          <div className={styles.shortcutHint}>Space để xem đáp án · H để gợi ý</div>
        </div>

        {/* Back side */}
        {isFlipped && (
          <div className={`${styles.flashcardBack}`}>
            <div className={styles.badgeRow}>
              <Badge variant="default">{card.type}</Badge>
              <Badge variant="default">{card.topic}</Badge>
              <Badge variant={difficultyVariant}>{card.difficultyLevel}</Badge>
            </div>

            <div className={styles.answerHeader}>📖 Đáp án mẫu</div>
            <div className={styles.answerContent}>
              <ReactMarkdown>{card.answerText}</ReactMarkdown>
            </div>

            <KeyPointsChecklist
              keyPoints={card.keyPoints}
              onCheckedChange={handleCheckedChange}
            />

            <RatingButtons
              intervals={intervals}
              onRate={handleRate}
              disabled={isRating}
            />
          </div>
        )}
      </div>
    </div>
  )
}
