import type { Metadata } from 'next'
import PracticeAloudPage from '@/components/practice-aloud/PracticeAloudPage'

export const metadata: Metadata = {
  title: 'Luyện nói',
  description: 'Luyện tập trả lời câu hỏi phỏng vấn THÀNH TIẾNG để cải thiện kỹ năng diễn đạt.',
}

export default function Page() {
  return <PracticeAloudPage />
}