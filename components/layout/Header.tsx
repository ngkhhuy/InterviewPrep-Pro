'use client'

import Link from 'next/link'
import Image from 'next/image'
import { signOut } from 'next-auth/react'
import { Menu, LogOut } from 'lucide-react'
import ThemeToggle from './ThemeToggle'
import styles from './Header.module.css'

interface HeaderProps {
  user: {
    name?: string | null
    email?: string | null
    image?: string | null
  }
  onToggleSidebar?: () => void
}

export default function Header({ user, onToggleSidebar }: HeaderProps) {
  const initial = user?.name?.[0]?.toUpperCase() || user?.email?.[0]?.toUpperCase() || 'U'

  return (
    <header className={styles.header}>
      <div className={styles.left}>
        {onToggleSidebar && (
          <button className={styles.hamburger} onClick={onToggleSidebar} aria-label="Mở menu">
            <Menu size={20} strokeWidth={1.5} />
          </button>
        )}
        <Link href="/dashboard" className={styles.logo}>
          <Image
            src="/lgo.jpg"
            alt="SynapQ Logo"
            width={24}
            height={24}
            className={styles.logoImg}
            priority
          />
          <span>SynapQ</span>
        </Link>
      </div>
      <div className={styles.right}>
        <ThemeToggle />
        <div className={styles.userMenu}>
          {user?.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={user.image} alt={user.name ?? 'Avatar'} className={styles.avatar} />
          ) : (
            <div className={styles.avatar}>{initial}</div>
          )}
          <button
            className={styles.logout}
            onClick={async () => {
              await signOut({ redirect: false })
              window.location.href = '/'
            }}
            title="Đăng xuất"
          >
            <LogOut size={16} strokeWidth={1.5} />
            <span className={styles.logoutText}>Đăng xuất</span>
          </button>
        </div>
      </div>
    </header>
  )
}