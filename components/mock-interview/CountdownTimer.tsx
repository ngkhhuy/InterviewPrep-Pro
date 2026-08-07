'use client'

import { useEffect, useState, useRef } from 'react'
import styles from './MockInterview.module.css'

interface CountdownTimerProps {
  totalSeconds: number
  onTimeUp: () => void
  isPaused?: boolean
}

export default function CountdownTimer({ totalSeconds, onTimeUp, isPaused }: CountdownTimerProps) {
  const [secondsLeft, setSecondsLeft] = useState(totalSeconds)
  const onTimeUpRef = useRef(onTimeUp)

  useEffect(() => {
    onTimeUpRef.current = onTimeUp
  }, [onTimeUp])

  useEffect(() => {
    setSecondsLeft(totalSeconds)
  }, [totalSeconds])

  useEffect(() => {
    if (isPaused || secondsLeft <= 0) return

    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval)
          onTimeUpRef.current()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(interval)
  }, [isPaused, secondsLeft])

  const percentage = Math.max(0, (secondsLeft / totalSeconds) * 100)

  let colorClass = styles.normal
  if (percentage <= 10 || secondsLeft <= 10) {
    colorClass = styles.danger
  } else if (percentage <= 30) {
    colorClass = styles.warning
  }

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
    const s = secs % 60
    return `${m}:${s.toString().padStart(2, '0')}`
  }

  return (
    <div className={styles.timerContainer}>
      <div className={styles.timerBarTrack}>
        <div
          className={`${styles.timerBarFill} ${colorClass}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
      <div className={styles.timerText}>{formatTime(secondsLeft)}</div>
    </div>
  )
}
