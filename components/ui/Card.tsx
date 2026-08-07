'use client'

import { cn } from '@/lib/utils'
import styles from './Card.module.css'

interface CardProps {
  variant?: 'default' | 'elevated' | 'outlined'
  padding?: 'none' | 'sm' | 'md' | 'lg'
  hover?: boolean
  className?: string
  children: React.ReactNode
  onClick?: () => void
}

export default function Card({
  variant = 'default',
  padding = 'md',
  hover = false,
  className,
  children,
  onClick,
}: CardProps) {
  return (
    <div
      className={cn(
        styles.card,
        styles[variant],
        styles[`padding-${padding}`],
        hover && styles.hover,
        className
      )}
      onClick={onClick}
    >
      {children}
    </div>
  )
}