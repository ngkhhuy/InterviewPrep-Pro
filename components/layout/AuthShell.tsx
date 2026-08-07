'use client'

import { useState } from 'react'
import Header from './Header'
import Sidebar from './Sidebar'
import styles from './AuthShell.module.css'

interface AuthShellProps {
  user: {
    name?: string | null
    email?: string | null
    image?: string | null
  }
  children: React.ReactNode
}

export default function AuthShell({ user, children }: AuthShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className={styles.layout}>
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className={styles.main}>
        <Header user={user} onToggleSidebar={() => setSidebarOpen(true)} />
        <main className={styles.content}>{children}</main>
      </div>
    </div>
  )
}