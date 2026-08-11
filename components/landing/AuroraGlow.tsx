'use client'

import { usePrefersReducedMotion } from './usePrefersReducedMotion'
import styles from '@/app/page.module.css'

export default function AuroraGlow() {
  const reducedMotion = usePrefersReducedMotion()

  return (
    <div className={styles.auroraContainer} aria-hidden="true">
      <div className={`${styles.auroraBlob} ${styles.blob1} ${reducedMotion ? styles.noAnimation : ''}`} />
      <div className={`${styles.auroraBlob} ${styles.blob2} ${reducedMotion ? styles.noAnimation : ''}`} />
    </div>
  )
}
