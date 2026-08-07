'use client'

import { useState, useEffect, useCallback } from 'react'
import ReactMarkdown from 'react-markdown'
import {
  BookOpen,
  Plus,
  Search,
  Layers,
  Pencil,
  Trash2,
  ChevronUp,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import Badge from '@/components/ui/Badge'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import QuestionFormModal from './QuestionFormModal'
import { useToast } from '@/components/ui/Toast'
import { debounce, formatDate } from '@/lib/utils'
import { formatInterval } from '@/lib/srs'
import styles from './Library.module.css'
import flashStyles from '@/components/flashcard/Flashcard.module.css'
import type { Question } from '@/types'

interface QuestionWithUserProgress extends Question {
  userProgress?: {
    status: string
    totalReviews: number
    againCount: number
    hardCount: number
    goodCount: number
    easeFactor: number
    interval: number
    nextReviewDate: string | null
  } | null
}

export default function LibraryPage() {
  const [loading, setLoading] = useState(true)
  const [questions, setQuestions] = useState<QuestionWithUserProgress[]>([])
  const [total, setTotal] = useState(0)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  // Filters
  const [searchTerm, setSearchTerm] = useState('')
  const [debouncedSearch, setDebouncedSearch] = useState('')
  const [selectedType, setSelectedType] = useState('')
  const [selectedTopic, setSelectedTopic] = useState('')
  const [selectedDifficulty, setSelectedDifficulty] = useState('')
  const [selectedExperienceLevel, setSelectedExperienceLevel] = useState('')
  const [selectedTargetRole, setSelectedTargetRole] = useState('')
  const [sortOrder, setSortOrder] = useState('newest')

  // Expanded card state
  const [expandedId, setExpandedId] = useState<string | null>(null)

  // Modal states
  const [isFormOpen, setIsFormOpen] = useState(false)
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null)

  const { showToast } = useToast()

  // Debounce search input
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const handleDebounce = useCallback(
    debounce((value: unknown) => setDebouncedSearch(value as string), 300),
    []
  )

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerm(e.target.value)
    handleDebounce(e.target.value)
    setPage(1)
  }

  // Fetch questions
  const loadQuestions = useCallback(async () => {
    setLoading(true)
    try {
      const params = new URLSearchParams({
        search: debouncedSearch,
        type: selectedType,
        topic: selectedTopic,
        difficulty: selectedDifficulty,
        experienceLevel: selectedExperienceLevel,
        targetRole: selectedTargetRole,
        sort: sortOrder,
        page: String(page),
        limit: '10',
      })

      const res = await fetch(`/api/questions?${params.toString()}`)
      const data = await res.json()

      if (data.questions) {
        setQuestions(data.questions)
        setTotal(data.total)
        setTotalPages(data.totalPages)
      }
    } catch (error) {
      console.error('Error loading library questions:', error)
      showToast('Lỗi khi tải thư viện câu hỏi', 'error')
    } finally {
      setLoading(false)
    }
  }, [debouncedSearch, selectedType, selectedTopic, selectedDifficulty, selectedExperienceLevel, selectedTargetRole, sortOrder, page, showToast])

  useEffect(() => {
    loadQuestions()
  }, [loadQuestions])

  // Actions
  const handleDueNow = async (questionId: string) => {
    try {
      const res = await fetch(`/api/questions/${questionId}/due-now`, { method: 'POST' })
      if (!res.ok) throw new Error('Failed to set due now')
      showToast('Đã thêm câu hỏi vào queue ôn ngay hôm nay!', 'success')
      loadQuestions()
    } catch {
      showToast('Lỗi khi đặt câu hỏi ôn ngay', 'error')
    }
  }

  const handleEdit = (q: Question) => {
    setEditingQuestion(q)
    setIsFormOpen(true)
  }

  const handleDelete = async (questionId: string) => {
    if (!confirm('Bạn có chắc chắn muốn xóa câu hỏi này? Hành động này không thể hoàn tác.')) {
      return
    }

    try {
      const res = await fetch(`/api/questions/${questionId}`, { method: 'DELETE' })
      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Xóa thất bại')

      showToast('Đã xóa câu hỏi', 'success')
      loadQuestions()
    } catch (err) {
      showToast((err as Error).message, 'error')
    }
  }

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Thư viện câu hỏi ({total})</h1>
        <Button
          variant="primary"
          onClick={() => {
            setEditingQuestion(null)
            setIsFormOpen(true)
          }}
        >
          <Plus size={16} strokeWidth={1.5} />
          <span>Thêm câu hỏi</span>
        </Button>
      </div>

      {/* Search and Filters */}
      <div className={styles.searchFilterBar}>
        <Input
          placeholder="Tìm kiếm câu hỏi, đáp án, hoặc từ khóa..."
          value={searchTerm}
          onChange={handleSearchChange}
        />

        <div className={styles.filterRow}>
          <span style={{ fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>LỌC:</span>
          <select
            className={styles.selectInput}
            value={selectedType}
            onChange={(e) => { setSelectedType(e.target.value); setPage(1); }}
          >
            <option value="">Tất cả loại</option>
            <option value="behavioral">Behavioral</option>
            <option value="technical">Technical</option>
            <option value="situational">Situational</option>
            <option value="brainteaser">Brainteaser</option>
          </select>

          <select
            className={styles.selectInput}
            value={selectedDifficulty}
            onChange={(e) => { setSelectedDifficulty(e.target.value); setPage(1); }}
          >
            <option value="">Tất cả độ khó</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>

          <select
            className={styles.selectInput}
            value={selectedExperienceLevel}
            onChange={(e) => { setSelectedExperienceLevel(e.target.value); setPage(1); }}
          >
            <option value="">Tất cả cấp bậc</option>
            <option value="intern">Intern</option>
            <option value="fresher">Fresher</option>
            <option value="junior">Junior</option>
            <option value="mid">Mid-level</option>
            <option value="senior">Senior</option>
            <option value="lead">Lead / Manager</option>
          </select>

          <select
            className={styles.selectInput}
            value={selectedTargetRole}
            onChange={(e) => { setSelectedTargetRole(e.target.value); setPage(1); }}
          >
            <option value="">Tất cả vị trí</option>
            <option value="fullstack">Fullstack</option>
            <option value="frontend">Frontend</option>
            <option value="backend">Backend</option>
            <option value="devops">DevOps</option>
            <option value="mobile">Mobile</option>
            <option value="general">Chung (General)</option>
          </select>

          <span style={{ marginLeft: 'auto', fontSize: 'var(--text-xs)', color: 'var(--text-muted)', fontWeight: 600 }}>SẮP XẾP:</span>
          <select
            className={styles.selectInput}
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="newest">Mới nhất</option>
            <option value="oldest">Cũ nhất</option>
          </select>
        </div>
      </div>

      {/* Questions list */}
      {loading ? (
        <div className={flashStyles.loadingContainer}>
          <div className={flashStyles.spinner} />
          <div className={flashStyles.loadingText}>Đang tải câu hỏi...</div>
        </div>
      ) : questions.length === 0 ? (
        <div className={flashStyles.emptyState}>
          <div className={flashStyles.emptyIconContainer}>
            <Search size={48} strokeWidth={1.5} color="var(--text-muted)" />
          </div>
          <h2 className={flashStyles.emptyTitle}>Không tìm thấy câu hỏi phù hợp!</h2>
          <p className={flashStyles.emptySubtitle}>Thử thay đổi từ khóa hoặc bộ lọc phía trên.</p>
        </div>
      ) : (
        <div className={styles.questionList}>
          {questions.map((q) => {
            const isExpanded = expandedId === q.id
            const p = q.userProgress

            return (
              <div
                key={q.id}
                className={styles.questionCard}
                onClick={() => setExpandedId(isExpanded ? null : q.id)}
              >
                <div className={styles.questionHeader}>
                  <div className={styles.questionText}>{q.questionText}</div>
                  <div style={{ color: 'var(--text-muted)' }}>
                    {isExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </div>
                </div>

                <div className={styles.metaRow}>
                  <Badge variant="default">{q.type}</Badge>
                  <Badge variant="default">{q.topic}</Badge>
                  <Badge variant={q.difficultyLevel}>{q.difficultyLevel}</Badge>
                  {q.experienceLevel && <Badge variant="situational">{q.experienceLevel}</Badge>}
                  {q.targetRole && <Badge variant="default">{q.targetRole}</Badge>}
                  {!q.isDefault && <Badge variant="situational">User Created</Badge>}

                  <span style={{ marginLeft: 'auto', fontFamily: 'var(--font-mono)' }}>
                    {p
                      ? `Đã ôn ${p.totalReviews} lần · Ôn tiếp: ${
                          p.nextReviewDate ? formatDate(p.nextReviewDate) : 'hôm nay'
                        }`
                      : 'Chưa ôn'}
                  </span>
                </div>

                {/* Expanded view */}
                {isExpanded && (
                  <div className={styles.expandedContent} onClick={(e) => e.stopPropagation()}>
                    <div className={styles.answerBlock}>
                      <strong style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Đáp án mẫu:</strong>
                      <ReactMarkdown>{q.answerText}</ReactMarkdown>
                    </div>

                    {q.keyPoints.length > 0 && (
                      <div style={{ margin: 'var(--space-2) 0' }}>
                        <strong style={{ fontSize: 'var(--text-xs)', textTransform: 'uppercase', color: 'var(--text-secondary)' }}>Ý chính:</strong>
                        <ul style={{ paddingLeft: 'var(--space-5)', margin: 'var(--space-1) 0' }}>
                          {q.keyPoints.map((kp, idx) => (
                            <li key={idx}>{kp}</li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {q.cueKeywords.length > 0 && (
                      <div style={{ margin: 'var(--space-2) 0', fontSize: 'var(--text-xs)', color: 'var(--text-secondary)' }}>
                        Gợi ý: {q.cueKeywords.join(', ')}
                      </div>
                    )}

                    {p && (
                      <div className={styles.statsBlock}>
                        <strong>Lịch sử SRS:</strong> Tổng {p.totalReviews} lần ôn (Quên: {p.againCount} | Khó: {p.hardCount} | Dễ: {p.goodCount}) · EF: {p.easeFactor.toFixed(1)} · Interval: {formatInterval(p.interval)}
                      </div>
                    )}

                    <div className={styles.actionRow}>
                      <Button variant="secondary" size="sm" onClick={() => handleDueNow(q.id)}>
                        <Layers size={14} strokeWidth={1.5} />
                        <span>Ôn ngay</span>
                      </Button>
                      {!q.isDefault && (
                        <>
                          <Button variant="secondary" size="sm" onClick={() => handleEdit(q)}>
                            <Pencil size={14} strokeWidth={1.5} />
                            <span>Sửa</span>
                          </Button>
                          <Button variant="danger" size="sm" onClick={() => handleDelete(q.id)}>
                            <Trash2 size={14} strokeWidth={1.5} />
                            <span>Xóa</span>
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className={styles.pagination}>
          <button
            className={styles.pageBtn}
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft size={16} />
            <span>Trang trước</span>
          </button>
          <span className={styles.pageInfo}>
            Trang {page} / {totalPages}
          </span>
          <button
            className={styles.pageBtn}
            disabled={page >= totalPages}
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
          >
            <span>Trang sau</span>
            <ChevronRight size={16} />
          </button>
        </div>
      )}

      {/* Add / Edit Question Modal */}
      <QuestionFormModal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        onSuccess={loadQuestions}
        initialQuestion={editingQuestion}
      />
    </div>
  )
}
