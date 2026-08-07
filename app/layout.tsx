import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/layout/ThemeProvider'
import { ToastProvider } from '@/components/ui/Toast'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
})

export const metadata: Metadata = {
  title: {
    default: 'InterviewPrep Pro — Luyện phỏng vấn thông minh',
    template: '%s | InterviewPrep Pro',
  },
  description:
    'Luyện tập trả lời câu hỏi phỏng vấn hiệu quả với Spaced Repetition. Flashcard thông minh, Mock Interview với đồng hồ đếm ngược, và theo dõi tiến độ.',
  keywords: ['interview prep', 'phỏng vấn', 'spaced repetition', 'flashcard', 'mock interview'],
  openGraph: {
    title: 'InterviewPrep Pro — Luyện phỏng vấn thông minh',
    description: 'Ghi nhớ câu trả lời. Tự tin khi phỏng vấn.',
    type: 'website',
  },
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="vi" className={inter.variable} suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <ThemeProvider>
          <ToastProvider>{children}</ToastProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}