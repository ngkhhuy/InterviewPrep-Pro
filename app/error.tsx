'use client'

import { useEffect } from 'react'
import Button from '@/components/ui/Button'

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  useEffect(() => {
    console.error('Unhandled app error:', error)
  }, [error])

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: 'var(--space-8)',
        background: 'var(--bg-primary)',
        color: 'var(--text-primary)',
      }}
    >
      <div style={{ fontSize: '80px', marginBottom: 'var(--space-4)' }}>⚠️</div>
      <h1 style={{ fontSize: 'var(--text-3xl)', fontWeight: 800, marginBottom: 'var(--space-2)' }}>
        Đã xảy ra lỗi không mong muốn
      </h1>
      <p style={{ fontSize: 'var(--text-sm)', color: 'var(--text-secondary)', marginBottom: 'var(--space-6)', maxWidth: '450px' }}>
        Chúng tôi xin lỗi vì sự bất tiện này. Bạn có thể bấm nút bên dưới để thử lại.
      </p>
      <div style={{ display: 'flex', gap: 'var(--space-3)' }}>
        <Button variant="primary" size="lg" onClick={() => reset()}>
          🔄 Thử lại
        </Button>
      </div>
    </div>
  )
}
