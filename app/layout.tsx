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
    default: 'SynapQ — Luyện phỏng vấn thông minh với Spaced Repetition',
    template: '%s | SynapQ',
  },
  description:
    'Luyện tập trả lời câu hỏi phỏng vấn hiệu quả với Spaced Repetition. Flashcard thông minh, Mock Interview với đồng hồ đếm ngược, và theo dõi tiến độ.',
  keywords: ['synapq', 'interview prep', 'phỏng vấn', 'spaced repetition', 'flashcard', 'mock interview', 'srs'],
  icons: {
    icon: '/lgo.jpg',
    shortcut: '/lgo.jpg',
    apple: '/lgo.jpg',
  },
  openGraph: {
    title: 'SynapQ — Luyện phỏng vấn thông minh',
    description: 'Ghi nhớ câu trả lời. Tự tin khi phỏng vấn.',
    type: 'website',
    images: ['/lgo.jpg'],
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