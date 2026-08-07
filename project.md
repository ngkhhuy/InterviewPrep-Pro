# InterviewPrep Pro – Hệ thống học phỏng vấn thông minh (Text‑Based)

> **Phương châm:** Chủ động hồi tưởng – Lặp lại ngắt quãng – Mô phỏng áp lực thực tế.
> **Công nghệ:** Không sử dụng nhận diện giọng nói. Tất cả tương tác đều qua văn bản, nút bấm và tự đánh giá.

---

## Mục lục

1. [Tổng quan & Mục tiêu](#tổng-quan--mục-tiêu)
2. [Nguyên lý học tập cốt lõi](#nguyên-lý-học-tập-cốt-lõi)
3. [Kiến trúc hệ thống & Công nghệ](#kiến-trúc-hệ-thống--công-nghệ)
4. [Các chế độ học chính](#các-chế-độ-học-chính)
   - 4.1. Chế độ Flashcard thông minh (Spaced Repetition)
   - 4.2. Chế độ Phỏng vấn mô phỏng (Mock Interview)
   - 4.3. Chế độ Ôn tập nhanh theo chủ đề
   - 4.4. Chế độ Luyện nói (Practice Out Loud)
5. [Tính năng chi tiết](#tính-năng-chi-tiết)
   - 5.1. Tự đánh giá & Thuật toán SRS
   - 5.2. Gợi ý từ khóa (Cue)
   - 5.3. So sánh ý chính bằng Checklist
   - 5.4. Đồng hồ đếm ngược & Áp lực thời gian
   - 5.5. Thư viện câu hỏi đa dạng
   - 5.6. Theo dõi tiến độ & Streak
   - 5.7. Phím tắt (Keyboard Shortcuts)
   - 5.8. Hoàn tác đánh giá (Undo)
   - 5.9. Giới hạn thẻ mới mỗi ngày
6. [Cấu trúc dữ liệu](#cấu-trúc-dữ-liệu)
7. [Thuật toán Spaced Repetition (SRS)](#thuật-toán-spaced-repetition-srs)
8. [Luồng người dùng (User Flow)](#luồng-người-dùng-user-flow)
9. [Thiết kế giao diện sơ bộ (UI/UX)](#thiết-kế-giao-diện-sơ-bộ-uiux)
10. [Lộ trình phát triển (Roadmap)](#lộ-trình-phát-triển-roadmap)
11. [Tổng kết](#tổng-kết)

---

## Tổng quan & Mục tiêu

Xây dựng một nền tảng web giúp người dùng **ghi nhớ và luyện tập trả lời câu hỏi phỏng vấn** một cách hiệu quả nhất, chỉ thông qua tương tác văn bản và tự đánh giá. Mục tiêu:

- Tăng khả năng hồi tưởng kiến thức (Active Recall).
- Chống đường cong lãng quên bằng lặp lại ngắt quãng (Spaced Repetition).
- Mô phỏng áp lực phỏng vấn thật để giảm căng thẳng khi đi phỏng vấn.
- Cung cấp công cụ tự học chủ động, không phụ thuộc giảng viên hay AI phức tạp.

## Nguyên lý học tập cốt lõi

1. **Active Recall (Hồi tưởng chủ động):**  
   Người dùng nhìn câu hỏi, buộc phải tự suy nghĩ/viết câu trả lời trước khi xem đáp án. Não bộ phải "lục tìm" thông tin → tạo vết nhớ sâu.

2. **Spaced Repetition (Lặp lại ngắt quãng):**  
   Mỗi câu hỏi sẽ được lên lịch ôn lại dựa trên mức độ nhớ mà người dùng tự đánh giá (Quên / Khó / Dễ). Các câu khó xuất hiện thường xuyên hơn.

3. **Mô phỏng áp lực phỏng vấn:**  
   Tạo môi trường giả lập: đồng hồ đếm ngược, câu hỏi ngẫu nhiên, giao diện tối giản như đối thoại. Giúp mã hóa ký ức theo ngữ cảnh thực tế.

4. **Siêu nhận thức (Metacognition):**  
   Tự chấm điểm và so sánh với đáp án mẫu giúp người học nhận ra lỗ hổng và điều chỉnh cách học.

## Kiến trúc hệ thống & Công nghệ

### Stack chính

| Thành phần | Công nghệ | Ghi chú |
|-----------|-----------|---------|
| **Framework** | Next.js 14+ (App Router) | Full-stack: frontend + API routes trong 1 project |
| **ORM** | Prisma | Type-safe, dễ migrate schema |
| **Database** | PostgreSQL (Supabase hoặc Neon) | Free tier đủ dùng giai đoạn đầu |
| **Authentication** | NextAuth.js | Hỗ trợ email/password, Google, GitHub |
| **Hosting** | Vercel | Free tier, tích hợp sẵn với Next.js |
| **Biểu đồ** | Recharts hoặc Chart.js | Cho Dashboard thống kê |
| **Styling** | Vanilla CSS (CSS Modules) | Dark mode qua CSS custom properties |

### Lý do chọn Next.js full-stack

Thay vì tách riêng frontend (React) và backend (Express/FastAPI), dùng Next.js full-stack vì:

- **1 repo, 1 deploy** — tốc độ phát triển nhanh hơn đáng kể.
- **1 service hosting** (Vercel free) — thay vì 2 (Vercel + Railway).
- **NextAuth.js tích hợp sẵn** — không cần tự xử lý JWT + CORS.
- **Server Actions / API Routes** — xử lý logic backend ngay trong project.
- **Khi nào tách?** Chỉ khi có >1000 concurrent users, đa số dự án không bao giờ cần.

> **Lưu ý:** Hoàn toàn không tích hợp Web Speech API hay bất kỳ dịch vụ nhận diện giọng nói / AI nào.

## Các chế độ học chính

### 4.1. Chế độ Flashcard thông minh (Spaced Repetition)

- Màn hình hiển thị **mặt trước**: câu hỏi phỏng vấn.
- Người dùng **suy nghĩ / gõ câu trả lời** vào ô text (không bắt buộc, chỉ để hỗ trợ tư duy).
- Bấm **"Xem đáp án"** → hiển thị câu trả lời mẫu (mặt sau), kèm các ý chính được highlight.
- Sau khi xem, người dùng tự đánh giá mức độ nhớ bằng 3 nút:
  - 🔴 **Quên** (Again) – sẽ hỏi lại trong 1 phút / 10 phút.
  - 🟡 **Khó** (Hard) – hỏi lại sau 1 ngày.
  - 🟢 **Dễ** (Good) – hỏi lại sau 3 ngày (khoảng cách tăng dần).
- Thuật toán SRS sẽ tự động cập nhật lịch ôn cho từng câu hỏi.

### 4.2. Chế độ Phỏng vấn mô phỏng (Mock Interview)

- Một phiên gồm 5–10 câu hỏi ngẫu nhiên lấy từ ngân hàng (có thể lọc theo chủ đề).
- Mỗi câu hỏi hiện ra kèm **đồng hồ đếm ngược** (30 giây → 2 phút tùy loại câu).
- Trong thời gian đó, người dùng có thể:
  - Suy nghĩ và nói thầm (tự luyện).
  - Gõ ý chính vào khung trả lời.
- Hết giờ, đáp án mẫu hiện ra. Người dùng tự đánh giá:
  - ✅ **Đã nắm** (tương đương Dễ)
  - ❌ **Cần ôn lại** (tương đương Quên)
- Sau phiên, thống kê tỉ lệ đúng và các câu cần ôn được thêm vào bộ SRS.

### 4.3. Chế độ Ôn tập nhanh theo chủ đề

- Chọn một chủ đề (ví dụ: Behavioral, System Design, Data Structures).
- Hệ thống hiển thị danh sách câu hỏi thuộc chủ đề đó, người dùng có thể lướt qua như bộ flashcard thông thường hoặc nhảy vào Mock Interview riêng cho chủ đề.

### 4.4. Chế độ Luyện nói (Practice Out Loud)

Chế độ này khuyến khích người dùng **trả lời thành tiếng** thay vì chỉ nghĩ thầm, giúp luyện kỹ năng diễn đạt mà không cần công nghệ nhận diện giọng nói.

- Câu hỏi hiện ra kèm thông báo: *"Hãy trả lời THÀNH TIẾNG trong X giây"*.
- Đồng hồ đếm ngược chạy (thời gian dài hơn Flashcard thông thường: 1–3 phút).
- Trong khi nói, người dùng có thể ghi chú nhanh các ý chính mình đã nhắc đến (tùy chọn).
- Hết giờ → hiện đáp án mẫu + checklist ý chính.
- Người dùng tự đánh giá dựa trên cả **nội dung** lẫn **cách diễn đạt** của mình.
- Kết quả đánh giá được đưa vào thuật toán SRS giống các chế độ khác.

> **Tại sao cần chế độ này?** Trong phỏng vấn thật, bạn phải **nói**, không phải **gõ**. Việc luyện nói thành tiếng giúp:
> - Phát hiện những chỗ mình "biết nhưng không diễn đạt được".
> - Luyện nhịp nói, tránh nói dài dòng.
> - Tạo cảm giác gần giống phỏng vấn thật hơn.

## Tính năng chi tiết

### 5.1. Tự đánh giá & Thuật toán SRS

- Mỗi câu hỏi có một **trạng thái lịch sử ôn tập** gắn với người dùng.
- Dựa trên đánh giá, hệ thống tính **khoảng thời gian tiếp theo** (interval) và **độ khó** (ease factor) cho câu đó.
- Mục tiêu: hiển thị câu hỏi đúng lúc sắp quên, tối ưu hóa trí nhớ dài hạn.

### 5.2. Gợi ý từ khóa (Cue)

- Khi gặp câu khó, người dùng có thể bấm **"Bật gợi ý"**.
- Hệ thống hiển thị 2–3 từ khóa đầu tiên hoặc ý chính đầu tiên của đáp án (được định nghĩa trước trong dữ liệu câu hỏi).
- Điều này giúp kích hoạt trí nhớ mà không làm hỏng tính chủ động.

### 5.3. So sánh ý chính bằng Checklist

- Sau khi hiện đáp án mẫu, website phân tích các **ý chính** (bullet points) được đánh dấu sẵn.
- Người dùng tick vào những ý mình đã nghĩ ra / viết ra.
- Việc này tạo phản xạ cấu trúc câu trả lời và giúp tự đánh giá chính xác hơn.

### 5.4. Đồng hồ đếm ngược & Áp lực thời gian

- Trong Mock Interview, thanh thời gian trực quan chạy ngược.
- Khi còn 10 giây, thanh đổi màu đỏ, tạo cảm giác gấp gáp giống phỏng vấn thật.
- Hết giờ tự động chuyển sang màn hình đáp án (có thể cài đặt tùy chọn).

### 5.5. Thư viện câu hỏi đa dạng

Hỗ trợ nhiều định dạng câu hỏi:
- **Behavioral:** "Tell me about a time you failed."
- **Technical:** "Explain the difference between REST and GraphQL."
- **Situational:** "What would you do if you disagreed with your manager?"
- **Brainteasers / Mẹo:** "How many golf balls fit in a school bus?"
- Mỗi loại có thời gian mặc định và cách hiển thị phù hợp.

Người dùng có thể **tạo câu hỏi riêng** (custom deck) và chia sẻ cho cộng đồng (tùy chọn tương lai).

### 5.6. Theo dõi tiến độ & Streak

- Dashboard cá nhân:
  - Biểu đồ tỉ lệ câu "Dễ" theo thời gian.
  - Số câu đã học hôm nay / tổng số câu đến hạn.
  - Streak ngày học liên tiếp.
- Khi đạt mốc (7 ngày, 30 ngày…), hiển thị badge động viên.
- Nhắc nhở ôn tập hàng ngày qua email (tùy chọn).

### 5.7. Phím tắt (Keyboard Shortcuts)

Người dùng ôn nhiều (50+ thẻ/ngày) cần thao tác nhanh, không phải rê chuột liên tục.

| Phím | Hành động |
|------|-----------|
| `Space` | Lật thẻ / Xem đáp án |
| `1` | Đánh giá: Quên (Again) |
| `2` | Đánh giá: Khó (Hard) |
| `3` | Đánh giá: Dễ (Good) |
| `H` | Bật/tắt gợi ý từ khóa |
| `→` hoặc `Enter` | Chuyển câu tiếp theo |
| `Ctrl + Z` | Hoàn tác đánh giá cuối |

- Hiển thị cheat sheet phím tắt khi bấm `?`.
- Phím tắt có thể bật/tắt trong Settings.

### 5.8. Hoàn tác đánh giá (Undo)

- Sau khi bấm đánh giá (Quên/Khó/Dễ), hiện nút **"Hoàn tác"** ở góc dưới trong 5 giây.
- Bấm Undo (hoặc `Ctrl + Z`) sẽ quay lại thẻ vừa rồi để đánh giá lại.
- Chỉ undo được **1 lần** (thẻ gần nhất), tránh lạm dụng.
- Lý do: Bấm nhầm "Quên" khi muốn bấm "Dễ" sẽ khiến SRS lên lịch sai, gây khó chịu cho người dùng.

### 5.9. Giới hạn thẻ mới mỗi ngày

- **Thẻ mới** (chưa từng ôn): mặc định **10 thẻ/ngày**, người dùng có thể điều chỉnh (5 / 10 / 20 / 50 / Không giới hạn).
- **Thẻ ôn lại** (đã đến hạn theo SRS): **không giới hạn** — vì đây là câu cần ôn đúng lúc.
- Hiển thị rõ trên Dashboard: "Hôm nay: 3/10 thẻ mới | 12 thẻ ôn lại".
- Lý do: Nếu không có giới hạn, người dùng mới sẽ bị overwhelm khi có 200+ câu hỏi trong thư viện.

---

## Cấu trúc dữ liệu

### 6.1. Bảng `Questions` — Câu hỏi

```json
{
  "id": "uuid",
  "type": "behavioral | technical | situational | brainteaser",
  "topic": "leadership | algorithms | system_design | ...",
  "tags": ["amazon", "star_method", "data_structures"],
  "questionText": "Chuỗi câu hỏi hiển thị cho người dùng",
  "answerText": "Câu trả lời mẫu (hỗ trợ markdown đơn giản)",
  "keyPoints": ["ý chính 1", "ý chính 2", "ý chính 3"],
  "cueKeywords": ["từ khóa 1", "từ khóa 2"],
  "defaultTimeLimit": 60,
  "difficultyLevel": "easy | medium | hard",
  "createdBy": "admin | user_id",
  "createdAt": "timestamp",
  "updatedAt": "timestamp"
}
```

### 6.2. Bảng `Users` — Người dùng

```json
{
  "id": "uuid",
  "email": "user@example.com",
  "passwordHash": "hashed_string",
  "displayName": "Nguyễn Văn A",
  "avatarUrl": "url (tùy chọn)",
  "settings": {
    "dailyNewCardLimit": 10,
    "darkMode": true,
    "keyboardShortcutsEnabled": true,
    "emailReminder": false,
    "reminderTime": "08:00"
  },
  "createdAt": "timestamp",
  "lastLoginAt": "timestamp"
}
```

### 6.3. Bảng `UserCardProgress` — Tiến độ ôn tập (Xương sống của SRS)

Đây là bảng quan trọng nhất, lưu trạng thái SRS cho **mỗi cặp (người dùng, câu hỏi)**.

```json
{
  "id": "uuid",
  "userId": "uuid → Users.id",
  "questionId": "uuid → Questions.id",
  "easeFactor": 2.5,
  "interval": 1,
  "repetitions": 0,
  "nextReviewDate": "2026-08-10T00:00:00Z",
  "lastReviewDate": "2026-08-07T14:30:00Z",
  "lastRating": "again | hard | good",
  "totalReviews": 5,
  "againCount": 1,
  "hardCount": 1,
  "goodCount": 3,
  "status": "new | learning | review | relearning"
}
```

Ý nghĩa các trường:
- `easeFactor`: Hệ số dễ (mặc định 2.5, tối thiểu 1.3). Càng cao → SRS cho interval dài hơn.
- `interval`: Khoảng cách (ngày) đến lần ôn tiếp theo hiện tại.
- `repetitions`: Số lần ôn liên tiếp mà người dùng đánh giá ≥ Hard (reset về 0 khi Quên).
- `status`:
  - `new` — Chưa từng ôn.
  - `learning` — Đang trong giai đoạn học mới (interval < 1 ngày).
  - `review` — Đang ôn theo lịch SRS bình thường.
  - `relearning` — Đã quên, quay lại giai đoạn học lại.

### 6.4. Bảng `StudySessions` — Phiên học

```json
{
  "id": "uuid",
  "userId": "uuid → Users.id",
  "mode": "flashcard | mock_interview | topic_review | practice_out_loud",
  "topicFilter": "behavioral | null (nếu không lọc)",
  "startedAt": "timestamp",
  "endedAt": "timestamp",
  "totalCards": 10,
  "againCount": 2,
  "hardCount": 3,
  "goodCount": 5,
  "averageTimePerCard": 45
}
```

### 6.5. Bảng `SessionReviews` — Chi tiết từng câu trong phiên

```json
{
  "id": "uuid",
  "sessionId": "uuid → StudySessions.id",
  "questionId": "uuid → Questions.id",
  "rating": "again | hard | good",
  "timeSpent": 38,
  "usedCue": false,
  "checkedKeyPoints": [0, 2],
  "userNotes": "ghi chú tùy chọn của người dùng",
  "reviewedAt": "timestamp"
}
```

### 6.6. Bảng `DailyStats` — Thống kê hàng ngày (cho Dashboard & Streak)

```json
{
  "id": "uuid",
  "userId": "uuid → Users.id",
  "date": "2026-08-07",
  "newCardsStudied": 8,
  "reviewCardsStudied": 15,
  "againCount": 3,
  "hardCount": 5,
  "goodCount": 15,
  "totalStudyTimeSeconds": 1800,
  "streakDay": 12
}
```

### 6.7. Quan hệ giữa các bảng (ERD tóm tắt)

```
Users ─────────┐
  │             │
  │ 1:N         │ 1:N
  ▼             ▼
UserCardProgress   StudySessions
  │                    │
  │ N:1                │ 1:N
  ▼                    ▼
Questions         SessionReviews ──→ Questions
                                        
Users ──1:N──→ DailyStats
```

---

## Thuật toán Spaced Repetition (SRS)

Sử dụng thuật toán **SM-2 (SuperMemo 2)** đã được điều chỉnh cho phù hợp với hệ thống 3 nút đánh giá.

### 7.1. Ánh xạ nút đánh giá → quality score

| Nút | Ý nghĩa | Quality (q) |
|-----|----------|-------------|
| 🔴 Quên (Again) | Không nhớ gì / sai hoàn toàn | 1 |
| 🟡 Khó (Hard) | Nhớ nhưng rất khó khăn | 3 |
| 🟢 Dễ (Good) | Nhớ tốt, trả lời trôi chảy | 5 |

### 7.2. Công thức cập nhật

**Bước 1: Cập nhật Ease Factor (EF)**

```
EF_mới = EF_cũ + (0.1 - (5 - q) × (0.08 + (5 - q) × 0.02))
```

- Nếu `EF_mới < 1.3` → đặt `EF_mới = 1.3` (giá trị sàn, tránh interval quá ngắn mãi).
- Giá trị khởi tạo: `EF = 2.5`.

Ví dụ tính EF:
- Bấm Dễ (q=5): `EF = 2.5 + (0.1 - 0 × ...) = 2.6` → EF tăng.
- Bấm Khó (q=3): `EF = 2.5 + (0.1 - 2 × 0.14) = 2.5 - 0.18 = 2.32` → EF giảm.
- Bấm Quên (q=1): `EF = 2.5 + (0.1 - 4 × 0.24) = 2.5 - 0.86 = 1.64` → EF giảm mạnh.

**Bước 2: Cập nhật Interval và Repetitions**

```
NẾU q ≥ 3 (Khó hoặc Dễ):
  repetitions += 1
  
  NẾU repetitions == 1:
    interval = 1 ngày
  NẾU repetitions == 2:
    interval = 3 ngày
  NẾU repetitions ≥ 3:
    interval = interval_cũ × EF_mới
    (Với Khó: interval = interval_cũ × 1.2 — thay vì × EF, tăng chậm hơn)

NẾU q < 3 (Quên):
  repetitions = 0
  interval = 0 (hiện lại trong 1 phút, sau đó 10 phút)
  status = "relearning"
```

**Bước 3: Tính nextReviewDate**

```
nextReviewDate = now + interval (đơn vị: ngày)
```

### 7.3. Ví dụ minh họa

Câu hỏi "Explain REST vs GraphQL" — người dùng ôn 5 lần:

| Lần | Đánh giá | EF | Interval | Ngày ôn tiếp |
|-----|----------|-----|----------|-------------|
| 1 | 🔴 Quên | 1.64 | 1 phút → 10 phút | Hôm nay |
| 2 | 🟡 Khó | 1.46 → 1.46 | 1 ngày | Ngày mai |
| 3 | 🟢 Dễ | 1.56 | 3 ngày | +3 ngày |
| 4 | 🟢 Dễ | 1.66 | 3 × 1.66 ≈ 5 ngày | +5 ngày |
| 5 | 🟢 Dễ | 1.76 | 5 × 1.76 ≈ 9 ngày | +9 ngày |

→ Sau 5 lần ôn, khoảng cách tăng: 0 → 1 → 3 → 5 → 9 ngày. Câu hỏi dần ít xuất hiện khi người dùng nắm vững.

### 7.4. Trạng thái thẻ và chuyển đổi

```
[new] ──(lần ôn đầu tiên)──→ [learning]
  
[learning] ──(q ≥ 3 và interval ≥ 1 ngày)──→ [review]
[learning] ──(q < 3)──→ [learning] (giữ nguyên)

[review] ──(q ≥ 3)──→ [review] (interval tăng dần)
[review] ──(q < 3)──→ [relearning]

[relearning] ──(q ≥ 3)──→ [review] (interval reset thấp)
[relearning] ──(q < 3)──→ [relearning]
```

### 7.5. Thứ tự hiển thị thẻ trong phiên ôn

Khi người dùng bắt đầu ôn, hệ thống lấy thẻ theo thứ tự ưu tiên:

1. **Thẻ relearning** (đã quên, cần ôn gấp) — ưu tiên cao nhất.
2. **Thẻ review đến hạn** (nextReviewDate ≤ hôm nay) — sắp xếp theo ngày đến hạn (cũ nhất trước).
3. **Thẻ new** (chưa từng ôn) — giới hạn bởi `dailyNewCardLimit`.
4. Nếu không còn thẻ nào → hiển thị "Đã hoàn thành! Quay lại vào ngày mai 🎉".

---

## Luồng người dùng (User Flow)

### 8.1. Đăng ký & Đăng nhập

```
Trang chủ → Bấm "Đăng ký"
  → Nhập email + mật khẩu + tên hiển thị
  → Tạo tài khoản
  → Chuyển hướng đến Dashboard (lần đầu: hiện hướng dẫn nhanh)

Hoặc: Bấm "Đăng nhập" → Nhập email + mật khẩu → Dashboard
Hoặc: Đăng nhập bằng Google / GitHub (OAuth)
```

### 8.2. Dashboard (Trang chính sau đăng nhập)

```
Dashboard hiển thị:
├── Chào "Tên người dùng" + Streak hiện tại (🔥 12 ngày)
├── Thống kê hôm nay:
│   ├── "5/10 thẻ mới"
│   ├── "12 thẻ ôn lại đến hạn"
│   └── "Tổng: 17 thẻ cần ôn"
├── Biểu đồ tiến độ (7 ngày gần nhất)
├── 4 nút chế độ học:
│   ├── 📚 Flashcard
│   ├── 🎯 Mock Interview
│   ├── 📂 Ôn theo chủ đề
│   └── 🎤 Luyện nói
└── Thanh điều hướng: Dashboard | Thư viện | Cài đặt
```

### 8.3. Luồng Flashcard

```
Bấm "📚 Flashcard" từ Dashboard
  → Hiện thẻ đầu tiên (ưu tiên: relearning > review > new)
  → Mặt trước: Câu hỏi + nút [Gợi ý] + ô gõ trả lời (tùy chọn)
  → Bấm [Xem đáp án] hoặc Space
  → Mặt sau: Đáp án mẫu + Checklist ý chính
  → Tick các ý đã nghĩ ra
  → Bấm 🔴 Quên / 🟡 Khó / 🟢 Dễ (hoặc phím 1/2/3)
  → SRS cập nhật → Chuyển thẻ tiếp theo
  → Hết thẻ → Màn hình tổng kết phiên:
      "Đã ôn 17 thẻ | Quên: 3 | Khó: 5 | Dễ: 9"
```

### 8.4. Luồng Mock Interview

```
Bấm "🎯 Mock Interview" từ Dashboard
  → Chọn cài đặt phiên:
      - Số câu: 5 / 10 / 15
      - Lọc chủ đề: Tất cả / Behavioral / Technical / …
      - Thời gian mỗi câu: Mặc định (theo loại) / Tùy chỉnh
  → Bấm [Bắt đầu phiên]
  → Câu 1/10: Câu hỏi + Đồng hồ đếm ngược
      - Thanh thời gian: xanh → vàng (30%) → đỏ (10 giây cuối)
      - Người dùng gõ ý chính / suy nghĩ
      - Hết giờ HOẶC bấm [Xong]
  → Hiện đáp án + Checklist ý chính
  → Bấm ✅ Đã nắm / ❌ Cần ôn lại
  → Chuyển sang câu 2/10…
  → Hết phiên → Màn hình tổng kết:
      - Tỉ lệ đúng: 7/10 (70%)
      - Danh sách câu cần ôn lại (đã thêm vào SRS)
      - Thời gian trung bình mỗi câu
      - Nút [Luyện lại các câu sai] / [Về Dashboard]
```

### 8.5. Luồng Ôn tập theo chủ đề

```
Bấm "📂 Ôn theo chủ đề"
  → Hiển thị danh sách chủ đề (có đếm số câu mỗi chủ đề):
      - Behavioral (25 câu)
      - Technical (40 câu)
      - System Design (15 câu)
      - …
  → Chọn chủ đề
  → Chọn chế độ: [Flashcard] hoặc [Mock Interview]
  → Luồng tiếp theo giống 8.3 hoặc 8.4, nhưng chỉ lấy câu trong chủ đề đã chọn
```

### 8.6. Luồng Luyện nói

```
Bấm "🎤 Luyện nói"
  → Hiện câu hỏi + thông báo: "Hãy trả lời THÀNH TIẾNG"
  → Đồng hồ đếm ngược (1–3 phút)
  → Trong khi nói, ghi chú ý chính đã nhắc (tùy chọn)
  → Hết giờ / bấm [Xong]
  → Hiện đáp án + Checklist ý chính
  → Tự đánh giá: Quên / Khó / Dễ
  → Chuyển câu tiếp theo
```

### 8.7. Luồng quản lý Thư viện câu hỏi

```
Bấm "Thư viện" trên thanh điều hướng
  → Hiển thị tất cả câu hỏi, có thể:
      - Lọc theo chủ đề / loại / độ khó
      - Tìm kiếm theo từ khóa
      - Sắp xếp theo: mới nhất / khó nhất / ít ôn nhất
  → Bấm vào câu hỏi → Xem chi tiết / Sửa (nếu do mình tạo)
  → Bấm [Thêm câu hỏi mới]:
      - Nhập: loại, chủ đề, câu hỏi, đáp án, ý chính, từ khóa gợi ý, thời gian, độ khó
      - Lưu vào database
```

---

## Thiết kế giao diện sơ bộ (UI/UX)

### 9.1. Nguyên tắc thiết kế

- **Tối giản (Minimalist):** Mỗi màn hình chỉ có 1 hành động chính. Không có yếu tố gây phân tâm.
- **Dark mode mặc định:** Giảm mỏi mắt khi ôn bài buổi tối. Hỗ trợ cả light mode.
- **Mobile-first responsive:** Nhiều người ôn bài trên điện thoại (xe bus, trước phỏng vấn). Breakpoints: mobile (< 768px) → tablet → desktop.
- **Micro-animations:** Hiệu ứng lật thẻ, thanh timer chạy, nút đánh giá bounce khi hover.
- **Typography rõ ràng:** Font Inter hoặc Outfit (Google Fonts), cỡ chữ câu hỏi lớn (20–24px), dễ đọc.

### 9.2. Bảng màu

| Vai trò | Dark mode | Light mode |
|---------|-----------|------------|
| Background chính | `#0f0f14` | `#f8f9fa` |
| Card background | `#1a1a24` | `#ffffff` |
| Text chính | `#e4e4e7` | `#1a1a2e` |
| Accent (nút chính) | `#6366f1` (Indigo) | `#4f46e5` |
| Quên (Again) | `#ef4444` (Red) | `#dc2626` |
| Khó (Hard) | `#f59e0b` (Amber) | `#d97706` |
| Dễ (Good) | `#22c55e` (Green) | `#16a34a` |
| Timer warning | `#ef4444` | `#dc2626` |
| Streak fire | `#f97316` (Orange) | `#ea580c` |

### 9.3. Các màn hình chính

#### Màn hình 1: Landing Page (chưa đăng nhập)
- Hero section: Tagline + mô tả ngắn + nút CTA [Bắt đầu miễn phí].
- 3 điểm nổi bật: Active Recall / Spaced Repetition / Mock Interview.
- Footer đơn giản.

#### Màn hình 2: Dashboard
- Header: Logo + tên người dùng + avatar + nút Settings.
- Card streak (🔥 X ngày) — nổi bật, động viên.
- Card thống kê hôm nay (thẻ mới / ôn lại / đã hoàn thành).
- 4 card chế độ học (icon + tên + mô tả ngắn).
- Biểu đồ tiến độ 7 ngày (bar chart hoặc line chart).

#### Màn hình 3: Flashcard Study
- Layout: Card lớn giữa màn hình.
- Mặt trước: Câu hỏi (font lớn) + tag loại/chủ đề + nút [Gợi ý] + ô gõ trả lời.
- Mặt sau (sau khi lật): Đáp án + Checklist ý chính + 3 nút đánh giá (Quên / Khó / Dễ).
- Progress bar phía trên: "Thẻ 5/17".
- Nút Undo ở góc dưới (hiện 5 giây sau khi đánh giá).

#### Màn hình 4: Mock Interview
- Giao diện dạng "chat" đơn giản — câu hỏi hiện ra như tin nhắn.
- Thanh đồng hồ trực quan phía trên (chạy từ trái sang phải, đổi màu).
- Ô gõ trả lời phía dưới (giống chat input).
- Sau khi hết giờ: overlay hiện đáp án + nút đánh giá.

#### Màn hình 5: Tổng kết phiên
- Thống kê tổng: Số câu, tỉ lệ đúng, thời gian.
- Danh sách câu cần ôn lại (bấm vào để xem chi tiết).
- Nút [Về Dashboard] / [Luyện lại câu sai].

#### Màn hình 6: Thư viện câu hỏi
- Thanh tìm kiếm + bộ lọc (loại, chủ đề, độ khó).
- Danh sách câu hỏi dạng card nhỏ (hiện: câu hỏi, loại, độ khó, số lần ôn).
- FAB (Floating Action Button): [+ Thêm câu hỏi].

#### Màn hình 7: Settings
- Toggle dark mode / light mode.
- Giới hạn thẻ mới/ngày (slider hoặc dropdown).
- Bật/tắt keyboard shortcuts.
- Bật/tắt nhắc nhở email + chọn giờ nhắc.
- Đổi mật khẩu.
- Đăng xuất / Xóa tài khoản.

---

## Lộ trình phát triển (Roadmap)

### Phase 1: Core — Flashcard + SRS (Tuần 1–2)

**Mục tiêu:** Người dùng có thể đăng ký, đăng nhập, và ôn flashcard với thuật toán SRS hoạt động chính xác.

- [ ] Setup Next.js project + Prisma + PostgreSQL
- [ ] Database schema (Questions, Users, UserCardProgress)
- [ ] Authentication (NextAuth.js — email/password)
- [ ] Seed data: 50+ câu hỏi mẫu (behavioral, technical, situational, brainteaser)
- [ ] Flashcard UI: hiển thị câu hỏi → lật thẻ → đánh giá
- [ ] Thuật toán SM-2: tính interval, ease factor, nextReviewDate
- [ ] Thứ tự hiển thị thẻ: relearning > review > new
- [ ] Gợi ý từ khóa (Cue)
- [ ] Checklist ý chính
- [ ] Undo đánh giá
- [ ] Keyboard shortcuts cơ bản
- [ ] Dark mode / Light mode
- [ ] Responsive mobile layout

**Deliverable:** App chạy được trên Vercel, ôn flashcard với SRS.

### Phase 2: Mock Interview + Practice Out Loud (Tuần 3)

**Mục tiêu:** Thêm 2 chế độ học có timer, mô phỏng áp lực phỏng vấn.

- [ ] Mock Interview: setup phiên (số câu, chủ đề, thời gian)
- [ ] Đồng hồ đếm ngược (thanh trực quan, đổi màu khi còn 10s)
- [ ] UI dạng chat cho Mock Interview
- [ ] Màn hình tổng kết phiên (thống kê, câu cần ôn)
- [ ] Practice Out Loud mode
- [ ] Ôn tập theo chủ đề (filter + reuse Flashcard/Mock)
- [ ] Database: StudySessions + SessionReviews

**Deliverable:** 4 chế độ học hoạt động đầy đủ.

### Phase 3: Dashboard + Streak + Thư viện (Tuần 4)

**Mục tiêu:** Dashboard thống kê, gamification, và quản lý câu hỏi.

- [ ] Dashboard: streak, thống kê hôm nay, biểu đồ 7 ngày
- [ ] Database: DailyStats (tổng hợp từ SessionReviews)
- [ ] Streak tracking + badge khi đạt mốc (7, 30, 100 ngày)
- [ ] Giới hạn thẻ mới/ngày (settings)
- [ ] Thư viện câu hỏi: xem, tìm kiếm, lọc
- [ ] Thêm câu hỏi tùy chỉnh (custom cards)
- [ ] Settings page đầy đủ

**Deliverable:** App hoàn chỉnh với dashboard và quản lý thư viện.

### Phase 4: Polish + Deploy chính thức (Tuần 5)

**Mục tiêu:** Hoàn thiện UX, tối ưu, và sẵn sàng cho người dùng thật.

- [ ] Landing page (trang chủ cho khách chưa đăng nhập)
- [ ] Micro-animations: lật thẻ, timer, nút đánh giá
- [ ] Loading states + error handling toàn diện
- [ ] SEO: title, meta, semantic HTML
- [ ] Performance: lazy loading, optimistic updates
- [ ] Test thủ công toàn bộ user flow trên mobile + desktop
- [ ] Viết README.md
- [ ] Deploy production trên Vercel

**Deliverable:** App production-ready.

### Tương lai (sau v1)

Các tính năng có thể phát triển thêm sau khi có người dùng thật:

- Nhắc nhở email hàng ngày (tích hợp Resend / SendGrid).
- Export/Import bộ câu hỏi (JSON).
- Chia sẻ deck cho cộng đồng (public decks).
- Chế độ "Cramming" — ôn tất cả không theo SRS (trước phỏng vấn ngày mai).
- Đăng nhập Google / GitHub (OAuth).
- PWA (Progressive Web App) — cài app trên điện thoại.
- Đa ngôn ngữ (i18n) — hỗ trợ tiếng Việt và tiếng Anh.

---

## Tổng kết

InterviewPrep Pro là một nền tảng **đơn giản về công nghệ nhưng mạnh mẽ về phương pháp**. Bằng cách áp dụng đúng các nguyên lý Active Recall, Spaced Repetition và Metacognition vào luyện phỏng vấn, ứng dụng giúp người dùng:

1. **Nhớ lâu hơn** — Thuật toán SRS đảm bảo ôn đúng lúc sắp quên.
2. **Tự tin hơn** — Mock Interview với timer giảm stress khi phỏng vấn thật.
3. **Tự nhận thức tốt hơn** — Checklist + tự đánh giá giúp biết mình yếu ở đâu.
4. **Duy trì thói quen** — Streak + Dashboard tạo động lực ôn mỗi ngày.

> **Phạm vi v1:** Không AI, không speech, không phức tạp hóa. Tập trung vào trải nghiệm ôn tập text-based chất lượng cao, hoạt động mượt mà trên cả desktop và mobile.

**Tổng thời gian ước tính:** ~5 tuần cho 1 developer full-time.