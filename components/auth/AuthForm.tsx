'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { signIn } from 'next-auth/react'
import Button from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import styles from './AuthForm.module.css'

interface AuthFormProps {
  mode: 'login' | 'register'
}

export default function AuthForm({ mode }: AuthFormProps) {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
  })

  const isLogin = mode === 'login'

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }))
    setError('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    // Client-side validation
    if (!isLogin) {
      if (formData.password.length < 8) {
        setError('Mật khẩu phải có ít nhất 8 ký tự')
        setLoading(false)
        return
      }
      if (formData.password !== formData.confirmPassword) {
        setError('Xác nhận mật khẩu không khớp')
        setLoading(false)
        return
      }
    }

    try {
      if (isLogin) {
        const result = await signIn('credentials', {
          email: formData.email,
          password: formData.password,
          redirect: false,
        })

        if (result?.error) {
          setError('Email hoặc mật khẩu không đúng')
          setLoading(false)
          return
        }

        router.push('/dashboard')
        router.refresh()
      } else {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            name: formData.name,
            email: formData.email,
            password: formData.password,
          }),
        })

        const data = await res.json()

        if (!res.ok) {
          setError(data.error || 'Đã xảy ra lỗi khi đăng ký')
          setLoading(false)
          return
        }

        // Auto login after register
        const result = await signIn('credentials', {
          email: formData.email,
          password: formData.password,
          redirect: false,
        })

        if (result?.error) {
          router.push('/login')
          return
        }

        router.push('/dashboard')
        router.refresh()
      }
    } catch {
      setError('Đã xảy ra lỗi. Vui lòng thử lại.')
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      {!isLogin && (
        <Input
          label="Tên hiển thị"
          name="name"
          type="text"
          placeholder="Nguyễn Văn A"
          value={formData.name}
          onChange={handleChange}
          required
        />
      )}

      <Input
        label="Email"
        name="email"
        type="email"
        placeholder="user@example.com"
        value={formData.email}
        onChange={handleChange}
        required
      />

      <Input
        label="Mật khẩu"
        name="password"
        type="password"
        placeholder={isLogin ? 'Nhập mật khẩu' : 'Ít nhất 8 ký tự'}
        value={formData.password}
        onChange={handleChange}
        required
      />

      {!isLogin && (
        <Input
          label="Xác nhận mật khẩu"
          name="confirmPassword"
          type="password"
          placeholder="Nhập lại mật khẩu"
          value={formData.confirmPassword}
          onChange={handleChange}
          required
        />
      )}

      {error && <div className={styles.error}>{error}</div>}

      <Button type="submit" fullWidth size="lg" loading={loading}>
        {isLogin ? 'Đăng nhập' : 'Đăng ký'}
      </Button>
    </form>
  )
}