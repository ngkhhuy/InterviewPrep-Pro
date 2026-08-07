import type { Metadata } from 'next'
import TopicReviewPage from '@/components/topic-review/TopicReviewPage'

export const metadata: Metadata = {
  title: 'Ôn theo chủ đề',
  description: 'Tập trung ôn tập câu hỏi phỏng vấn theo từng chủ đề cụ thể.',
}

export default function Page() {
  return <TopicReviewPage />
}