'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Target, LayoutDashboard, RotateCcw, ChevronDown, ChevronUp } from 'lucide-react'
import Button from '@/components/ui/Button'
import ReactMarkdown from 'react-markdown'
import styles from './MockInterview.module.css'

interface MockResultItem {
  questionId: string
  questionText: string
  answerText: string
  rating: 'good' | 'again'
}

interface MockSummaryProps {
  results: MockResultItem[]
  totalDuration: number // seconds
  onRetryFailed?: () => void
}

export default function MockSummary({ results, totalDuration, onRetryFailed }: MockSummaryProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const passCount = results.filter((r) => r.rating === 'good').length
  const failCount = results.filter((r) => r.rating === 'again').length
  const total = results.length
  const passPercent = total > 0 ? Math.round((passCount / total) * 100) : 0
  const avgTimeSeconds = total > 0 ? Math.round(totalDuration / total) : 0

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60)
    const s = secs % 60
    if (mins < 1) return `${s}s`
    return `${mins}m ${s > 0 ? `${s}s` : ''}`
  }

  const failedItems = results.filter((r) => r.rating === 'again')

  return (
    <div className={styles.summaryCard}>
      <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-4)' }}>
        <Target size={48} strokeWidth={1.5} color="var(--accent)" />
      </div>
      <h2 style={{ fontSize: 'var(--text-2xl)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
        Phiên phỏng vấn hoàn tất!
      </h2>
      <p style={{ fontSize: 'var(--text-xs)', color: 'var(--text-secondary)', marginBottom: 'var(--space-4)', fontFamily: 'var(--font-mono)' }}>
        Tỉ lệ nắm: {passCount}/{total} ({passPercent}%) · Thời gian: {formatDuration(totalDuration)} · TB: {formatDuration(avgTimeSeconds)}/câu
      </p>

      {/* Bar chart ratio */}
      <div className={styles.ratioBarContainer}>
        <div className={styles.ratioBar}>
          <div className={styles.ratioBarPass} style={{ width: `${passPercent}%` }} />
          <div className={styles.ratioBarFail} style={{ width: `${100 - passPercent}%` }} />
        </div>
        <div className={styles.ratioLegend}>
          <span style={{ color: 'var(--color-good)' }}>Đã nắm: {passCount}</span>
          <span style={{ color: 'var(--color-again)' }}>Cần ôn lại: {failCount}</span>
        </div>
      </div>

      {/* Failed questions list */}
      {failedItems.length > 0 && (
        <div style={{ textAlign: 'left', marginTop: 'var(--space-6)' }}>
          <div style={{ fontSize: 'var(--text-xs)', fontWeight: 700, color: 'var(--text-secondary)', marginBottom: 'var(--space-3)', textTransform: 'uppercase' }}>
            Câu cần ôn lại ({failedItems.length}):
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-2)' }}>
            {failedItems.map((item) => (
              <div
                key={item.questionId}
                style={{
                  background: 'var(--bg-tertiary)',
                  borderRadius: 'var(--radius-md)',
                  padding: 'var(--space-3) var(--space-4)',
                  cursor: 'pointer',
                  border: '1px solid var(--border-color)',
                }}
                onClick={() => setExpandedId(expandedId === item.questionId ? null : item.questionId)}
              >
                <div style={{ fontWeight: 600, fontSize: 'var(--text-sm)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span>{item.questionText}</span>
                  {expandedId === item.questionId ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </div>
                {expandedId === item.questionId && (
                  <div style={{ marginTop: 'var(--space-3)', fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: 'var(--space-2)' }}>
                    <ReactMarkdown>{item.answerText}</ReactMarkdown>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div style={{ display: 'flex', justifyContent: 'center', gap: 'var(--space-3)', marginTop: 'var(--space-6)' }}>
        <Link href="/dashboard">
          <Button variant="secondary">
            <LayoutDashboard size={16} strokeWidth={1.5} />
            <span>Về Dashboard</span>
          </Button>
        </Link>
        {failedItems.length > 0 && onRetryFailed && (
          <Button variant="primary" onClick={onRetryFailed}>
            <RotateCcw size={16} strokeWidth={1.5} />
            <span>Luyện lại câu sai</span>
          </Button>
        )}
      </div>
    </div>
  )
}
