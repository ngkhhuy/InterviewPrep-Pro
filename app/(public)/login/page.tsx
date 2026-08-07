import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { Lock } from 'lucide-react'
import { auth } from '@/lib/auth'
import AuthForm from '@/components/auth/AuthForm'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: 'Đăng nhập',
  description: 'Đăng nhập vào InterviewPrep Pro để tiếp tục ôn tập.',
}

export default async function LoginPage() {
  const session = await auth()

  if (session?.user) {
    redirect('/dashboard')
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.iconContainer}>
            <Lock size={22} strokeWidth={1.5} className={styles.icon} />
          </div>
          <h1 className={styles.title}>Đăng nhập</h1>
          <p className={styles.subtitle}>Chào mừng trở lại! Tiếp tục ôn tập nào.</p>
        </div>

        <AuthForm mode="login" />

        <p className={styles.footer}>
          Chưa có tài khoản?{' '}
          <Link href="/register" className={styles.link}>
            Đăng ký
          </Link>
        </p>
      </div>
    </div>
  )
}