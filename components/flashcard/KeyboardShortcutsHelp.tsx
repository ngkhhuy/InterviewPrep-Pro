'use client'

import { Keyboard } from 'lucide-react'
import styles from './Flashcard.module.css'

interface KeyboardShortcutsHelpProps {
  visible: boolean
  onClose: () => void
}

const shortcuts = [
  { key: 'Space', action: 'Xem đáp án' },
  { key: '1', action: 'Đánh giá: Quên' },
  { key: '2', action: 'Đánh giá: Khó' },
  { key: '3', action: 'Đánh giá: Dễ' },
  { key: 'H', action: 'Hiện/ẩn gợi ý' },
  { key: 'Ctrl+Z', action: 'Hoàn tác đánh giá' },
  { key: '?', action: 'Hiện/ẩn phím tắt' },
]

export default function KeyboardShortcutsHelp({ visible, onClose }: KeyboardShortcutsHelpProps) {
  if (!visible) return null

  return (
    <div className={styles.shortcutsOverlay} onClick={onClose}>
      <div className={styles.shortcutsModal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.shortcutsTitle}>
          <Keyboard size={20} strokeWidth={1.5} color="var(--accent)" />
          <span>Phím tắt học tập</span>
        </div>
        {shortcuts.map((s) => (
          <div key={s.key} className={styles.shortcutRow}>
            <span className={styles.shortcutKey}>
              {s.key.includes('+') ? (
                s.key.split('+').map((k, i) => (
                  <span key={i}>
                    <kbd>{k}</kbd>
                    {i < s.key.split('+').length - 1 && ' + '}
                  </span>
                ))
              ) : (
                <kbd>{s.key}</kbd>
              )}
            </span>
            <span className={styles.shortcutAction}>{s.action}</span>
          </div>
        ))}
        <div className={styles.shortcutsClose}>
          Bấm <kbd>?</kbd> hoặc <kbd>Esc</kbd> để đóng
        </div>
      </div>
    </div>
  )
}
