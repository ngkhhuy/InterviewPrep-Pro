'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Briefcase,
  Code2,
  HelpCircle,
  Brain,
  FolderKanban,
  Layers,
  Target,
} from 'lucide-react'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import styles from './TopicReview.module.css'
import flashStyles from '@/components/flashcard/Flashcard.module.css'

interface TopicStat {
  type: string
  totalQuestions: number
  dueCount: number
  masteredCount: number
  subtopics: Array<{ name: string; count: number }>
}

const typeIcons: Record<string, typeof Briefcase> = {
  behavioral: Briefcase,
  technical: Code2,
  situational: HelpCircle,
  brainteaser: Brain,
}

const typeLabels: Record<string, string> = {
  behavioral: 'Behavioral',
  technical: 'Technical',
  situational: 'Situational',
  brainteaser: 'Brainteaser',
}

export default function TopicReviewPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [topics, setTopics] = useState<TopicStat[]>([])
  const [selectedTopic, setSelectedTopic] = useState<{ id: string; label: string; count: number; due: number } | null>(null)

  const [experienceLevel, setExperienceLevel] = useState('')
  const [targetRole, setTargetRole] = useState('')

  useEffect(() => {
    async function loadStats() {
      try {
        const res = await fetch('/api/topics/stats')
        const data = await res.json()
        if (data.topics) {
          setTopics(data.topics)
        }
      } catch (error) {
        console.error('Error loading topic stats:', error)
      } finally {
        setLoading(false)
      }
    }

    loadStats()
  }, [])

  const handleSelectType = (stat: TopicStat) => {
    setSelectedTopic({
      id: stat.type,
      label: typeLabels[stat.type] || stat.type,
      count: stat.totalQuestions,
      due: stat.dueCount,
    })
  }

  const handleSelectSubtopic = (subtopicName: string, count: number) => {
    setSelectedTopic({
      id: subtopicName,
      label: subtopicName,
      count,
      due: 0,
    })
  }

  const handleChooseMode = (mode: 'flashcard' | 'mock') => {
    if (!selectedTopic) return

    const query = new URLSearchParams()
    query.set('topic', selectedTopic.id)
    if (experienceLevel) query.set('experienceLevel', experienceLevel)
    if (targetRole) query.set('targetRole', targetRole)

    if (mode === 'flashcard') {
      router.push(`/study?${query.toString()}`)
    } else {
      router.push(`/mock-interview?${query.toString()}`)
    }
  }

  if (loading) {
    return (
      <div className={flashStyles.loadingContainer}>
        <div className={flashStyles.spinner} />
        <div className={flashStyles.loadingText}>Đang tải danh sách chủ đề...</div>
      </div>
    )
  }

  // Flatten all subtopics for tag cloud
  const allSubtopics = topics.flatMap((t) => t.subtopics)

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Ôn tập theo chủ đề</h1>
      <p className={styles.subtitle}>
        Chọn một nhóm chủ đề hoặc từ khóa để ôn tập tập trung bằng Flashcard hoặc Mock Interview.
      </p>

      {/* Main categories grid */}
      <div className={styles.grid}>
        {topics.map((stat) => {
          const Icon = typeIcons[stat.type] || FolderKanban
          return (
            <div
              key={stat.type}
              className={styles.topicCard}
              onClick={() => handleSelectType(stat)}
            >
              <div className={styles.topicIcon}>
                <Icon size={28} strokeWidth={1.5} />
              </div>
              <div className={styles.topicName}>{typeLabels[stat.type] || stat.type}</div>
              <div className={styles.topicMeta}>{stat.totalQuestions} câu hỏi</div>
              {stat.dueCount > 0 && (
                <div className={styles.dueBadge}>{stat.dueCount} đến hạn</div>
              )}
            </div>
          )
        })}
      </div>

      {/* Subtopics Tag Cloud */}
      {allSubtopics.length > 0 && (
        <div className={styles.tagCloudSection}>
          <div className={styles.sectionTitle}>Hoặc chọn theo topic cụ thể:</div>
          <div className={styles.tagCloud}>
            {allSubtopics.map((sub) => (
              <button
                key={sub.name}
                type="button"
                className={styles.tagChip}
                onClick={() => handleSelectSubtopic(sub.name, sub.count)}
              >
                {sub.name} ({sub.count})
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Mode selection modal */}
      <Modal
        isOpen={Boolean(selectedTopic)}
        onClose={() => setSelectedTopic(null)}
        title="Chọn chế độ ôn tập"
      >
        {selectedTopic && (
          <div className={styles.modalContent}>
            <div className={styles.modalTitle}>{selectedTopic.label}</div>
            <div className={styles.modalMeta}>
              {selectedTopic.count} câu hỏi
              {selectedTopic.due > 0 ? ` · ${selectedTopic.due} câu đến hạn` : ''}
            </div>

            <div className={styles.modalActions}>
              <Button variant="primary" size="lg" onClick={() => handleChooseMode('flashcard')}>
                <Layers size={18} strokeWidth={1.5} />
                <span>Flashcard</span>
              </Button>
              <Button variant="secondary" size="lg" onClick={() => handleChooseMode('mock')}>
                <Target size={18} strokeWidth={1.5} />
                <span>Mock Interview</span>
              </Button>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}
