'use client'

import { useState, useEffect, useCallback, useRef, useMemo } from 'react'
import ReactMarkdown from 'react-markdown'
import { Lightbulb, Eye, LayoutDashboard, PartyPopper } from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import Link from 'next/link'
import CueHint from './CueHint'
import KeyPointsChecklist from './KeyPointsChecklist'
import RatingButtons from './RatingButtons'
import StudyProgressBar from './StudyProgressBar'
import StudySummary from './StudySummary'
import KeyboardShortcutsHelp from './KeyboardShortcutsHelp'
import { useToast } from '@/components/ui/Toast'
import { calculateSRS, createNewCardProgress, formatInterval } from '@/lib/srs'
import styles from './Flashcard.module.css'
import type { CardWithQuestion, Rating } from '@/types'

type StudyState = 'loading' | 'studying' | 'completed' | 'empty'

interface ReviewResult {
  questionId: string
  questionText: string
  rating: Rating
}

interface FlashcardStudyPageProps {
  topic?: string
}

export default function FlashcardStudyPage({ topic }: FlashcardStudyPageProps) {
  const [studyState, setStudyState] = useState<StudyState>('loading')
  const [cards, setCards] = useState<CardWithQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [results, setResults] = useState<ReviewResult[]>([])
  const [canUndo, setCanUndo] = useState(false)
  const [showShortcuts, setShowShortcuts] = useState(false)

  // Flashcard state
  const [isFlipped, setIsFlipped] = useState(false)
  const [showCue, setShowCue] = useState(false)
  const [checkedKeyPoints, setCheckedKeyPoints] = useState<number[]>([])
  const [isRating, setIsRating] = useState(false)

  const sessionStartRef = useRef(Date.now())
  const cardStartRef = useRef(Date.now())
  const cueUsedRef = useRef(false)
  const { showToast } = useToast()

  // Load cards and create session on mount
  useEffect(() => {
    let cancelled = false

    async function init() {
      try {
        const cardsUrl = topic ? `/api/study/cards?topic=${encodeURIComponent(topic)}` : '/api/study/cards'
        const [sessionRes, cardsRes] = await Promise.all([
          fetch('/api/study/session', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ mode: 'flashcard', topicFilter: topic }),
          }),
          fetch(cardsUrl),
        ])

        if (cancelled) return

        const sessionData = await sessionRes.json()
        const cardsData = await cardsRes.json()

        setSessionId(sessionData.sessionId)

        if (cardsData.cards?.length > 0) {
          setCards(cardsData.cards)
          setStudyState('studying')
        } else {
          setStudyState('empty')
        }
      } catch (error) {
        console.error('Error initializing study:', error)
        showToast('Lỗi khi tải thẻ ôn tập', 'error')
        setStudyState('empty')
      }
    }

    init()
    sessionStartRef.current = Date.now()

    return () => { cancelled = true }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Reset flashcard state when moving to next card
  const resetCardState = useCallback(() => {
    setIsFlipped(false)
    setShowCue(false)
    setCheckedKeyPoints([])
    setIsRating(false)
    cueUsedRef.current = false
    cardStartRef.current = Date.now()
  }, [])

  // Current card
  const currentCard = cards[currentIndex]

  // Preview intervals for current card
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

  // Handle flip
  const handleFlip = useCallback(() => {
    if (!isFlipped) setIsFlipped(true)
  }, [isFlipped])

  // Handle cue toggle
  const handleToggleCue = useCallback(() => {
    if (isFlipped) return
    setShowCue((prev) => {
      if (!prev) cueUsedRef.current = true
      return !prev
    })
  }, [isFlipped])

  // Handle rating
  const handleRate = useCallback(async (rating: Rating) => {
    if (isRating || !isFlipped || !currentCard) return
    setIsRating(true)

    const timeSpent = Math.round((Date.now() - cardStartRef.current) / 1000)

    try {
      const res = await fetch('/api/study/review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          questionId: currentCard.id,
          rating,
          sessionId,
          timeSpent,
          usedCue: cueUsedRef.current,
          checkedKeyPoints,
        }),
      })

      if (!res.ok) throw new Error('Review failed')

      const data = await res.json()

      // Record result
      const newResult: ReviewResult = {
        questionId: currentCard.id,
        questionText: currentCard.questionText,
        rating,
      }
      setResults((prev) => [...prev, newResult])
      setCanUndo(true)

      // Toast with undo
      const labels: Record<Rating, string> = { again: 'Quên', hard: 'Khó', good: 'Dễ' }
      showToast(`Đánh giá: ${labels[rating]} — ${data.nextReviewFormatted}`, 'info', {
        duration: 5000,
        action: { label: 'Hoàn tác', onClick: () => performUndo() },
      })

      // Next card or complete
      if (currentIndex + 1 >= cards.length) {
        setStudyState('completed')
      } else {
        setCurrentIndex((prev) => prev + 1)
        resetCardState()
      }
    } catch (error) {
      console.error('Error rating card:', error)
      showToast('Lỗi khi đánh giá. Thử lại.', 'error')
      setIsRating(false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRating, isFlipped, currentCard, sessionId, checkedKeyPoints, currentIndex, cards.length])

  // Undo
  const performUndo = useCallback(async () => {
    try {
      const res = await fetch('/api/study/undo', { method: 'POST' })
      if (!res.ok) throw new Error('Undo failed')

      setResults((prev) => prev.slice(0, -1))
      setCanUndo(false)

      if (studyState === 'completed') {
        setStudyState('studying')
      } else {
        setCurrentIndex((prev) => Math.max(0, prev - 1))
      }
      resetCardState()
      showToast('Đã hoàn tác', 'success')
    } catch {
      showToast('Không thể hoàn tác', 'error')
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [studyState])

  // Retry failed cards
  const handleRetryFailed = useCallback(() => {
    const failedIds = new Set(results.filter((r) => r.rating === 'again').map((r) => r.questionId))
    const failedCards = cards.filter((c) => failedIds.has(c.id))
    if (failedCards.length > 0) {
      setCards(failedCards)
      setCurrentIndex(0)
      setResults([])
      setStudyState('studying')
      resetCardState()
      sessionStartRef.current = Date.now()
    }
  }, [results, cards, resetCardState])

  // Keyboard shortcuts
  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      const tag = (e.target as HTMLElement).tagName
      if (tag === 'TEXTAREA' || tag === 'INPUT') return

      if (e.key === '?' || (e.key === '/' && e.shiftKey)) {
        e.preventDefault()
        setShowShortcuts((p) => !p)
        return
      }
      if (e.key === 'Escape') {
        setShowShortcuts(false)
        return
      }
      if (e.ctrlKey && e.key === 'z') {
        e.preventDefault()
        if (canUndo) performUndo()
        return
      }

      if (studyState !== 'studying') return

      if (e.key === ' ' || e.code === 'Space') {
        e.preventDefault()
        handleFlip()
        return
      }
      if (e.key === 'h' || e.key === 'H') {
        e.preventDefault()
        handleToggleCue()
        return
      }
      if (e.key === '1') { e.preventDefault(); handleRate('again'); return }
      if (e.key === '2') { e.preventDefault(); handleRate('hard'); return }
      if (e.key === '3') { e.preventDefault(); handleRate('good'); return }
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [studyState, canUndo, performUndo, handleFlip, handleToggleCue, handleRate])

  // ─── RENDER ─────────────────────────────────────────────

  if (studyState === 'loading') {
    return (
      <div className={styles.loadingContainer}>
        <div className={styles.spinner} />
        <div className={styles.loadingText}>Đang tải thẻ ôn tập...</div>
      </div>
    )
  }

  if (studyState === 'empty') {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIconContainer}>
          <PartyPopper size={48} strokeWidth={1.5} color="var(--color-gold)" />
        </div>
        <h2 className={styles.emptyTitle}>Không có thẻ nào cần ôn!</h2>
        <p className={styles.emptySubtitle}>
          Tuyệt vời! Bạn đã hoàn thành tất cả thẻ cần ôn. Quay lại vào ngày mai nhé!
        </p>
        <Link href="/dashboard">
          <Button variant="primary">
            <LayoutDashboard size={16} strokeWidth={1.5} />
            <span>Về Dashboard</span>
          </Button>
        </Link>
      </div>
    )
  }

  if (studyState === 'completed') {
    const totalTime = Math.round((Date.now() - sessionStartRef.current) / 1000)
    return (
      <>
        <StudySummary
          results={results}
          totalTime={totalTime}
          onRetryFailed={handleRetryFailed}
        />
        <KeyboardShortcutsHelp visible={showShortcuts} onClose={() => setShowShortcuts(false)} />
      </>
    )
  }

  // Studying
  if (!currentCard) return null

  const difficultyVariant = currentCard.difficultyLevel

  return (
    <div>
      {topic && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', background: 'var(--accent-light)', padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)' }}>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--accent)', fontWeight: 600 }}>
            Đang ôn chủ đề: {topic}
          </span>
          <Link href="/study" style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', textDecoration: 'underline' }}>
            ✕ Xóa bộ lọc
          </Link>
        </div>
      )}
      <StudyProgressBar current={results.length + 1} total={cards.length} />

      <div className={`${styles.flashcardContainer} ${styles.noFlip}`}>
        <div className={styles.flashcardInner}>
          {/* ── FRONT ── */}
          {!isFlipped && (
            <div className={styles.flashcardFront}>
              <div className={styles.badgeRow}>
                <Badge variant="default">{currentCard.type}</Badge>
                <Badge variant="default">{currentCard.topic}</Badge>
                <Badge variant={difficultyVariant}>{currentCard.difficultyLevel}</Badge>
              </div>

              <div className={styles.questionText}>{currentCard.questionText}</div>

              <CueHint keywords={currentCard.cueKeywords} visible={showCue} />

              <div className={styles.answerArea}>
                <textarea
                  className={styles.answerTextarea}
                  placeholder="Gõ câu trả lời ở đây... (không bắt buộc)"
                  rows={4}
                />
              </div>

              <div className={styles.frontActions}>
                <button className={styles.cueBtn} onClick={handleToggleCue}>
                  <Lightbulb size={16} strokeWidth={1.5} />
                  <span>{showCue ? 'Ẩn gợi ý' : 'Gợi ý'}</span>
                </button>
                <button className={styles.flipBtn} onClick={handleFlip}>
                  <Eye size={16} strokeWidth={1.5} />
                  <span>Xem đáp án</span>
                </button>
              </div>
              <div className={styles.shortcutHint}>Space để xem đáp án · H để gợi ý · ? để xem phím tắt</div>
            </div>
          )}

          {/* ── BACK ── */}
          {isFlipped && (
            <div className={styles.flashcardBack}>
              <div className={styles.badgeRow}>
                <Badge variant="default">{currentCard.type}</Badge>
                <Badge variant="default">{currentCard.topic}</Badge>
                <Badge variant={difficultyVariant}>{currentCard.difficultyLevel}</Badge>
              </div>

              <div className={styles.answerHeader}>📖 Đáp án mẫu</div>
              <div className={styles.answerContent}>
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
      </div>

      <KeyboardShortcutsHelp visible={showShortcuts} onClose={() => setShowShortcuts(false)} />
    </div>
  )
}
