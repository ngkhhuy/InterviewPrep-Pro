'use client'

import { Lightbulb } from 'lucide-react'
import styles from './Flashcard.module.css'

interface CueHintProps {
  keywords: string[]
  visible: boolean
}

export default function CueHint({ keywords, visible }: CueHintProps) {
  if (!visible || keywords.length === 0) return null

  return (
    <div className={styles.cueHint}>
      <Lightbulb size={18} strokeWidth={1.5} className={styles.cueIcon} />
      <span>Gợi ý: </span>
      {keywords.map((kw, i) => (
        <span key={i}>
          <span className={styles.cueKeyword}>{kw}</span>
          {i < keywords.length - 1 && ', '}
        </span>
      ))}
    </div>
  )
}
