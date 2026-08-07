'use client'

import Link from 'next/link'
import { Layers, Target, Mic, FolderKanban } from 'lucide-react'
import styles from './Dashboard.module.css'

interface StudyModeCardsProps {
  dueCount: number
}

export default function StudyModeCards({ dueCount }: StudyModeCardsProps) {
  const modes = [
    {
      href: '/study',
      icon: Layers,
      title: 'Flashcard',
      desc: 'Ôn tập câu hỏi bằng Spaced Repetition.',
      badge: dueCount > 0 ? `${dueCount} thẻ đến hạn` : 'Sẵn sàng',
    },
    {
      href: '/mock-interview',
      icon: Target,
      title: 'Mock Interview',
      desc: 'Phỏng vấn giả lập với đếm ngược thời gian.',
      badge: 'Thực chiến',
    },
    {
      href: '/practice-aloud',
      icon: Mic,
      title: 'Luyện nói',
      desc: 'Trả lời THÀNH TIẾNG rèn khẩu hình.',
      badge: 'Phản xạ',
    },
    {
      href: '/topic-review',
      icon: FolderKanban,
      title: 'Ôn chủ đề',
      desc: 'Tập trung vào Behavioral, Technical...',
      badge: 'Chuyên sâu',
    },
  ]

  return (
    <div className={styles.modeGrid}>
      {modes.map((mode) => {
        const Icon = mode.icon
        return (
          <Link key={mode.href} href={mode.href} className={styles.modeCard}>
            <div className={styles.modeIcon}>
              <Icon size={24} strokeWidth={1.5} />
            </div>
            <div className={styles.modeTitle}>{mode.title}</div>
            <div className={styles.modeDesc}>{mode.desc}</div>
            <div className={styles.modeBadge}>{mode.badge}</div>
          </Link>
        )
      })}
    </div>
  )
}
