'use client'

import { useState } from 'react'
import { Target, Rocket } from 'lucide-react'
import Button from '@/components/ui/Button'
import styles from './MockInterview.module.css'

interface MockSetupProps {
  initialTopic?: string
  onStart: (config: {
    questionCount: number
    topics: string[]
    timePerQuestion: number | null
    experienceLevel?: string
    targetRole?: string
  }) => void
  loading?: boolean
}

export default function MockSetup({ initialTopic, onStart, loading }: MockSetupProps) {
  const [questionCount, setQuestionCount] = useState(10)
  const [selectedTopics, setSelectedTopics] = useState<string[]>(
    initialTopic ? [initialTopic] : []
  )
  const [timeMode, setTimeMode] = useState<'default' | '30' | '60' | '90' | '120'>('default')
  const [experienceLevel, setExperienceLevel] = useState<string>('')
  const [targetRole, setTargetRole] = useState<string>('')

  const availableTopics = [
    { id: 'behavioral', label: 'Behavioral' },
    { id: 'technical', label: 'Technical' },
    { id: 'situational', label: 'Situational' },
    { id: 'brainteaser', label: 'Brainteaser' },
  ]

  const availableLevels = [
    { id: '', label: 'Tất cả cấp bậc' },
    { id: 'intern', label: 'Intern' },
    { id: 'fresher', label: 'Fresher' },
    { id: 'junior', label: 'Junior' },
    { id: 'mid', label: 'Mid-level' },
    { id: 'senior', label: 'Senior' },
    { id: 'lead', label: 'Lead / Manager' },
  ]

  const availableRoles = [
    { id: '', label: 'Tất cả vị trí' },
    { id: 'fullstack', label: 'Fullstack' },
    { id: 'frontend', label: 'Frontend' },
    { id: 'backend', label: 'Backend' },
    { id: 'devops', label: 'DevOps' },
    { id: 'mobile', label: 'Mobile' },
  ]

  const toggleTopic = (topicId: string) => {
    setSelectedTopics((prev) => {
      if (prev.includes(topicId)) {
        return prev.filter((t) => t !== topicId)
      }
      return [...prev, topicId]
    })
  }

  const handleStart = () => {
    const timePerQuestion = timeMode === 'default' ? null : parseInt(timeMode, 10)
    onStart({
      questionCount,
      topics: selectedTopics,
      timePerQuestion,
      experienceLevel: experienceLevel || undefined,
      targetRole: targetRole || undefined,
    })
  }

  return (
    <div className={styles.setupCard}>
      <h1 className={styles.setupTitle}>
        <Target size={24} strokeWidth={1.5} color="var(--accent)" />
        <span>Phỏng vấn mô phỏng</span>
      </h1>
      <p className={styles.setupSubtitle}>
        Luyện tập trả lời câu hỏi dưới áp lực thời gian thực như phỏng vấn thật.
      </p>

      {/* Số câu hỏi */}
      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Số lượng câu hỏi:</label>
        <div className={styles.optionGrid}>
          {[5, 10, 15].map((count) => (
            <button
              key={count}
              type="button"
              className={`${styles.optionBtn} ${questionCount === count ? styles.selected : ''}`}
              onClick={() => setQuestionCount(count)}
            >
              {count} câu
            </button>
          ))}
        </div>
      </div>

      {/* Cấp bậc */}
      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Cấp bậc phỏng vấn:</label>
        <div className={styles.optionGrid}>
          {availableLevels.map((lvl) => (
            <button
              key={lvl.id}
              type="button"
              className={`${styles.optionBtn} ${experienceLevel === lvl.id ? styles.selected : ''}`}
              onClick={() => setExperienceLevel(lvl.id)}
            >
              {lvl.label}
            </button>
          ))}
        </div>
      </div>

      {/* Vị trí */}
      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Vị trí ứng tuyển (Role):</label>
        <div className={styles.optionGrid}>
          {availableRoles.map((r) => (
            <button
              key={r.id}
              type="button"
              className={`${styles.optionBtn} ${targetRole === r.id ? styles.selected : ''}`}
              onClick={() => setTargetRole(r.id)}
            >
              {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Chủ đề */}
      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Chủ đề câu hỏi:</label>
        <div className={styles.optionGrid}>
          <button
            type="button"
            className={`${styles.optionBtn} ${selectedTopics.length === 0 ? styles.selected : ''}`}
            onClick={() => setSelectedTopics([])}
          >
            Tất cả chủ đề ✓
          </button>
          {availableTopics.map((t) => (
            <button
              key={t.id}
              type="button"
              className={`${styles.optionBtn} ${selectedTopics.includes(t.id) ? styles.selected : ''}`}
              onClick={() => toggleTopic(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Thời gian mỗi câu */}
      <div className={styles.formGroup}>
        <label className={styles.formLabel}>Thời gian mỗi câu:</label>
        <div className={styles.optionGrid}>
          {[
            { id: 'default', label: 'Mặc định (theo loại)' },
            { id: '30', label: '30 giây' },
            { id: '60', label: '60 giây' },
            { id: '90', label: '90 giây' },
            { id: '120', label: '120 giây' },
          ].map((mode) => (
            <button
              key={mode.id}
              type="button"
              className={`${styles.optionBtn} ${timeMode === mode.id ? styles.selected : ''}`}
              onClick={() => setTimeMode(mode.id as typeof timeMode)}
            >
              {mode.label}
            </button>
          ))}
        </div>

        {timeMode === 'default' && (
          <div className={styles.infoBox}>
            Mặc định: Behavioral: 120s | Technical: 90s | Situational: 60s | Brainteaser: 180s
          </div>
        )}
      </div>

      <Button
        variant="primary"
        size="lg"
        fullWidth
        loading={loading}
        onClick={handleStart}
        className={styles.startBtn}
      >
        <Rocket size={18} strokeWidth={1.5} />
        <span>Bắt đầu phiên phỏng vấn</span>
      </Button>
    </div>
  )
}
