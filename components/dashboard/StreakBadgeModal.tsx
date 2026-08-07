'use client'

import { useEffect, useState } from 'react'
import { Award } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'

interface StreakBadgeModalProps {
  currentStreak: number
}

const MILESTONES = [3, 7, 14, 30, 60, 100, 365]

export default function StreakBadgeModal({ currentStreak }: StreakBadgeModalProps) {
  const [activeMilestone, setActiveMilestone] = useState<number | null>(null)

  useEffect(() => {
    if (currentStreak <= 0) return

    for (const milestone of MILESTONES) {
      if (currentStreak >= milestone) {
        const key = `streak_badge_${milestone}`
        const alreadySeen = localStorage.getItem(key)
        if (!alreadySeen) {
          setActiveMilestone(milestone)
          break
        }
      }
    }
  }, [currentStreak])

  const handleClose = () => {
    if (activeMilestone) {
      localStorage.setItem(`streak_badge_${activeMilestone}`, 'true')
    }
    setActiveMilestone(null)
  }

  if (!activeMilestone) return null

  return (
    <Modal isOpen={Boolean(activeMilestone)} onClose={handleClose} title="🎉 Đạt mốc Streak mới!">
      <div style={{ textAlign: 'center', padding: 'var(--space-4) 0' }}>
        <div style={{ display: 'flex', justifyContent: 'center', marginBottom: 'var(--space-4)' }}>
          <Award size={64} color="var(--color-gold)" strokeWidth={1.5} />
        </div>
        <h3 style={{ fontSize: 'var(--text-xl)', fontWeight: 700, marginBottom: 'var(--space-2)' }}>
          Chúc mừng! Bạn đã ôn tập {activeMilestone} ngày liên tiếp!
        </h3>
        <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-6)', lineHeight: 1.6 }}>
          Sự kiên trì chính là chìa khóa để làm chủ cuộc phỏng vấn. Tiếp tục phát huy nhé! 💪
        </p>
        <Button variant="primary" size="lg" fullWidth onClick={handleClose}>
          Tiếp tục ôn tập
        </Button>
      </div>
    </Modal>
  )
}
