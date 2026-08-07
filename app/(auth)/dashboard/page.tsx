import type { Metadata } from 'next'
import DashboardPage from '@/components/dashboard/DashboardPage'

export const metadata: Metadata = {
  title: 'Dashboard',
  description: 'Theo dõi tiến độ học tập và chuỗi ngày ôn tập phỏng vấn.',
}

export default function Page() {
  return <DashboardPage />
}