import type { Metadata } from 'next'
import SettingsPage from '@/components/settings/SettingsPage'

export const metadata: Metadata = {
  title: 'Cài đặt',
  description: 'Tùy chỉnh giao diện, mục tiêu học tập và cài đặt tài khoản.',
}

export default function Page() {
  return <SettingsPage />
}