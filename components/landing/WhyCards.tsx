'use client'

import { motion, TargetAndTransition } from 'framer-motion'
import { BrainCircuit, RotateCcw, Timer } from 'lucide-react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import styles from '@/app/page.module.css'

interface CardItem {
  icon: typeof BrainCircuit
  title: string
  desc: string
  iconAnimation: TargetAndTransition
}

export default function WhyCards() {
  const reducedMotion = usePrefersReducedMotion()

  const cards: CardItem[] = [
    {
      icon: BrainCircuit,
      title: 'Active Recall',
      desc: 'Buộc não bộ chủ động "lục tìm" câu trả lời trước khi xem đáp án mẫu. Phương pháp ghi nhớ khoa học được chứng minh hiệu quả nhất.',
      iconAnimation: { scale: [1, 1.08, 1], transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' } },
    },
    {
      icon: RotateCcw,
      title: 'Spaced Repetition',
      desc: 'Thuật toán SM-2 tự động tính toán thời điểm bạn sắp quên để nhắc ôn lại. Tiết kiệm 70% thời gian ôn tập mà vẫn nhớ lâu hơn.',
      iconAnimation: { rotate: [0, -15, 360], transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' } },
    },
    {
      icon: Timer,
      title: 'Mô phỏng áp lực',
      desc: 'Đồng hồ đếm ngược giúp rèn luyện khả năng tư duy nhanh và trả lời trôi chảy ngay cả khi chịu áp lực thời gian trong phỏng vấn thật.',
      iconAnimation: { scale: [1, 0.95, 1.05, 1], transition: { duration: 1.5, repeat: Infinity, ease: 'easeInOut' } },
    },
  ]

  return (
    <div className={styles.whyGrid}>
      {cards.map((card, index) => {
        const Icon = card.icon
        return (
          <motion.div
            key={card.title}
            initial={reducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5, delay: reducedMotion ? 0 : index * 0.12 }}
            whileHover={reducedMotion ? {} : { y: -4 }}
            className={styles.glassCard}
          >
            <motion.div
              animate={reducedMotion ? {} : card.iconAnimation}
              className={styles.cardIconWrapper}
            >
              <Icon className={styles.cardIcon} size={32} strokeWidth={1.5} />
            </motion.div>
            <h3 className={styles.cardTitle}>{card.title}</h3>
            <p className={styles.cardDesc}>{card.desc}</p>
          </motion.div>
        )
      })}
    </div>
  )
}
