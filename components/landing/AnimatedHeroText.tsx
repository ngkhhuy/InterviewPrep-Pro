'use client'

import { motion, Variants } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import MagneticButton from './MagneticButton'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import styles from '@/app/page.module.css'

export default function AnimatedHeroText() {
  const reducedMotion = usePrefersReducedMotion()

  const containerVariants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reducedMotion ? 0 : 0.12,
        delayChildren: reducedMotion ? 0 : 0.1,
      },
    },
  }

  const itemVariants: Variants = {
    hidden: reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: 'easeOut' },
    },
  }

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className={styles.heroContent}
    >
      <motion.h1 variants={itemVariants} className={styles.title}>
        Luyện phỏng vấn thông minh
        <br />
        với <span className={styles.accentWord}>Spaced Repetition</span>
      </motion.h1>

      <motion.p variants={itemVariants} className={styles.subtitle}>
        Ghi nhớ câu trả lời. Tự tin bước vào phòng phỏng vấn.
        <br />
        Không cần AI đắt đỏ. Không cần người ôn cùng.
      </motion.p>

      <motion.div variants={itemVariants} className={styles.ctaWrapper}>
        <MagneticButton href="/register">
          <span>Bắt đầu miễn phí</span>
          <ArrowRight size={18} />
        </MagneticButton>
        <div className={styles.ctaSubtext}>
          Không cần thẻ tín dụng · Đăng ký trong 30 giây
        </div>
      </motion.div>
    </motion.div>
  )
}
