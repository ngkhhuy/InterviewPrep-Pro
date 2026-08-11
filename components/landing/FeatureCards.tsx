'use client'

import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Layers, Target, Mic, FolderKanban } from 'lucide-react'
import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import styles from '@/app/page.module.css'

const features = [
  {
    icon: Layers,
    title: 'Flashcard thông minh',
    desc: 'Ôn câu hỏi với thuật toán ghi nhớ tối ưu. Tự đánh giá mức độ thuộc (Quên → Khó → Dễ) để hệ thống tự xếp lịch ôn tập.',
    reverse: false,
  },
  {
    icon: Target,
    title: 'Mock Interview',
    desc: 'Phỏng vấn mô phỏng với đồng hồ đếm ngược. Trả lời chuỗi 5–15 câu hỏi ngẫu nhiên để rèn luyện tâm lý và phản xạ nhanh.',
    reverse: true,
  },
  {
    icon: Mic,
    title: 'Luyện nói (Practice Out Loud)',
    desc: 'Tập luyện trả lời THÀNH TIẾNG. Rèn luyện khẩu hình, âm điệu và phong thái tự tin khi giải thích các vấn đề phức tạp.',
    reverse: false,
  },
  {
    icon: FolderKanban,
    title: 'Ôn tập theo chủ đề',
    desc: 'Tập trung học chuyên sâu theo từng loại câu hỏi: Behavioral, Technical, Situational, hoặc Brainteaser tùy theo mục tiêu của bạn.',
    reverse: true,
  },
]

function TiltFeatureCard({ item, index }: { item: (typeof features)[0]; index: number }) {
  const cardRef = useRef<HTMLDivElement>(null)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 })
  const reducedMotion = usePrefersReducedMotion()

  const handleMouseMove = (e: React.MouseEvent) => {
    if (reducedMotion || !cardRef.current) return
    const rect = cardRef.current.getBoundingClientRect()
    const px = (e.clientX - rect.left) / rect.width - 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5
    setTilt({ rx: -py * 8, ry: px * 8 }) // maxTilt = 4 deg
  }

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0 })
  }

  const Icon = item.icon

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      initial={
        reducedMotion
          ? { opacity: 1, x: 0 }
          : { opacity: 0, x: item.reverse ? 40 : -40 }
      }
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: reducedMotion ? 0 : index * 0.1 }}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
      }}
      style={{ perspective: 1000 }}
      className={`${styles.featureCard} ${item.reverse ? styles.reverse : ''}`}
    >
      <div className={styles.featureIcon}>
        <Icon size={40} strokeWidth={1.5} />
      </div>
      <div className={styles.featureContent}>
        <h3 className={styles.featureTitle}>{item.title}</h3>
        <p className={styles.featureDesc}>{item.desc}</p>
      </div>
    </motion.div>
  )
}

export default function FeatureCards() {
  return (
    <div className={styles.featuresGrid}>
      {features.map((item, index) => (
        <TiltFeatureCard key={item.title} item={item} index={index} />
      ))}
    </div>
  )
}
