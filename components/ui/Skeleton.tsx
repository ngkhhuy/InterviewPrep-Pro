'use client'

import { cn } from '@/lib/utils'
import styles from './Skeleton.module.css'

interface SkeletonProps {
  width?: string | number
  height?: string | number
  variant?: 'text' | 'circle' | 'card'
  className?: string
}

export default function Skeleton({
  width,
  height,
  variant = 'text',
  className,
}: SkeletonProps) {
  const style: React.CSSProperties = {
    width: width !== undefined ? width : undefined,
    height: height !== undefined ? height : undefined,
  }

  return (
    <div
      className={cn(styles.skeleton, styles[variant], className)}
      style={style}
    />
  )
}
