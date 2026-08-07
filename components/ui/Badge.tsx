'use client'

import { cn } from '@/lib/utils'
import styles from './Badge.module.css'

type BadgeVariant =
  | 'default'
  | 'behavioral'
  | 'technical'
  | 'situational'
  | 'brainteaser'
  | 'easy'
  | 'medium'
  | 'hard'

interface BadgeProps {
  variant?: BadgeVariant
  className?: string
  children: React.ReactNode
}

export default function Badge({ variant = 'default', className, children }: BadgeProps) {
  return <span className={cn(styles.badge, styles[variant], className)}>{children}</span>
}