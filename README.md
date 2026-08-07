# InterviewPrep Pro 🎯

Nền tảng luyện phỏng vấn thông minh sử dụng thuật toán **Spaced Repetition (SM-2)**.

## 🚀 Tính năng nổi bật

- 📚 **Flashcard thông minh**: Ôn tập câu hỏi phỏng vấn với thuật toán SM-2, hỗ trợ Markdown, checklist ý chính và phím tắt tiện lợi.
- 🎯 **Mock Interview**: Phỏng vấn giả lập với đồng hồ đếm ngược thời gian thực, đánh giá phản xạ.
- 🎤 **Practice Out Loud**: Luyện tập trả lời THÀNH TIẾNG rèn kỹ năng diễn đạt.
- 📂 **Ôn tập theo chủ đề**: Luyện tập tập trung theo Behavioral, Technical, Situational, Brainteaser.
- 📊 **Dashboard & Streak**: Theo dõi chuỗi ngày ôn tập liên tiếp, biểu đồ tiến độ 7 ngày và kỷ lục cá nhân.
- 📖 **Thư viện câu hỏi (CRUD)**: Tìm kiếm full-text, bộ lọc đa dạng, tùy chỉnh và thêm câu hỏi mới.
- ⚙️ **Cài đặt & Giao diện**: Hỗ trợ Dark/Light mode, tùy chỉnh số thẻ mỗi ngày, quản lý tài khoản.

## 🛠️ Tech Stack

- **Framework**: Next.js 14+ (App Router), React 19
- **Language**: TypeScript
- **Database**: PostgreSQL + Prisma 7 (PrismaPg adapter)
- **Authentication**: NextAuth.js v5 (Credentials + JWT)
- **Styling**: Vanilla CSS (CSS Modules) — CSS Custom Properties
- **Charts**: Recharts
- **Test**: Vitest

## 📦 Hướng dẫn cài đặt & Chạy ứng dụng

### Yêu cầu tiên quyết
- Node.js 18+
- Cơ sở dữ liệu PostgreSQL

### Các bước thực hiện

1. **Clone repository:**
   ```bash
   git clone <repo-url>
   cd itv
   ```

2. **Cài đặt dependencies:**
   ```bash
   npm install
   ```

3. **Cấu hình môi trường (`.env`):**
   Tạo file `.env` từ `.env.example` và điền:
   ```env
   DATABASE_URL="postgresql://user:password@localhost:5432/interviewprep"
   NEXTAUTH_SECRET="your-super-secret-key"
   NEXTAUTH_URL="http://localhost:3000"
   ```

4. **Khởi tạo cơ sở dữ liệu:**
   ```bash
   npx prisma db push
   npx prisma db seed
   ```

5. **Chạy dev server:**
   ```bash
   npm run dev
   ```
   Truy cập [http://localhost:3000](http://localhost:3000)

6. **Chạy unit tests:**
   ```bash
   npm run test
   ```

7. **Build ứng dụng:**
   ```bash
   npm run build
   ```

---

Build with ❤️ by NgKhHuy
