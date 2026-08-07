import type { Metadata } from 'next'
import Link from 'next/link'
import { redirect } from 'next/navigation'
import { UserPlus } from 'lucide-react'
import { auth } from '@/lib/auth'
import AuthForm from '@/components/auth/AuthForm'
import styles from '../login/page.module.css'

export const metadata: Metadata = {
  title: 'Đăng ký',
  description: 'Tạo tài khoản InterviewPrep Pro để bắt đầu luyện phỏng vấn.',
}

export default async function RegisterPage() {
  const session = await auth()

  if (session?.user) {
    redirect('/dashboard')
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.header}>
          <div className={styles.iconContainer}>
            <UserPlus size={22} strokeWidth={1.5} className={styles.icon} />
          </div>
          <h1 className={styles.title}>Đăng ký</h1>
          <p className={styles.subtitle}>Bắt đầu hành trình chinh phục phỏng vấn!</p>
        </div>

        <AuthForm mode="register" />

        <p className={styles.footer}>
          Đã có tài khoản?{' '}
          <Link href="/login" className={styles.link}>
            Đăng nhập
          </Link>
        </p>
      </div>
    </div>
  )
}