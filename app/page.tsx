import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import Link from 'next/link'
import { Target, ArrowRight } from 'lucide-react'
import AuroraGlow from '@/components/landing/AuroraGlow'
import AnimatedHeroText from '@/components/landing/AnimatedHeroText'
import TiltFlashcardPreview from '@/components/landing/TiltFlashcardPreview'
import WhyCards from '@/components/landing/WhyCards'
import FeatureCards from '@/components/landing/FeatureCards'
import CountUpNumber from '@/components/landing/CountUpNumber'
import MagneticButton from '@/components/landing/MagneticButton'
import styles from './page.module.css'

export default async function HomePage() {
  const session = await auth()

  if (session?.user) {
    redirect('/dashboard')
  }

  return (
    <main className={styles.main}>
      {/* Background Aurora Animated Light Blobs */}
      <AuroraGlow />

      {/* Header Navigation */}
      <header className={styles.header}>
        <Link href="/" className={styles.logo}>
          <Target className={styles.logoIcon} size={20} />
          <span>InterviewPrep Pro</span>
        </Link>
        <nav className={styles.nav}>
          <Link href="/login" className={styles.navLink}>
            Đăng nhập
          </Link>
          <Link href="/register" className={styles.navButton}>
            Bắt đầu
          </Link>
        </nav>
      </header>

      {/* Section 1: Hero */}
      <section className={styles.hero}>
        <AnimatedHeroText />
        <TiltFlashcardPreview />
      </section>

      {/* Section 2: Tại sao hiệu quả? (3 cards) */}
      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Tại sao InterviewPrep Pro hiệu quả?</h2>
        <WhyCards />
      </section>

      {/* Section 3: 4 Chế độ luyện tập */}
      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>4 Chế độ luyện tập toàn diện</h2>
        <FeatureCards />
      </section>

      {/* Section 4: Social proof / Count-up Numbers */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          <div>
            <div className={styles.statNumber}>
              <CountUpNumber value={60} suffix="+" />
            </div>
            <div className={styles.statText}>Câu hỏi phỏng vấn chuẩn Big Tech</div>
          </div>

          <div>
            <div className={styles.statNumber}>
              <CountUpNumber value={4} />
            </div>
            <div className={styles.statText}>Chế độ luyện tập chuyên sâu</div>
          </div>

          <div>
            <div className={styles.statNumber}>
              <CountUpNumber value={10} suffix="m" />
            </div>
            <div className={styles.statText}>Mỗi ngày để tự tin phỏng vấn</div>
          </div>
        </div>
      </section>

      {/* Section 5: CTA cuối */}
      <section className={styles.ctaSection}>
        <h2 className={styles.sectionHeading} style={{ marginBottom: 'var(--space-6)' }}>
          Sẵn sàng ace buổi phỏng vấn tiếp theo?
        </h2>
        <MagneticButton href="/register">
          <span>Bắt đầu luyện tập ngay</span>
          <ArrowRight size={18} />
        </MagneticButton>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        InterviewPrep Pro · Nền tảng luyện phỏng vấn Spaced Repetition · © 2026
      </footer>
    </main>
  )
}