'use client'

import { createContext, useCallback, useContext, useState } from 'react'
import { cn } from '@/lib/utils'
import styles from './Toast.module.css'

type ToastVariant = 'success' | 'error' | 'info'

interface ToastItem {
  id: number
  message: string
  variant: ToastVariant
  duration: number
  action?: {
    label: string
    onClick: () => void
  }
}

interface ToastContextType {
  showToast: (
    message: string,
    variant?: ToastVariant,
    options?: { duration?: number; action?: { label: string; onClick: () => void } }
  ) => void
}

const ToastContext = createContext<ToastContextType | undefined>(undefined)

let toastId = 0

export function ToastProvider({ children }: { children: React.ReactNode }) {
  const [toasts, setToasts] = useState<ToastItem[]>([])

  const removeToast = useCallback((id: number) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }, [])

  const showToast = useCallback(
    (
      message: string,
      variant: ToastVariant = 'info',
      options?: { duration?: number; action?: { label: string; onClick: () => void } }
    ) => {
      const id = ++toastId
      const duration = options?.duration ?? 5000

      setToasts((prev) => [...prev, { id, message, variant, duration, action: options?.action }])

      setTimeout(() => removeToast(id), duration)
    },
    [removeToast]
  )

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className={styles.container}>
        {toasts.map((toast) => (
          <div
            key={toast.id}
            className={cn(styles.toast, styles[toast.variant])}
            role="status"
          >
            <span className={styles.message}>{toast.message}</span>
            {toast.action && (
              <button
                className={styles.action}
                onClick={() => {
                  toast.action?.onClick()
                  removeToast(toast.id)
                }}
              >
                {toast.action.label}
              </button>
            )}
            <button
              className={styles.close}
              onClick={() => removeToast(toast.id)}
              aria-label="Đóng thông báo"
            >
              ✕
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export function useToast() {
  const context = useContext(ToastContext)
  if (context === undefined) {
    throw new Error('useToast must be used within a ToastProvider')
  }
  return context
}