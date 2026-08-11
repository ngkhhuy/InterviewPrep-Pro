'use client'

import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { BookOpen } from 'lucide-react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import styles from '@/app/page.module.css'

export default function TiltFlashcardPreview() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const [flipped, setFlipped] = useState(false)
  const reducedMotion = usePrefersReducedMotion()

  // Auto-flip Q <-> A every 3.2s
  useEffect(() => {
    const timer = setInterval(() => {
      setFlipped((f) => !f)
    }, 3200)
    return () => clearInterval(timer)
  }, [])

  // Mouse tilt tracking with requestAnimationFrame throttling
  useEffect(() => {
    if (reducedMotion) return
    const el = containerRef.current
    if (!el) return

    let rAF: number

    const handleMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(rAF)
      rAF = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const px = (e.clientX - rect.left) / rect.width - 0.5
        const py = (e.clientY - rect.top) / rect.height - 0.5
        setTilt({
          rx: -py * 16, // max tilt 8 deg
          ry: px * 16,
        })
      })
    }

    const handleMouseLeave = () => {
      cancelAnimationFrame(rAF)
      setTilt({ rx: 0, ry: 0 })
    }

    el.addEventListener('mousemove', handleMouseMove)
    el.addEventListener('mouseleave', handleMouseLeave)

    return () => {
      el.removeEventListener('mousemove', handleMouseMove)
      el.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(rAF)
    }
  }, [reducedMotion])

  return (
    <div className={styles.deckWrapper}>
      {/* Background shadow cards for deck depth effect */}
      <div className={`${styles.shadowCard} ${styles.shadowCard1}`} />
      <div className={`${styles.shadowCard} ${styles.shadowCard2}`} />

      {/* Main 3D Card */}
      <motion.div
        ref={containerRef}
        className={styles.previewContainer3D}
        animate={{
          rotateX: reducedMotion ? 0 : tilt.rx,
          rotateY: reducedMotion ? 0 : tilt.ry + (flipped ? 180 : 0),
        }}
        transition={{
          rotateX: { type: 'spring', stiffness: 150, damping: 20 },
          rotateY: { duration: 0.7, ease: 'easeInOut' },
        }}
      >
        {/* Front Face: Question */}
        <div className={styles.cardFaceFront}>
          <div className={styles.previewBadge}>Behavioral · Leadership</div>
          <div className={styles.previewQuestion}>
            &ldquo;Tell me about a time you had to lead a team through a difficult situation.&rdquo;
          </div>
          <div className={styles.previewHint}>
            💡 Nhấp hoặc đợi 3s để xem lật mặt đáp án mẫu...
          </div>
        </div>

        {/* Back Face: Answer */}
        <div className={styles.cardFaceBack}>
          <div className={styles.previewAnswerTitle}>
            <BookOpen size={16} strokeWidth={2} color="var(--accent)" />
            <span>STAR Framework:</span>
          </div>
          <div className={styles.previewAnswerContent}>
            <strong>Situation:</strong> Team faced tight deadline after requirement changes...
            <br />
            <strong>Action:</strong> Re-prioritized backlog, organized daily standups, unblocked devs...
          </div>
        </div>
      </motion.div>
    </div>
  )
}
