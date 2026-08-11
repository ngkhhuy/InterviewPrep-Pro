'use client'

import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Layers,
  Target,
  Mic,
  FolderKanban,
  BookOpen,
  Settings2,
} from 'lucide-react'
import { cn } from '@/lib/utils'
import styles from './Sidebar.module.css'

interface SidebarProps {
  isOpen: boolean
  onClose: () => void
}

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/study', icon: Layers, label: 'Flashcard' },
  { href: '/mock-interview', icon: Target, label: 'Mock Interview' },
  { href: '/practice-aloud', icon: Mic, label: 'Luyện nói' },
  { href: '/topic-review', icon: FolderKanban, label: 'Ôn theo chủ đề' },
  { href: '/library', icon: BookOpen, label: 'Thư viện' },
  { href: '/settings', icon: Settings2, label: 'Cài đặt' },
]

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  const pathname = usePathname()

  return (
    <>
      {/* Mobile overlay */}
      {isOpen && <div className={styles.overlay} onClick={onClose} />}

      <aside className={cn(styles.sidebar, isOpen && styles.open)}>
        <div className={styles.logo}>
          <Image
            src="/lgo.jpg"
            alt="SynapQ Logo"
            width={24}
            height={24}
            className={styles.logoImg}
            priority
          />
          <span>SynapQ</span>
        </div>
        <nav className={styles.nav}>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              pathname === item.href ||
              (item.href !== '/dashboard' && pathname.startsWith(item.href))
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(styles.link, isActive && styles.active)}
                onClick={onClose}
              >
                <span className={styles.icon}>
                  <Icon size={18} strokeWidth={1.5} />
                </span>
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </aside>
    </>
  )
}