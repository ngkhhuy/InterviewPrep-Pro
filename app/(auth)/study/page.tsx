import type { Metadata } from 'next'
import FlashcardStudyPage from '@/components/flashcard/FlashcardStudyPage'

export const metadata: Metadata = {
  title: 'Ôn tập Flashcard',
  description: 'Ôn tập câu hỏi phỏng vấn bằng flashcard thông minh với thuật toán Spaced Repetition.',
}

export default async function StudyPage({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>
}) {
  const params = await searchParams
  return <FlashcardStudyPage topic={params.topic} />
}