'use client'

import { useState, useCallback } from 'react'
import { CheckCircle2, Check } from 'lucide-react'
import styles from './Flashcard.module.css'

interface KeyPointsChecklistProps {
  keyPoints: string[]
  onCheckedChange: (checkedIndices: number[]) => void
}

export default function KeyPointsChecklist({ keyPoints, onCheckedChange }: KeyPointsChecklistProps) {
  const [checked, setChecked] = useState<Set<number>>(new Set())

  const toggle = useCallback(
    (index: number) => {
      let nextArray: number[] = []
      setChecked((prev) => {
        const next = new Set(prev)
        if (next.has(index)) {
          next.delete(index)
        } else {
          next.add(index)
        }
        nextArray = Array.from(next)
        return next
      })
      onCheckedChange(nextArray)
    },
    [onCheckedChange]
  )

  if (keyPoints.length === 0) return null

  return (
    <div className={styles.checklist}>
      <div className={styles.checklistTitle}>
        <CheckCircle2 size={16} strokeWidth={1.5} color="var(--accent)" />
        <span>Kiểm tra ý chính:</span>
      </div>
      {keyPoints.map((point, i) => (
        <div
          key={i}
          className={styles.checklistItem}
          onClick={() => toggle(i)}
          role="checkbox"
          aria-checked={checked.has(i)}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              toggle(i)
            }
          }}
        >
          <div className={`${styles.checkbox} ${checked.has(i) ? styles.checked : ''}`}>
            {checked.has(i) && <Check size={12} strokeWidth={2} className={styles.checkmark} />}
          </div>
          <span className={styles.checklistLabel}>{point}</span>
        </div>
      ))}
    </div>
  )
}
