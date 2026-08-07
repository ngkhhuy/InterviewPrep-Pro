'use client'

import { useState, useEffect } from 'react'
import { Sparkles, Pencil, Save } from 'lucide-react'
import Modal from '@/components/ui/Modal'
import Button from '@/components/ui/Button'
import { Input, Textarea } from '@/components/ui/Input'
import styles from './Library.module.css'
import type { Question } from '@/types'

interface QuestionFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  initialQuestion?: Question | null
}

export default function QuestionFormModal({
  isOpen,
  onClose,
  onSuccess,
  initialQuestion,
}: QuestionFormModalProps) {
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    type: 'behavioral',
    topic: 'leadership',
    tags: '',
    questionText: '',
    answerText: '',
    keyPoints: '',
    cueKeywords: '',
    defaultTimeLimit: '90',
    difficultyLevel: 'medium',
    experienceLevel: 'fresher',
    targetRole: 'fullstack',
  })

  useEffect(() => {
    if (initialQuestion) {
      setFormData({
        type: initialQuestion.type,
        topic: initialQuestion.topic,
        tags: initialQuestion.tags.join(', '),
        questionText: initialQuestion.questionText,
        answerText: initialQuestion.answerText,
        keyPoints: initialQuestion.keyPoints.join('\n'),
        cueKeywords: initialQuestion.cueKeywords.join(', '),
        defaultTimeLimit: String(initialQuestion.defaultTimeLimit),
        difficultyLevel: initialQuestion.difficultyLevel,
        experienceLevel: initialQuestion.experienceLevel || 'fresher',
        targetRole: initialQuestion.targetRole || 'fullstack',
      })
    } else {
      setFormData({
        type: 'behavioral',
        topic: 'leadership',
        tags: '',
        questionText: '',
        answerText: '',
        keyPoints: '',
        cueKeywords: '',
        defaultTimeLimit: '90',
        difficultyLevel: 'medium',
        experienceLevel: 'fresher',
        targetRole: 'fullstack',
      })
    }
  }, [initialQuestion, isOpen])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (formData.questionText.trim().length < 10) {
      setError('Câu hỏi phải có ít nhất 10 ký tự')
      return
    }
    if (formData.answerText.trim().length < 20) {
      setError('Đáp án mẫu phải có ít nhất 20 ký tự')
      return
    }

    setLoading(true)

    const payload = {
      type: formData.type,
      topic: formData.topic.trim(),
      tags: formData.tags.split(',').map((t) => t.trim()).filter(Boolean),
      questionText: formData.questionText.trim(),
      answerText: formData.answerText.trim(),
      keyPoints: formData.keyPoints.split('\n').map((k) => k.trim()).filter(Boolean),
      cueKeywords: formData.cueKeywords.split(',').map((c) => c.trim()).filter(Boolean),
      defaultTimeLimit: parseInt(formData.defaultTimeLimit, 10) || 90,
      difficultyLevel: formData.difficultyLevel,
      experienceLevel: formData.experienceLevel,
      targetRole: formData.targetRole.trim(),
    }

    try {
      const url = initialQuestion ? `/api/questions/${initialQuestion.id}` : '/api/questions'
      const method = initialQuestion ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.error || 'Đã xảy ra lỗi khi lưu câu hỏi')
      }

      onSuccess()
      onClose()
    } catch (err) {
      setError((err as Error).message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={
        initialQuestion ? (
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Pencil size={18} strokeWidth={1.5} color="var(--accent)" />
            <span>Chỉnh sửa câu hỏi</span>
          </span>
        ) : (
          <span style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Sparkles size={18} strokeWidth={1.5} color="var(--accent)" />
            <span>Thêm câu hỏi mới</span>
          </span>
        )
      }
    >
      <form onSubmit={handleSubmit} className={styles.formGrid}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr 1fr', gap: 'var(--space-3)' }}>
          <div>
            <label className="formLabel" style={{ fontSize: 'var(--text-xs)', fontWeight: 700, display: 'block', marginBottom: 'var(--space-1)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Loại câu hỏi:</label>
            <select
              className={styles.selectInput}
              style={{ width: '100%' }}
              value={formData.type}
              onChange={(e) => setFormData((p) => ({ ...p, type: e.target.value }))}
            >
              <option value="behavioral">Behavioral</option>
              <option value="technical">Technical</option>
              <option value="situational">Situational</option>
              <option value="brainteaser">Brainteaser</option>
            </select>
          </div>

          <div>
            <label className="formLabel" style={{ fontSize: 'var(--text-xs)', fontWeight: 700, display: 'block', marginBottom: 'var(--space-1)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Độ khó:</label>
            <select
              className={styles.selectInput}
              style={{ width: '100%' }}
              value={formData.difficultyLevel}
              onChange={(e) => setFormData((p) => ({ ...p, difficultyLevel: e.target.value }))}
            >
              <option value="easy">Easy</option>
              <option value="medium">Medium</option>
              <option value="hard">Hard</option>
            </select>
          </div>

          <div>
            <label className="formLabel" style={{ fontSize: 'var(--text-xs)', fontWeight: 700, display: 'block', marginBottom: 'var(--space-1)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Cấp bậc:</label>
            <select
              className={styles.selectInput}
              style={{ width: '100%' }}
              value={formData.experienceLevel}
              onChange={(e) => setFormData((p) => ({ ...p, experienceLevel: e.target.value }))}
            >
              <option value="intern">Intern</option>
              <option value="fresher">Fresher</option>
              <option value="junior">Junior</option>
              <option value="mid">Mid-level</option>
              <option value="senior">Senior</option>
              <option value="lead">Lead / Manager</option>
            </select>
          </div>

          <div>
            <label className="formLabel" style={{ fontSize: 'var(--text-xs)', fontWeight: 700, display: 'block', marginBottom: 'var(--space-1)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Vị trí (Role):</label>
            <input
              type="text"
              className={styles.selectInput}
              style={{ width: '100%' }}
              placeholder="fullstack, frontend, backend..."
              value={formData.targetRole}
              onChange={(e) => setFormData((p) => ({ ...p, targetRole: e.target.value }))}
            />
          </div>
        </div>

        <Input
          label="Chủ đề (Topic)"
          placeholder="leadership, algorithms, system_design..."
          value={formData.topic}
          onChange={(e) => setFormData((p) => ({ ...p, topic: e.target.value }))}
          required
        />

        <Input
          label="Tags (cách nhau bởi dấu phẩy)"
          placeholder="amazon, star_method, javascript"
          value={formData.tags}
          onChange={(e) => setFormData((p) => ({ ...p, tags: e.target.value }))}
        />

        <Textarea
          label="Nội dung câu hỏi *"
          placeholder="Nhập nội dung câu hỏi..."
          value={formData.questionText}
          onChange={(e) => setFormData((p) => ({ ...p, questionText: e.target.value }))}
          rows={3}
          required
        />

        <Textarea
          label="Đáp án mẫu * (Hỗ trợ Markdown)"
          placeholder="Nhập đáp án chi tiết..."
          value={formData.answerText}
          onChange={(e) => setFormData((p) => ({ ...p, answerText: e.target.value }))}
          rows={5}
          required
        />

        <Textarea
          label="Ý chính (Mỗi ý 1 dòng)"
          placeholder="Ý 1&#10;Ý 2&#10;Ý 3"
          value={formData.keyPoints}
          onChange={(e) => setFormData((p) => ({ ...p, keyPoints: e.target.value }))}
          rows={3}
        />

        <Input
          label="Từ khóa gợi ý (Cue Keywords - cách nhau bởi dấu phẩy)"
          placeholder="STAR, leadership, communication"
          value={formData.cueKeywords}
          onChange={(e) => setFormData((p) => ({ ...p, cueKeywords: e.target.value }))}
        />

        <Input
          label="Thời gian mặc định (giây)"
          type="number"
          value={formData.defaultTimeLimit}
          onChange={(e) => setFormData((p) => ({ ...p, defaultTimeLimit: e.target.value }))}
        />

        {error && (
          <div style={{ color: 'var(--color-again)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-4)' }}>
          <Button variant="secondary" onClick={onClose} type="button">
            Hủy
          </Button>
          <Button variant="primary" loading={loading} type="submit">
            <Save size={16} strokeWidth={1.5} />
            <span>{initialQuestion ? 'Cập nhật' : 'Lưu câu hỏi'}</span>
          </Button>
        </div>
      </form>
    </Modal>
  )
}
