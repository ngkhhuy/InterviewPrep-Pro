import type { Metadata } from 'next'
import LibraryPage from '@/components/library/LibraryPage'

export const metadata: Metadata = {
  title: 'Thư viện câu hỏi',
  description: 'Quản lý, tìm kiếm và tùy chỉnh bộ câu hỏi phỏng vấn cá nhân.',
}

export default function Page() {
  return <LibraryPage />
}