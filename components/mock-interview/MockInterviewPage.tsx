'use client'

import { useState, useRef, useCallback } from 'react'
import Link from 'next/link'
import MockSetup from './MockSetup'
import MockQuestion from './MockQuestion'
import MockReview from './MockReview'
import MockSummary from './MockSummary'
import { useToast } from '@/components/ui/Toast'
import styles from './MockInterview.module.css'
import type { CardWithQuestion } from '@/types'

type MockState = 'setup' | 'interviewing' | 'reviewing' | 'summary'

interface MockResultItem {
  questionId: string
  questionText: string
  answerText: string
  rating: 'good' | 'again'
}

interface MockInterviewPageProps {
  initialTopic?: string
}

export default function MockInterviewPage({ initialTopic }: MockInterviewPageProps) {
  const [state, setState] = useState<MockState>('setup')
  const [loading, setLoading] = useState(false)
  const [questions, setQuestions] = useState<CardWithQuestion[]>([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [sessionId, setSessionId] = useState<string | null>(null)
  const [customTimeLimit, setCustomTimeLimit] = useState<number | null>(null)
  const [results, setResults] = useState<MockResultItem[]>([])
  const [userNotes, setUserNotes] = useState('')

  const sessionStartRef = useRef(Date.now())
  const { showToast } = useToast()

  // Helper to determine time limit per card
  const getTimeLimitForCard = (card: CardWithQuestion) => {
    if (customTimeLimit !== null) return customTimeLimit
    if (card.defaultTimeLimit) return card.defaultTimeLimit

    switch (card.type) {
      case 'behavioral': return 120
      case 'technical': return 90
      case 'situational': return 60
      case 'brainteaser': return 180
      default: return 90
    }
  }

  // Start interview session
  const handleStart = async (config: {
    questionCount: number
    topics: string[]
    timePerQuestion: number | null
    experienceLevel?: string
    targetRole?: string
  }) => {
    setLoading(true)
    try {
      const res = await fetch('/api/mock-interview/start', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Failed to start mock interview')
      }

      setQuestions(data.questions)
      setSessionId(data.sessionId)
      setCustomTimeLimit(data.timePerQuestion)
      setCurrentIndex(0)
      setResults([])
      setState('interviewing')
      sessionStartRef.current = Date.now()
    } catch (error) {
      console.error('Error starting mock interview:', error)
      showToast((error as Error).message || 'Lỗi khi tạo phiên phỏng vấn', 'error')
    } finally {
      setLoading(false)
    }
  }

  // Done with current question -> go to reviewing
  const handleQuestionDone = (notes: string) => {
    setUserNotes(notes)
    setState('reviewing')
  }

  // Review card rating -> next card or summary
  const handleReviewRate = useCallback(
    async (rating: 'good' | 'again', checkedKeyPoints: number[]) => {
      const card = questions[currentIndex]
      if (!card) return

      try {
        await fetch('/api/mock-interview/review', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            sessionId,
            questionId: card.id,
            rating,
            timeSpent: 0,
            checkedKeyPoints,
            userNotes,
          }),
        })

        const newResult: MockResultItem = {
          questionId: card.id,
          questionText: card.questionText,
          answerText: card.answerText,
          rating,
        }

        setResults((prev) => [...prev, newResult])

        if (currentIndex + 1 >= questions.length) {
          // End session
          if (sessionId) {
            await fetch(`/api/mock-interview/end/${sessionId}`, {
              method: 'PATCH',
            }).catch(() => {})
          }
          setState('summary')
        } else {
          setCurrentIndex((prev) => prev + 1)
          setUserNotes('')
          setState('interviewing')
        }
      } catch (error) {
        console.error('Error submitting review:', error)
        showToast('Lỗi khi lưu đánh giá. Thử lại.', 'error')
      }
    },
    [questions, currentIndex, sessionId, userNotes, showToast]
  )

  // Retry failed questions
  const handleRetryFailed = () => {
    const failedIds = new Set(results.filter((r) => r.rating === 'again').map((r) => r.questionId))
    const failedQuestions = questions.filter((q) => failedIds.has(q.id))
    if (failedQuestions.length > 0) {
      setQuestions(failedQuestions)
      setCurrentIndex(0)
      setResults([])
      setState('interviewing')
      sessionStartRef.current = Date.now()
    }
  }

  const currentCard = questions[currentIndex]

  return (
    <div className={styles.container}>
      {initialTopic && (
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 'var(--space-4)', background: 'var(--accent-light)', padding: 'var(--space-2) var(--space-4)', borderRadius: 'var(--radius-md)', border: '1px solid var(--accent)' }}>
          <span style={{ fontSize: 'var(--text-sm)', color: 'var(--accent)', fontWeight: 600 }}>
            🎯 Đang phỏng vấn chủ đề: {initialTopic}
          </span>
          <Link href="/mock-interview" style={{ fontSize: 'var(--text-xs)', color: 'var(--accent)', textDecoration: 'underline' }}>
            ✕ Xóa bộ lọc
          </Link>
        </div>
      )}
      {state === 'setup' && (
        <MockSetup initialTopic={initialTopic} onStart={handleStart} loading={loading} />
      )}

      {state === 'interviewing' && currentCard && (
        <MockQuestion
          card={currentCard}
          currentIndex={currentIndex}
          totalCards={questions.length}
          timeLimit={getTimeLimitForCard(currentCard)}
          onDone={handleQuestionDone}
        />
      )}

      {state === 'reviewing' && currentCard && (
        <MockReview card={currentCard} onRate={handleReviewRate} />
      )}

      {state === 'summary' && (
        <MockSummary
          results={results}
          totalDuration={Math.round((Date.now() - sessionStartRef.current) / 1000)}
          onRetryFailed={handleRetryFailed}
        />
      )}
    </div>
  )
}
