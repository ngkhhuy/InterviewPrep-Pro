'use client'

import { useState, useEffect } from 'react'
import { signOut } from 'next-auth/react'
import {
  Palette,
  BookOpen,
  Bell,
  User,
  HardDrive,
  AlertTriangle,
  Lock,
  RefreshCw,
  Trash2,
  Moon,
  Sun,
} from 'lucide-react'
import Button from '@/components/ui/Button'
import Modal from '@/components/ui/Modal'
import { Input } from '@/components/ui/Input'
import { useTheme } from '@/components/layout/ThemeProvider'
import { useToast } from '@/components/ui/Toast'
import styles from './Settings.module.css'
import flashStyles from '@/components/flashcard/Flashcard.module.css'

interface UserSettings {
  name: string
  email: string
  dailyNewCardLimit: number
  darkMode: boolean
  keyboardShortcuts: boolean
  emailReminder: boolean
  reminderTime: string
}

export default function SettingsPage() {
  const { theme, toggleTheme } = useTheme()
  const { showToast } = useToast()

  const [loading, setLoading] = useState(true)
  const [settings, setSettings] = useState<UserSettings | null>(null)

  // Modals
  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false)
  const [isResetModalOpen, setIsResetModalOpen] = useState(false)
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false)

  // Password form
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirmPassword: '' })
  const [passwordError, setPasswordError] = useState('')

  // Delete account confirm email
  const [confirmEmail, setConfirmEmail] = useState('')
  const [deleteError, setDeleteError] = useState('')

  // Load settings
  useEffect(() => {
    async function loadSettings() {
      try {
        const res = await fetch('/api/settings')
        const data = await res.json()
        if (data.user) {
          setSettings(data.user)
        }
      } catch (error) {
        console.error('Error loading settings:', error)
        showToast('Lỗi khi tải cài đặt', 'error')
      } finally {
        setLoading(false)
      }
    }
    loadSettings()
  }, [showToast])

  const handleSaveSettings = async (updates: Partial<UserSettings>) => {
    if (!settings) return
    const newSettings = { ...settings, ...updates }
    setSettings(newSettings)

    try {
      const res = await fetch('/api/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
      })
      if (!res.ok) throw new Error('Save failed')
      showToast('Đã lưu thay đổi!', 'success')
    } catch {
      showToast('Lỗi khi lưu cài đặt', 'error')
    }
  }

  // Handle password change
  const handleChangePassword = async (e: React.FormEvent) => {
    e.preventDefault()
    setPasswordError('')

    if (passwordForm.newPassword.length < 8) {
      setPasswordError('Mật khẩu mới phải có ít nhất 8 ký tự')
      return
    }
    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError('Xác nhận mật khẩu mới không khớp')
      return
    }

    try {
      const res = await fetch('/api/settings/change-password', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          currentPassword: passwordForm.currentPassword,
          newPassword: passwordForm.newPassword,
        }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.error || 'Đổi mật khẩu thất bại')

      showToast('Đổi mật khẩu thành công!', 'success')
      setIsPasswordModalOpen(false)
      setPasswordForm({ currentPassword: '', newPassword: '', confirmPassword: '' })
    } catch (err) {
      setPasswordError((err as Error).message)
    }
  }

  // Handle reset progress
  const handleResetProgress = async () => {
    try {
      const res = await fetch('/api/settings/reset-progress', { method: 'POST' })
      if (!res.ok) throw new Error('Reset failed')

      showToast('Đã reset toàn bộ tiến độ học tập!', 'success')
      setIsResetModalOpen(false)
    } catch {
      showToast('Lỗi khi reset tiến độ', 'error')
    }
  }

  // Handle delete account
  const handleDeleteAccount = async () => {
    setDeleteError('')
    if (confirmEmail !== settings?.email) {
      setDeleteError('Email xác nhận không khớp')
      return
    }

    try {
      const res = await fetch('/api/settings/delete-account', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ confirmEmail }),
      })

      if (!res.ok) throw new Error('Delete account failed')

      showToast('Tài khoản đã được xóa vĩnh viễn', 'info')
      await signOut({ redirect: false })
      window.location.href = '/'
    } catch (err) {
      setDeleteError((err as Error).message)
    }
  }

  if (loading) {
    return (
      <div className={flashStyles.loadingContainer}>
        <div className={flashStyles.spinner} />
        <div className={flashStyles.loadingText}>Đang tải trang cài đặt...</div>
      </div>
    )
  }

  if (!settings) return null

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Cài đặt</h1>

      <div className={styles.card}>
        {/* Section 1: Giao diện */}
        <div className={styles.sectionHeader}>
          <Palette size={14} strokeWidth={1.5} />
          <span>Giao diện</span>
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel}>Chế độ giao diện</div>
            <div className={styles.settingDesc}>Chuyển đổi giữa chế độ sáng và tối</div>
          </div>
          <button className={`${styles.toggleBtn} ${theme === 'dark' ? styles.active : ''}`} onClick={toggleTheme}>
            {theme === 'dark' ? (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Sun size={14} /> Dark Mode</span>
            ) : (
              <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}><Moon size={14} /> Light Mode</span>
            )}
          </button>
        </div>

        {/* Section 2: Học tập */}
        <div className={styles.sectionHeader}>
          <BookOpen size={14} strokeWidth={1.5} />
          <span>Học tập</span>
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel}>Thẻ mới mỗi ngày</div>
            <div className={styles.settingDesc}>Giới hạn số câu hỏi mới hệ thống giới thiệu mỗi ngày</div>
          </div>
          <select
            className={styles.selectInput}
            value={settings.dailyNewCardLimit}
            onChange={(e) => handleSaveSettings({ dailyNewCardLimit: parseInt(e.target.value, 10) })}
          >
            <option value="5">5 thẻ</option>
            <option value="10">10 thẻ (mặc định)</option>
            <option value="20">20 thẻ</option>
            <option value="50">50 thẻ</option>
            <option value="0">Không giới hạn</option>
          </select>
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel}>Phím tắt học tập</div>
            <div className={styles.settingDesc}>Sử dụng phím Space, 1, 2, 3, H, Ctrl+Z trong chế độ Flashcard</div>
          </div>
          <button
            className={`${styles.toggleBtn} ${settings.keyboardShortcuts ? styles.active : ''}`}
            onClick={() => handleSaveSettings({ keyboardShortcuts: !settings.keyboardShortcuts })}
          >
            {settings.keyboardShortcuts ? '✓ Bật' : 'Tắt'}
          </button>
        </div>

        {/* Section 3: Thông báo */}
        <div className={styles.sectionHeader}>
          <Bell size={14} strokeWidth={1.5} />
          <span>Thông báo</span>
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel}>Nhắc nhở qua email</div>
            <div className={styles.settingDesc}>Gửi email nhắc nhở ôn tập hàng ngày</div>
          </div>
          <button
            className={`${styles.toggleBtn} ${settings.emailReminder ? styles.active : ''}`}
            onClick={() => handleSaveSettings({ emailReminder: !settings.emailReminder })}
          >
            {settings.emailReminder ? '✓ Bật' : 'Tắt'}
          </button>
        </div>

        {settings.emailReminder && (
          <div className={styles.settingRow}>
            <div>
              <div className={styles.settingLabel}>Giờ nhắc nhở</div>
            </div>
            <input
              type="time"
              className={styles.selectInput}
              value={settings.reminderTime}
              onChange={(e) => handleSaveSettings({ reminderTime: e.target.value })}
            />
          </div>
        )}

        {/* Section 4: Tài khoản */}
        <div className={styles.sectionHeader}>
          <User size={14} strokeWidth={1.5} />
          <span>Tài khoản</span>
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel}>Email</div>
            <div className={styles.settingDesc}>{settings.email}</div>
          </div>
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel}>Tên hiển thị</div>
          </div>
          <input
            type="text"
            className={styles.selectInput}
            value={settings.name}
            onChange={(e) => setSettings({ ...settings, name: e.target.value })}
            onBlur={(e) => handleSaveSettings({ name: e.target.value })}
          />
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel}>Mật khẩu</div>
          </div>
          <Button variant="secondary" size="sm" onClick={() => setIsPasswordModalOpen(true)}>
            <Lock size={14} strokeWidth={1.5} />
            <span>Đổi mật khẩu</span>
          </Button>
        </div>

        {/* Section 5: Dữ liệu */}
        <div className={styles.sectionHeader}>
          <HardDrive size={14} strokeWidth={1.5} />
          <span>Dữ liệu & Tiến độ</span>
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel}>Reset tiến độ ôn tập</div>
            <div className={styles.settingDesc}>Xóa tất cả kết quả ôn tập và quay về từ đầu</div>
          </div>
          <Button variant="danger" size="sm" onClick={() => setIsResetModalOpen(true)}>
            <RefreshCw size={14} strokeWidth={1.5} />
            <span>Reset tiến độ</span>
          </Button>
        </div>

        {/* Section 6: Nguy hiểm */}
        <div className={styles.sectionHeader} style={{ color: 'var(--color-again)' }}>
          <AlertTriangle size={14} strokeWidth={1.5} />
          <span>Khu vực nguy hiểm</span>
        </div>

        <div className={styles.settingRow}>
          <div>
            <div className={styles.settingLabel} style={{ color: 'var(--color-again)' }}>Xóa tài khoản vĩnh viễn</div>
            <div className={styles.settingDesc}>Xóa toàn bộ dữ liệu tài khoản và thông tin cá nhân</div>
          </div>
          <Button variant="danger" size="sm" onClick={() => setIsDeleteModalOpen(true)}>
            <Trash2 size={14} strokeWidth={1.5} />
            <span>Xóa tài khoản</span>
          </Button>
        </div>
      </div>

      {/* Modal Change Password */}
      <Modal isOpen={isPasswordModalOpen} onClose={() => setIsPasswordModalOpen(false)} title="Đổi mật khẩu">
        <form onSubmit={handleChangePassword} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <Input
            label="Mật khẩu hiện tại *"
            type="password"
            value={passwordForm.currentPassword}
            onChange={(e) => setPasswordForm((p) => ({ ...p, currentPassword: e.target.value }))}
            required
          />
          <Input
            label="Mật khẩu mới (ít nhất 8 ký tự) *"
            type="password"
            value={passwordForm.newPassword}
            onChange={(e) => setPasswordForm((p) => ({ ...p, newPassword: e.target.value }))}
            required
          />
          <Input
            label="Xác nhận mật khẩu mới *"
            type="password"
            value={passwordForm.confirmPassword}
            onChange={(e) => setPasswordForm((p) => ({ ...p, confirmPassword: e.target.value }))}
            required
          />

          {passwordError && (
            <div style={{ color: 'var(--color-again)', fontSize: 'var(--text-xs)', fontWeight: 600 }}>
              {passwordError}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
            <Button variant="secondary" onClick={() => setIsPasswordModalOpen(false)} type="button">Hủy</Button>
            <Button variant="primary" type="submit">Lưu mật khẩu</Button>
          </div>
        </form>
      </Modal>

      {/* Modal Confirm Reset Progress */}
      <Modal isOpen={isResetModalOpen} onClose={() => setIsResetModalOpen(false)} title="Xác nhận Reset tiến độ">
        <div style={{ padding: 'var(--space-2) 0' }}>
          <p style={{ fontSize: 'var(--text-sm)', marginBottom: 'var(--space-4)', lineHeight: 1.6 }}>
            Hành động này sẽ xóa <strong>toàn bộ tiến độ ôn tập, lịch sử SRS, chuỗi ngày streak và phiên phỏng vấn</strong> của bạn. Không thể hoàn tác.
          </p>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)' }}>
            <Button variant="secondary" onClick={() => setIsResetModalOpen(false)}>Hủy</Button>
            <Button variant="danger" onClick={handleResetProgress}>Đồng ý Reset</Button>
          </div>
        </div>
      </Modal>

      {/* Modal Confirm Delete Account */}
      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="Xóa tài khoản vĩnh viễn">
        <div style={{ padding: 'var(--space-2) 0' }}>
          <p style={{ fontSize: 'var(--text-sm)', color: 'var(--color-again)', fontWeight: 600, marginBottom: 'var(--space-4)' }}>
            Hành động này không thể hoàn tác. Toàn bộ thông tin cá nhân và dữ liệu ôn tập sẽ bị xóa vĩnh viễn.
          </p>
          <Input
            label={`Vui lòng gõ chính xác email "${settings.email}" để xác nhận:`}
            value={confirmEmail}
            onChange={(e) => setConfirmEmail(e.target.value)}
          />

          {deleteError && (
            <div style={{ color: 'var(--color-again)', fontSize: 'var(--text-xs)', fontWeight: 600, marginTop: 'var(--space-2)' }}>
              {deleteError}
            </div>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 'var(--space-2)', marginTop: 'var(--space-4)' }}>
            <Button variant="secondary" onClick={() => setIsDeleteModalOpen(false)}>Hủy</Button>
            <Button variant="danger" onClick={handleDeleteAccount} disabled={confirmEmail !== settings.email}>
              Xóa tài khoản ngay
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}
