import type { Metadata } from 'next'
import MockInterviewPage from '@/components/mock-interview/MockInterviewPage'

export const metadata: Metadata = {
  title: 'Phỏng vấn mô phỏng',
  description: 'Luyện tập trả lời câu hỏi phỏng vấn với đồng hồ đếm ngược thời gian thực.',
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ topic?: string }>
}) {
  const params = await searchParams
  return <MockInterviewPage initialTopic={params.topic} />
}