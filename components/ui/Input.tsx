'use client'

import { cn } from '@/lib/utils'
import styles from './Input.module.css'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  fullWidth?: boolean
}

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  fullWidth?: boolean
  autoResize?: boolean
}

export function Input({ label, error, fullWidth = true, className, id, ...props }: InputProps) {
  const inputId = id || props.name
  return (
    <div className={cn(styles.field, fullWidth && styles.fullWidth)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(styles.input, error && styles.inputError, className)}
        {...props}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}

export function Textarea({
  label,
  error,
  fullWidth = true,
  autoResize = false,
  className,
  id,
  ...props
}: TextareaProps) {
  const textareaId = id || props.name

  const handleAutoResize = (e: React.FormEvent<HTMLTextAreaElement>) => {
    const target = e.target as HTMLTextAreaElement
    target.style.height = 'auto'
    target.style.height = `${target.scrollHeight}px`
  }

  return (
    <div className={cn(styles.field, fullWidth && styles.fullWidth)}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={cn(styles.input, styles.textarea, error && styles.inputError, className)}
        onInput={autoResize ? handleAutoResize : undefined}
        {...props}
      />
      {error && <span className={styles.error}>{error}</span>}
    </div>
  )
}