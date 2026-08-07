'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import { Mic, LayoutDashboard, PartyPopper, ArrowRight } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import KeyPointsChecklist from '@/components/flashcard/KeyPointsChecklist'
import RatingButtons from '@/components/flashcard/RatingButtons'
import StudyProgressBar from '@/components/flashcard/StudyProgressBar'
import StudySummary from '@/components/flashcard/StudySummary'
import CountdownTimer from '@/components/mock-interview/CountdownTimer'
import { useToast } from '@/components/ui/Toast'
import { calculateSRS, createNewCardProgress, formatInterval } from '@/lib/srs'
import mockStyles from '@/components/mock-interview/MockInterview.module.css'
import flashStyles from '@/components/flashcard/Flashcard.module.css'
import type { CardWithQuestion, Rating } from '@/types'

type Step = 'question' | 'answer'

interface ReviewResult {
  questionId: string
  questionText: string
  rating: Rating
}

export default function PracticeAloudPage() {
  const [loading, setLoading] = useState(true)
  const [completed, setCompleted] = useState(false)
  const [cards, setCards] = useState<CardWithQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [step, setStep] = useState<Step>('question')
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [results, setResults] = useState<ReviewResult[]>([])
  const [checkedKeyPoints, setCheckedKeyPoints] = useState<number[]>([])
  const [isRating, setIsRating] = useState(false)
  const [userNotes, setUserNotes] = useState('')

  const sessionStartRef = useRef(Date.now())
  const cardStartRef = useRef(Date.now())
  const { showToast } = useToast()

  useEffect(() => {
    let cancelled = false

    async function init() {
      try {
        const [sessionRes, cardsRes] = await Promise.all([
          fetch('/api/study/session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mode: 'practice_out_loud' }),
          }),
          fetch('/api/study/cards'),
        ])

        if (cancelled) return

        const sessionData = await sessionRes.json()
        const cardsData = await cardsRes.json()

        setSessionId(sessionData.sessionId)

        if (cardsData.cards?.length > 0) {
          setCards(cardsData.cards)
        }
      } catch (error) {
        console.error('Error starting Practice Out Loud:', error)
        showToast('Lỗi khi tải phiên luyện nói', 'error')
      } finally {
        if (!cancelled) setLoading(false)
      }
    }

    init()
    sessionStartRef.current = Date.now()

    return () => { cancelled = true }
  }, [showToast])

  const currentCard = cards[currentIndex]

  const intervals = useMemo(() => {
    if (!currentCard) return { again: '', hard: '', good: '' }
    const progress = currentCard.progress.status === 'new_card'
      ? createNewCardProgress()
      : currentCard.progress

    return {
      again: formatInterval(calculateSRS(progress, 'again').interval),
      hard: formatInterval(calculateSRS(progress, 'hard').interval),
      good: formatInterval(calculateSRS(progress, 'good').interval),
    }
  }, [currentCard])

  const handleTimeUpOrDone = () => {
    setStep('answer')
  }

  const handleRate = useCallback(
    async (rating: Rating) => {
      if (isRating || !currentCard) return
      setIsRating(true)

      const timeSpent = Math.round((Date.now() - cardStartRef.current) / 1000)

      try {
        await fetch('/api/study/review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            questionId: currentCard.id,
            rating,
            sessionId,
            timeSpent,
            usedCue: false,
            checkedKeyPoints,
            userNotes,
          }),
        })

        setResults((prev) => [
          ...prev,
          { questionId: currentCard.id, questionText: currentCard.questionText, rating },
        ])

        if (currentIndex + 1 >= cards.length) {
          if (sessionId) {
            await fetch(`/api/study/session/${sessionId}`, {
              method: 'PATCH',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ endedAt: new Date().toISOString() }),
            }).catch(() => {})
          }
          setCompleted(true)
        } else {
          setCurrentIndex((prev) => prev + 1)
          setStep('question')
          setCheckedKeyPoints([])
          setUserNotes('')
          setIsRating(false)
          cardStartRef.current = Date.now()
        }
      } catch (error) {
        console.error('Error submitting review:', error)
        showToast('Lỗi khi lưu đánh giá. Thử lại.', 'error')
        setIsRating(false)
      }
    },
    [isRating, currentCard, sessionId, checkedKeyPoints, userNotes, currentIndex, cards.length, showToast]
  )

  const handleRetryFailed = () => {
    const failedIds = new Set(results.filter((r) => r.rating === 'again').map((r) => r.questionId))
    const failedCards = cards.filter((c) => failedIds.has(c.id))
    if (failedCards.length > 0) {
      setCards(failedCards)
      setCurrentIndex(0)
      setResults([])
      setStep('question')
      setCompleted(false)
      setCheckedKeyPoints([])
      setUserNotes('')
      setIsRating(false)
      sessionStartRef.current = Date.now()
      cardStartRef.current = Date.now()
    }
  }

  if (loading) {
    return (
      <div className={flashStyles.loadingContainer}>
        <div className={flashStyles.spinner} />
        <div className={flashStyles.loadingText}>Đang tải câu hỏi luyện nói...</div>
      </div>
    )
  }

  if (cards.length === 0) {
    return (
      <div className={flashStyles.emptyState}>
        <div className={flashStyles.emptyIconContainer}>
          <PartyPopper size={48} strokeWidth={1.5} color="var(--color-gold)" />
        </div>
        <h2 className={flashStyles.emptyTitle}>Không có thẻ nào để luyện nói!</h2>
        <p className={flashStyles.emptySubtitle}>Bạn đã hoàn thành tất cả các thẻ cho hôm nay.</p>
        <Link href="/dashboard">
          <Button variant="primary">
            <LayoutDashboard size={16} strokeWidth={1.5} />
            <span>Về Dashboard</span>
          </Button>
        </Link>
      </div>
    )
  }

  if (completed) {
    const totalTime = Math.round((Date.now() - sessionStartRef.current) / 1000)
    return (
      <div>
        <div style={{ textAlign: 'center', marginBottom: 'var(--space-4)', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
          Mẹo: Hãy dùng ứng dụng Ghi âm trên điện thoại để nghe lại và cải thiện ngữ điệu.
        </div>
        <StudySummary
          results={results}
          totalTime={totalTime}
          onRetryFailed={handleRetryFailed}
        />
      </div>
    )
  }

  if (!currentCard) return null

  const difficultyVariant = currentCard.difficultyLevel

  return (
    <div style={{ maxWidth: '720px', margin: '0 auto' }}>
      <StudyProgressBar current={currentIndex + 1} total={cards.length} />

      {step === 'question' && (
        <div className={flashStyles.flashcardFront}>
          {/* Banner: Hãy trả lời THÀNH TIẾNG */}
          <div className={mockStyles.aloudBanner}>
            <Mic size={20} strokeWidth={1.5} className={mockStyles.aloudIcon} />
            <span className={mockStyles.aloudText}>Hãy trả lời THÀNH TIẾNG!</span>
          </div>

          <CountdownTimer totalSeconds={120} onTimeUp={handleTimeUpOrDone} />

          <div className={flashStyles.badgeRow}>
            <Badge variant="default">{currentCard.type}</Badge>
            <Badge variant="default">{currentCard.topic}</Badge>
            <Badge variant={difficultyVariant}>{currentCard.difficultyLevel}</Badge>
          </div>

          <div className={flashStyles.questionText}>{currentCard.questionText}</div>

          {/* Textarea nhỏ ghi chú */}
          <div className={mockStyles.notesArea}>
            <label className={mockStyles.formLabel}>Ghi chú nhanh ý chính đã nói (tùy chọn):</label>
            <textarea
              className={mockStyles.notesTextarea}
              placeholder="Ghi chú lại vài từ khóa bạn đã phát biểu..."
              rows={3}
              value={userNotes}
              onChange={(e) => setUserNotes(e.target.value)}
            />
          </div>

          <div className={flashStyles.frontActions}>
            <Button variant="primary" size="lg" onClick={handleTimeUpOrDone}>
              <span>Xong, xem đáp án</span>
              <ArrowRight size={16} strokeWidth={1.5} />
            </Button>
          </div>
        </div>
      )}

      {step === 'answer' && (
        <div className={flashStyles.flashcardBack}>
          <div className={flashStyles.badgeRow}>
            <Badge variant="default">{currentCard.type}</Badge>
            <Badge variant="default">{currentCard.topic}</Badge>
            <Badge variant={difficultyVariant}>{currentCard.difficultyLevel}</Badge>
          </div>

          <div className={flashStyles.answerHeader}>📖 Đáp án mẫu</div>
          <div className={flashStyles.answerContent}>
            <ReactMarkdown>{currentCard.answerText}</ReactMarkdown>
          </div>

          <KeyPointsChecklist
            keyPoints={currentCard.keyPoints}
            onCheckedChange={setCheckedKeyPoints}
          />

          <RatingButtons
            intervals={intervals}
            onRate={handleRate}
            disabled={isRating}
          />
        </div>
      )}
    </div>
  )
}
