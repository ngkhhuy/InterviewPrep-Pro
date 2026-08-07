import { redirect } from 'next/navigation'
import { auth } from '@/lib/auth'
import Link from 'next/link'
import {
  Target,
  BrainCircuit,
  RotateCcw,
  Timer,
  Layers,
  Mic,
  FolderKanban,
  ArrowRight,
} from 'lucide-react'
import styles from './page.module.css'

export default async function HomePage() {
  const session = await auth()

  if (session?.user) {
    redirect('/dashboard')
  }

  return (
    <main className={styles.main}>
      {/* Header Navigation */}
      <header className={styles.header}>
        <div className={styles.logo}>
          <Target className={styles.logoIcon} size={20} />
          <span>InterviewPrep Pro</span>
        </div>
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
        <h1 className={styles.title}>
          Luyện phỏng vấn thông minh
          <br />
          với <span className={styles.accentWord}>Spaced Repetition</span>
        </h1>
        <p className={styles.subtitle}>
          Ghi nhớ câu trả lời. Tự tin bước vào phòng phỏng vấn.
          <br />
          Không cần AI đắt đỏ. Không cần người ôn cùng.
        </p>

        <div>
          <Link href="/register" className={styles.ctaButton}>
            <span>Bắt đầu miễn phí</span>
            <ArrowRight size={18} />
          </Link>
          <div className={styles.ctaSubtext}>Không cần thẻ tín dụng · Đăng ký trong 30 giây</div>
        </div>

        {/* Hero Interactive/Card Mockup Preview */}
        <div className={styles.previewContainer}>
          <div className={styles.previewBadge}>Behavioral · Leadership</div>
          <div className={styles.previewQuestion}>
            &ldquo;Tell me about a time you had to lead a team through a difficult situation.&rdquo;
          </div>
          <div className={styles.previewAnswer}>
            <strong>📖 STAR Framework:</strong>
            <br />
            <strong>Situation:</strong> Team faced tight deadline after requirement changes...
            <br />
            <strong>Action:</strong> Re-prioritized backlog, organized daily standups, unblocked devs...
          </div>
        </div>
      </section>

      {/* Section 2: Tại sao hiệu quả? (3 cards) */}
      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>Tại sao InterviewPrep Pro hiệu quả?</h2>
        <div className={styles.whyGrid}>
          <div className={styles.glassCard}>
            <BrainCircuit className={styles.cardIcon} size={32} strokeWidth={1.5} />
            <h3 className={styles.cardTitle}>Active Recall</h3>
            <p className={styles.cardDesc}>
              Buộc não bộ chủ động &ldquo;lục tìm&rdquo; câu trả lời trước khi xem đáp án mẫu. Phương pháp ghi nhớ khoa học được chứng minh hiệu quả nhất.
            </p>
          </div>

          <div className={styles.glassCard}>
            <RotateCcw className={styles.cardIcon} size={32} strokeWidth={1.5} />
            <h3 className={styles.cardTitle}>Spaced Repetition</h3>
            <p className={styles.cardDesc}>
              Thuật toán SM-2 tự động tính toán thời điểm bạn sắp quên để nhắc ôn lại. Tiết kiệm 70% thời gian ôn tập mà vẫn nhớ lâu hơn.
            </p>
          </div>

          <div className={styles.glassCard}>
            <Timer className={styles.cardIcon} size={32} strokeWidth={1.5} />
            <h3 className={styles.cardTitle}>Mô phỏng áp lực</h3>
            <p className={styles.cardDesc}>
              Đồng hồ đếm ngược giúp rèn luyện khả năng tư duy nhanh và trả lời trôi chảy ngay cả khi chịu áp lực thời gian trong phỏng vấn thật.
            </p>
          </div>
        </div>
      </section>

      {/* Section 3: 4 Chế độ luyện tập */}
      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>4 Chế độ luyện tập toàn diện</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Layers size={40} strokeWidth={1.5} />
            </div>
            <div className={styles.featureContent}>
              <h3 className={styles.featureTitle}>Flashcard thông minh</h3>
              <p className={styles.featureDesc}>
                Ôn câu hỏi với thuật toán ghi nhớ tối ưu. Tự đánh giá mức độ thuộc (Quên → Khó → Dễ) để hệ thống tự xếp lịch ôn tập.
              </p>
            </div>
          </div>

          <div className={`${styles.featureCard} ${styles.reverse}`}>
            <div className={styles.featureIcon}>
              <Target size={40} strokeWidth={1.5} />
            </div>
            <div className={styles.featureContent}>
              <h3 className={styles.featureTitle}>Mock Interview</h3>
              <p className={styles.featureDesc}>
                Phỏng vấn mô phỏng với đồng hồ đếm ngược. Trả lời chuỗi 5–15 câu hỏi ngẫu nhiên để rèn luyện tâm lý và phản xạ nhanh.
              </p>
            </div>
          </div>

          <div className={styles.featureCard}>
            <div className={styles.featureIcon}>
              <Mic size={40} strokeWidth={1.5} />
            </div>
            <div className={styles.featureContent}>
              <h3 className={styles.featureTitle}>Luyện nói (Practice Out Loud)</h3>
              <p className={styles.featureDesc}>
                Tập luyện trả lời THÀNH TIẾNG. Rèn luyện khẩu hình, âm điệu và phong thái tự tin khi giải thích các vấn đề phức tạp.
              </p>
            </div>
          </div>

          <div className={`${styles.featureCard} ${styles.reverse}`}>
            <div className={styles.featureIcon}>
              <FolderKanban size={40} strokeWidth={1.5} />
            </div>
            <div className={styles.featureContent}>
              <h3 className={styles.featureTitle}>Ôn tập theo chủ đề</h3>
              <p className={styles.featureDesc}>
                Tập trung học chuyên sâu theo từng loại câu hỏi: Behavioral, Technical, Situational, hoặc Brainteaser tùy theo mục tiêu của bạn.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Social proof / Numbers */}
      <section className={styles.statsSection}>
        <div className={styles.statsGrid}>
          <div>
            <div className={styles.statNumber}>60+</div>
            <div className={styles.statText}>Câu hỏi phỏng vấn chuẩn Big Tech</div>
          </div>

          <div>
            <div className={styles.statNumber}>4</div>
            <div className={styles.statText}>Chế độ luyện tập chuyên sâu</div>
          </div>

          <div>
            <div className={styles.statNumber}>10m</div>
            <div className={styles.statText}>Mỗi ngày để tự tin phỏng vấn</div>
          </div>
        </div>
      </section>

      {/* Section 5: CTA cuối */}
      <section className={styles.ctaSection}>
        <h2 className={styles.sectionHeading} style={{ marginBottom: 'var(--space-6)' }}>
          Sẵn sàng ace buổi phỏng vấn tiếp theo?
        </h2>
        <Link href="/register" className={styles.ctaButton}>
          <span>Bắt đầu luyện tập ngay</span>
          <ArrowRight size={18} />
        </Link>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        InterviewPrep Pro · Nền tảng luyện phỏng vấn Spaced Repetition · © 2026
      </footer>
    </main>
  )
}