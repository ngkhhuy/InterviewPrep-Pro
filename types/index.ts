// ============================================
// Shared TypeScript Types
// ============================================

// SRS Types
export type Rating = 'again' | 'hard' | 'good'

export type CardStatus = 'new_card' | 'learning' | 'review' | 'relearning'

export interface CardProgress {
  easeFactor: number // Mặc định 2.5, tối thiểu 1.3
  interval: number // Ngày (float, có thể < 1)
  repetitions: number // Số lần ôn liên tiếp thành công
  status: CardStatus
  nextReviewDate: Date | null
  lastReviewDate: Date | null
  lastRating: Rating | null
}

export interface SRSUpdate {
  easeFactor: number
  interval: number
  repetitions: number
  status: CardStatus
  nextReviewDate: Date
}

// Question Types
export type QuestionType = 'behavioral' | 'technical' | 'situational' | 'brainteaser'
export type DifficultyLevel = 'easy' | 'medium' | 'hard'
export type ExperienceLevel = 'intern' | 'fresher' | 'junior' | 'mid' | 'senior' | 'lead'
export type StudyMode = 'flashcard' | 'mock_interview' | 'topic_review' | 'practice_out_loud'

export interface Question {
  id: string
  type: QuestionType
  topic: string
  tags: string[]
  questionText: string
  answerText: string
  keyPoints: string[]
  cueKeywords: string[]
  defaultTimeLimit: number
  difficultyLevel: DifficultyLevel
  experienceLevel: ExperienceLevel
  targetRole: string
  isDefault: boolean
  createdBy: string | null
  createdAt: Date
  updatedAt: Date
}

export interface CardWithQuestion extends Question {
  progress: CardProgress
}

// Review metadata
export interface ReviewMetadata {
  timeSpent: number
  usedCue: boolean
  checkedKeyPoints: number[]
  userNotes?: string
}

// Today's stats
export interface TodayStats {
  newCardsStudied: number
  reviewCardsStudied: number
  totalDue: number
  streakDays: number
}

// Streak info
export interface StreakInfo {
  current: number
  best: number
  atRisk: boolean
}

export interface DailyStatData {
  date: string
  again: number
  hard: number
  good: number
}

// Recent session
export interface RecentSession {
  mode: StudyMode
  startedAt: Date
  totalCards: number
  goodCount: number
  againCount: number
  duration: number
}

// Dashboard stats response
export interface DashboardStats {
  streak: StreakInfo
  today: {
    newCardsStudied: number
    newCardLimit: number
    reviewDue: number
    completed: number
  }
  weeklyData: DailyStatData[]
  recentSession: RecentSession | null
}