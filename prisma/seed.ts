import 'dotenv/config'
import { PrismaClient, QuestionType, DifficultyLevel, ExperienceLevel } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

// Tạo Prisma client với adapter (Prisma 7)
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})
const prisma = new PrismaClient({ adapter })

// ============================================================================
// SEED DATA: TOÀN DIỆN & THỰC TẾ CHO MỌI CẤP BẬC (INTERN -> LEAD / ARCHITECT)
// Phù hợp chuẩn phỏng vấn thực tế tại các công ty công nghệ & tập đoàn (VNG, Momo, Shopee, Grab, FPT, Viettel, KMS, NAB...)
// Levels: intern | fresher | junior | mid | senior | lead
// Types: technical | behavioral | situational | brainteaser
// Roles: frontend | backend | fullstack | devops | general
// ============================================================================

export interface SeedQuestion {
  type: QuestionType
  topic: string
  tags: string[]
  questionText: string
  answerText: string
  keyPoints: string[]
  cueKeywords: string[]
  defaultTimeLimit: number
  difficultyLevel: DifficultyLevel
  experienceLevel: ExperienceLevel
  targetRole: string
}

const questions: SeedQuestion[] = [
  // ==========================================================================
  // LEVEL 1: INTERN (THỰC TẬP SINH - NỀN TẢNG CỐT LÕI)
  // ==========================================================================
  {
    type: 'technical',
    topic: 'javascript',
    tags: ['javascript', 'data_types', 'primitives', 'intern'],
    questionText: 'Trong JavaScript có những kiểu dữ liệu cơ bản nào? Phân biệt Primitive Types (nguyên thủy) và Reference Types (tham chiếu)?',
    answerText: `**1. Các kiểu dữ liệu nguyên thủy (Primitive Types - 7 kiểu):**
- \`string\`, \`number\`, \`bigint\`, \`boolean\`, \`undefined\`, \`symbol\`, \`null\`.
- **Đặc điểm:** Lưu trực tiếp giá trị vào vùng nhớ **Stack**. Bất biến (Immutable) — khi gán biến này cho biến khác, JS sao chép toàn bộ giá trị độc lập.

**2. Kiểu dữ liệu tham chiếu (Reference Types):**
- \`Object\`, \`Array\`, \`Function\`, \`Date\`, \`RegExp\`.
- **Đặc điểm:** Giá trị thật được lưu trong vùng nhớ **Heap**. Biến trên **Stack** chỉ lưu **địa chỉ con trỏ tham chiếu** (Memory Address) trỏ tới vùng nhớ Heap đó.

\`\`\`javascript
// Primitive: sao chép giá trị
let a = 10;
let b = a;
b = 20;
console.log(a); // 10 (không đổi)

// Reference: sao chép địa chỉ tham chiếu
let user1 = { name: 'Nam' };
let user2 = user1;
user2.name = 'Bình';
console.log(user1.name); // 'Bình' (bị đổi theo vì cùng trỏ 1 vùng nhớ!)
\`\`\`

**Cách clone object an toàn:** Dùng Spread \`{ ...obj }\` / \`Object.assign()\` (shallow copy) hoặc \`structuredClone(obj)\` (deep copy).`,
    keyPoints: [
      'Liệt kê đủ 7 kiểu dữ liệu Primitive (string, number, boolean, undefined, null, symbol, bigint)',
      'Giải thích cơ chế lưu trữ Stack (Primitive) vs Heap (Reference)',
      'Phân tích sự khác biệt khi gán/truyền tham số giữa giá trị vs con trỏ tham chiếu',
      'Đưa ra giải pháp clone object (Spread operator, structuredClone)',
    ],
    cueKeywords: ['Stack vs Heap', 'Immutable vs Mutable', 'structuredClone'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'intern',
    targetRole: 'fullstack',
  },
  {
    type: 'technical',
    topic: 'javascript',
    tags: ['javascript', 'arrays', 'methods', 'intern'],
    questionText: 'Phân biệt các hàm mảng phổ biến trong JS: forEach, map, filter, find, reduce. Khi nào nên dùng loại nào?',
    answerText: `**Bảng so sánh nhanh:**
| Hàm | Mục đích | Trả về | Có mutate mảng gốc? |
|---|---|---|---|
| \`forEach\` | Duyệt qua từng phần tử để thực hiện side-effect (log, gọi hàm) | \`undefined\` | Không |
| \`map\` | Biến đổi từng phần tử thành phần tử mới | Mảng mới có cùng độ dài | Không |
| \`filter\` | Lọc các phần tử thỏa mãn điều kiện boolean | Mảng mới chứa các phần tử thỏa mãn | Không |
| \`find\` | Tìm phần tử đầu tiên thỏa mãn điều kiện | Giá trị phần tử (hoặc \`undefined\`) | Không |
| \`reduce\` | Tích lũy toàn bộ mảng thành **một giá trị duy nhất** (số, object, array gom nhóm) | Giá trị tích lũy (\`accumulator\`) | Không |

\`\`\`javascript
const numbers = [1, 2, 3, 4, 5];

// Tính tổng với reduce
const sum = numbers.reduce((acc, cur) => acc + cur, 0); // 15

// Gom nhóm danh sách sản phẩm theo category
const grouped = products.reduce((acc, item) => {
  acc[item.category] = acc[item.category] || [];
  acc[item.category].push(item);
  return acc;
}, {});
\`\`\``,
    keyPoints: [
      'Nêu đúng mục đích và giá trị trả về của từng hàm',
      'Khẳng định map/filter/reduce không làm biến đổi (mutate) mảng gốc',
      'Đưa ra ví dụ ứng dụng reduce để gom nhóm hoặc tính tổng',
      'Khuyên dùng map/filter trong React để render danh sách chuẩn Functional Programming',
    ],
    cueKeywords: ['map/filter/reduce', 'Immutable Array', 'Accumulator'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'intern',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'web_security',
    tags: ['html', 'css', 'box_model', 'intern'],
    questionText: 'CSS Box Model là gì? Phân biệt content-box và border-box (box-sizing)?',
    answerText: `**1. Các thành phần của CSS Box Model (từ trong ra ngoài):**
- **Content:** Vùng hiển thị nội dung thực tế (chữ, hình ảnh).
- **Padding:** Khoảng đệm trong suốt xung quanh content (bên trong border).
- **Border:** Đường viền bao quanh padding và content.
- **Margin:** Khoảng cách bên ngoài ngăn cách giữa phần tử này với các phần tử xung quanh.

\`\`\`
┌────────────────────────────────────────┐
│ Margin                                 │
│   ┌──────────────────────────────────┐ │
│   │ Border                           │ │
│   │   ┌────────────────────────────┐ │ │
│   │   │ Padding                    │ │ │
│   │   │   ┌──────────────────────┐ │ │ │
│   │   │   │ Content              │ │ │ │
│   │   │   └──────────────────────┘ │ │ │
│   │   └────────────────────────────┘ │ │
│   └──────────────────────────────────┘ │
└────────────────────────────────────────┘
\`\`\`

**2. Phân biệt box-sizing:**
- \`content-box\` (Mặc định trình duyệt): \`width\` khai báo chỉ áp dụng cho vùng **Content**. Chiều rộng thực tế trên màn hình = \`width + padding-left + padding-right + border-left + border-right\`. (Rất dễ gây vỡ layout khi thêm padding).
- \`border-box\` (Chuẩn hiện đại): \`width\` khai báo bao trùm **Content + Padding + Border**. Trình duyệt tự động co vùng content lại để tổng kích thước cố định đúng bằng \`width\` đã set.

**Best Practice:** Đặt reset toàn cục ở đầu dự án:
\`\`\`css
*, *::before, *::after {
  box-sizing: border-box;
}
\`\`\``,
    keyPoints: [
      'Nêu đủ 4 lớp của Box Model: Content, Padding, Border, Margin',
      'Giải thích công thức tính width của content-box vs border-box',
      'Chỉ ra lý do border-box giúp layout ổn định và dễ tính toán hơn',
      'Nêu CSS reset chuẩn (* { box-sizing: border-box; })',
    ],
    cueKeywords: ['Content, Padding, Border, Margin', 'box-sizing: border-box', 'CSS Reset'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'intern',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'database',
    tags: ['git', 'version_control', 'workflow', 'intern'],
    questionText: 'Quy trình làm việc với Git cơ bản (Branching, Commit, Merge, Pull Request)? Khác nhau giữa git merge và git rebase?',
    answerText: `**1. Quy trình Git Flow chuẩn trong team:**
1. Tạo branch tính năng từ branch chính: \`git checkout -b feature/login-page\`.
2. Code, stage file và commit có ý nghĩa: \`git add . && git commit -m "feat(auth): add google oauth button"\`.
3. Cập nhật code mới nhất từ main trước khi push: \`git pull origin main\`.
4. Push branch lên remote: \`git push -u origin feature/login-page\`.
5. Tạo Pull Request (PR) trên GitHub/GitLab để đồng nghiệp review code trước khi merge vào \`main\`.

**2. Phân biệt Git Merge vs Git Rebase:**
- **git merge:**
  - Tạo ra một **Merge Commit** mới kết nối 2 nhánh.
  - *Ưu điểm:* Giữ nguyên 100% lịch sử commit và timeline thực tế.
  - *Nhược điểm:* Khi có nhiều nhánh con, git log bị rối ("rừng nhánh").
- **git rebase:**
  - Nhấc toàn bộ các commit của nhánh hiện tại và đặt nối tiếp lên đỉnh (HEAD) của nhánh đích.
  - *Ưu điểm:* Lịch sử commit tuyến tính, thẳng tắp, rất sạch sẽ và dễ đọc.
  - *Cảnh báo vàng:* **Tuyệt đối không rebase trên Public/Shared branch** (như \`main\`, \`develop\`) vì sẽ ghi đè lịch sử của các thành viên khác.`,
    keyPoints: [
      'Trình bày đúng luồng làm việc với Git (branch -> commit -> pull -> push -> PR)',
      'Phân biệt git merge (tạo merge commit) vs git rebase (viết lại lịch sử tuyến tính)',
      'Nêu quy tắc an toàn: Không rebase trên Public Branch',
      'Nhắc đến việc viết commit message rõ ràng (Conventional Commits)',
    ],
    cueKeywords: ['Merge Commit vs Linear History', 'Conventional Commits', 'Golden Rule of Rebase'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'intern',
    targetRole: 'general',
  },

  // ==========================================================================
  // LEVEL 2: FRESHER (0 - 1 NĂM KINH NGHIỆM)
  // ==========================================================================
  {
    type: 'technical',
    topic: 'javascript',
    tags: ['javascript', 'closure', 'core'],
    questionText: 'Closure trong JavaScript là gì? Cho một ví dụ thực tế.',
    answerText: `**Định nghĩa:**
Closure là hiện tượng một hàm "ghi nhớ" và có thể truy cập được các biến thuộc scope (phạm vi) bên ngoài nó, ngay cả khi hàm bên ngoài đó đã chạy xong và trả về.

**Vì sao xảy ra:**
- Mỗi khi một hàm được tạo, nó mang theo một tham chiếu tới môi trường (lexical scope) nơi nó được định nghĩa.
- Biến bên ngoài không bị garbage collector dọn dẹp vì hàm bên trong vẫn còn "giữ" tham chiếu tới nó.

**Ví dụ thực tế:**
\`\`\`javascript
function createCounter() {
  let count = 0;
  return function () {
    count += 1;
    return count;
  };
}

const counter = createCounter();
counter(); // 1
counter(); // 2
\`\`\`
Biến \`count\` không hề bị mất đi giữa các lần gọi \`counter()\` — đây chính là closure.

**Ứng dụng thực tế:** tạo biến private (encapsulation), currying, debounce/throttle, module pattern, giữ state trong custom hook của React (useState/useRef thực chất cũng dựa trên nguyên lý closure).`,
    keyPoints: [
      'Nêu đúng định nghĩa: hàm ghi nhớ scope bên ngoài sau khi hàm cha kết thúc',
      'Giải thích được lý do (lexical scope, tham chiếu giữ lại ngăn GC)',
      'Đưa ra ví dụ code minh họa cụ thể',
      'Nêu được ít nhất một ứng dụng thực tế (private variable, debounce, custom hooks...)',
    ],
    cueKeywords: ['lexical scope', 'ghi nhớ biến', 'private variable'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'fresher',
    targetRole: 'fullstack',
  },
  {
    type: 'technical',
    topic: 'javascript',
    tags: ['javascript', 'hoisting', 'core'],
    questionText: 'Hoisting trong JavaScript hoạt động như thế nào?',
    answerText: `**Định nghĩa:**
Hoisting là cơ chế JavaScript đưa phần khai báo (declaration) của biến và hàm lên đầu scope trước khi code thực sự chạy — nhưng phần gán giá trị (assignment) thì KHÔNG được đưa lên.

**Chi tiết theo từng loại:**
- \`var\`: được hoisting và tự động khởi tạo giá trị \`undefined\`. Truy cập trước khi khai báo không lỗi, trả về \`undefined\`.
- \`let\` / \`const\`: cũng được hoisting nhưng nằm trong "Temporal Dead Zone" (TDZ) — truy cập trước dòng khai báo sẽ ném lỗi \`ReferenceError\`.
- \`function declaration\` (\`function foo() {}\`): được hoisting toàn bộ (cả thân hàm), có thể gọi hàm trước khi khai báo.
- \`function expression\` / arrow function gán vào biến: chỉ hoisting phần khai báo biến theo quy tắc của \`var/let/const\`, không hoisting phần gán hàm.

\`\`\`javascript
console.log(a); // undefined (var)
var a = 5;

console.log(b); // ReferenceError (TDZ của let)
let b = 10;
\`\`\``,
    keyPoints: [
      'Giải thích đúng khái niệm hoisting (đưa khai báo lên đầu scope)',
      'Phân biệt được var vs let/const trong hoisting',
      'Nhắc đến Temporal Dead Zone (TDZ)',
      'Phân biệt function declaration vs function expression',
    ],
    cueKeywords: ['khai báo', 'Temporal Dead Zone', 'var vs let'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'fresher',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'javascript',
    tags: ['javascript', 'var', 'let', 'const'],
    questionText: 'Sự khác nhau giữa var, let và const trong JavaScript là gì?',
    answerText: `**Bảng so sánh:**
| Đặc điểm | var | let | const |
|---|---|---|---|
| Scope | Function scope | Block scope \`{}\` | Block scope \`{}\` |
| Hoisting | Có (\`undefined\`) | Có (TDZ) | Có (TDZ) |
| Khai báo lại | Được | Không | Không |
| Gán lại giá trị | Được | Được | Không |
| Window property | Có (global) | Không | Không |

**Lưu ý quan trọng với \`const\`:**
\`const\` ngăn gán lại tham chiếu của biến (reassignment), nhưng nếu biến là object/array, các thuộc tính hoặc phần tử bên trong vẫn có thể bị sửa đổi (mutate). Để đóng băng hoàn toàn object, dùng \`Object.freeze()\`.`,
    keyPoints: [
      'Phân biệt function scope vs block scope',
      'Nêu được sự khác nhau về khai báo lại và gán lại',
      'Giải thích const chỉ khoá tham chiếu chứ không khoá nội dung object',
      'Nêu best practice: ưu tiên const, chỉ dùng let khi cần gán lại',
    ],
    cueKeywords: ['block scope', 'function scope', 'tham chiếu vs giá trị'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'fresher',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'react',
    tags: ['react', 'props', 'state', 'basics'],
    questionText: 'Props và state trong React khác nhau như thế nào? Giải thích luồng dữ liệu một chiều (Unidirectional Data Flow).',
    answerText: `**1. Phân biệt Props và State:**
- **Props (Properties):** Là tham số đầu vào được truyền từ Component Cha xuống Component Con. Props là **chỉ đọc (Read-only / Immutable)** đối với component con.
- **State:** Là dữ liệu nội bộ do chính component đó quản lý. Khi state thay đổi qua hàm setter (\`setState\`), React sẽ kích hoạt quá trình re-render component và các component con liên quan.

**2. Luồng dữ liệu một chiều (One-way Data Flow):**
Dữ liệu chỉ chảy từ trên xuống dưới trong cây Component (\`Parent -> Child\` qua Props). Component con không thể trực tiếp sửa state của cha. Muốn thay đổi dữ liệu của cha, con phải gọi **Callback function** do cha truyền xuống.

\`\`\`
[ Component Cha (Quản lý State) ]
         │               ▲
   Props │               │ Callback (Event)
         ▼               │
[ Component Con (Nhận Props và Gọi Callback) ]
\`\`\`
Mô hình này giúp ứng dụng dễ debug vì luôn xác định rõ "Nguồn chân lý duy nhất" (Single Source of Truth) của dữ liệu nằm ở đâu.`,
    keyPoints: [
      'Phân biệt Props (từ cha truyền xuống, immutable) vs State (nội bộ, mutable qua setter)',
      'Giải thích nguyên lý Luồng dữ liệu 1 chiều (Data down, Actions up)',
      'Đưa ra ví dụ dùng Callback props để thông báo sự kiện ngược lên cha',
      'Nêu lợi ích Single Source of Truth giúp dễ debug',
    ],
    cueKeywords: ['Read-only Props', 'Data down, Actions up', 'Single Source of Truth'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'fresher',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'react',
    tags: ['react', 'hooks', 'useState', 'basics'],
    questionText: 'useState hoạt động như thế nào trong React? Vì sao gọi setState nhiều lần liên tiếp không cập nhật giá trị ngay lập tức?',
    answerText: `**Cơ chế hoạt động:**
\`useState\` lưu trữ giá trị trong một mảng ngầm định của React Fiber node theo thứ tự gọi hook.

**Vì sao setState không cập nhật ngay lập tức:**
\`setState\` trong React là **bất đồng bộ theo cơ chế Batching (Gom nhóm cập nhật)**. React gom tất cả các lần gọi \`setState\` trong cùng một event handler/tick để chỉ re-render **1 lần duy nhất**, tối ưu hiệu năng rendering của trình duyệt.

\`\`\`javascript
// VẤN ĐỀ: count ban đầu = 0
function handleClick() {
  setCount(count + 1); // đọc count = 0 -> lên lịch set 1
  setCount(count + 1); // vẫn đọc count = 0 trong closure hiện tại -> lên lịch set 1
  setCount(count + 1); // vẫn đọc count = 0 -> lên lịch set 1
  // Kết quả sau render: count = 1 (không phải 3!)
}

// GIẢI PHÁP: Dùng Functional Update
function handleCorrectClick() {
  setCount(prev => prev + 1); // nhận giá trị pending mới nhất (0 -> 1)
  setCount(prev => prev + 1); // 1 -> 2
  setCount(prev => prev + 1); // 2 -> 3
  // Kết quả sau render: count = 3
}
\`\`\``,
    keyPoints: [
      'Giải thích cơ chế Automatic Batching gom nhóm re-render của React',
      'Chỉ ra vấn đề Stale Closure khi đọc biến count cũ',
      'Đưa ra giải pháp Functional Update: setCount(prev => prev + 1)',
      'Nhắc đến Rules of Hooks (không gọi hook trong if/loop)',
    ],
    cueKeywords: ['Automatic Batching', 'Functional Update (prev => ...)', 'Stale Closure'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'fresher',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'nodejs_backend',
    tags: ['nodejs', 'basics', 'runtime'],
    questionText: 'Node.js là gì? Vì sao JavaScript có thể chạy được ở phía backend và ưu thế của nó là gì?',
    answerText: `**Định nghĩa:**
Node.js là một runtime environment mã nguồn mở đa nền tảng, cho phép thực thi mã JavaScript bên ngoài trình duyệt web, được xây dựng dựa trên **V8 JavaScript Engine** của Google Chrome kết hợp với thư viện **libuv** viết bằng C/C++.

**Vì sao chạy được backend:**
- V8 Engine biên dịch trực tiếp JS thành mã máy (Machine Code).
- Libuv cung cấp hệ thống Event Loop và Thread Pool (mặc định 4 threads) để xử lý các API cấp thấp của hệ điều hành: File System (\`fs\`), Network Socket, Crypto, DNS.

**Ưu thế nổi bật của Node.js:**
- **Non-blocking I/O:** Xử lý hàng nghìn kết nối đồng thời với lượng RAM tiêu thụ cực thấp so với mô hình Thread-per-request truyền thống (Java Spring, PHP Apache).
- **Single Language Fullstack:** Dùng chung TypeScript/JS cho cả Frontend và Backend, dễ chia sẻ DTO types và tiện ích.
- **Hệ sinh thái NPM khổng lồ:** Kho thư viện mã nguồn mở lớn nhất thế giới.
- **Phù hợp nhất cho:** Ứng dụng I/O-bound (REST/GraphQL APIs, Real-time Chat/Socket.io, Streaming, Microservices Gateway). Không tối ưu cho tác vụ CPU-heavy kéo dài (tính toán toán học, render 3D).`,
    keyPoints: [
      'Định nghĩa Node.js là runtime dựa trên V8 Engine + libuv',
      'Giải thích cơ chế Non-blocking I/O và Event Loop',
      'Nêu ưu điểm: Hiệu năng cao cho I/O-bound, dùng chung ngôn ngữ fullstack, npm',
      'Chỉ ra điểm hạn chế: Kém tối ưu cho tác vụ CPU-heavy',
    ],
    cueKeywords: ['V8 Engine + libuv', 'Non-blocking I/O', 'I/O-bound vs CPU-bound'],
    defaultTimeLimit: 60,
    difficultyLevel: 'easy',
    experienceLevel: 'fresher',
    targetRole: 'backend',
  },

  // ==========================================================================
  // LEVEL 3: JUNIOR (1 - 2 NĂM KINH NGHIỆM)
  // ==========================================================================
  {
    type: 'technical',
    topic: 'javascript',
    tags: ['javascript', 'event_loop', 'async', 'junior'],
    questionText: 'Event Loop trong JavaScript hoạt động như thế nào? Giải thích call stack, task queue và microtask queue.',
    answerText: `**Bối cảnh:** JavaScript là ngôn ngữ single-threaded (1 thread chính), nhưng xử lý async non-blocking nhờ Event Loop.

**Các thành phần chính:**
1. **Call Stack:** Chứa các execution context theo cơ chế LIFO. Code đồng bộ chạy ở đây.
2. **Web APIs / Node APIs:** Xử lý tác vụ background (timer, fetch, DOM events, fs I/O).
3. **Microtask Queue:** Chứa callback của \`Promise.then/catch/finally\`, \`async/await\`, \`queueMicrotask\`, \`process.nextTick\` (Node.js).
4. **Macrotask Queue (Task Queue):** Chứa callback của \`setTimeout\`, \`setInterval\`, \`setImmediate\`, I/O.

**Quy trình thực thi:**
1. Call stack thực thi hết code đồng bộ cho đến khi rỗng.
2. Event loop ưu tiên kiểm tra **Microtask Queue**: chạy **toàn bộ** microtasks trong queue cho tới khi hết sạch.
3. Event loop lấy **một (1)** macrotask từ Macrotask Queue đẩy vào Call stack để chạy.
4. Render UI (nếu trên trình duyệt).
5. Lặp lại chu trình.

\`\`\`javascript
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// Output: 1 -> 4 -> 3 -> 2
\`\`\``,
    keyPoints: [
      'Giải thích JS single-threaded và vai trò của Event Loop',
      'Phân biệt Call Stack, Microtask Queue và Macrotask Queue',
      'Khẳng định microtask luôn được vét cạn trước khi lấy macrotask tiếp theo',
      'Phân tích đúng thứ tự output ví dụ kinh điển',
    ],
    cueKeywords: ['Call Stack', 'Microtask Queue', 'Macrotask Queue'],
    defaultTimeLimit: 90,
    difficultyLevel: 'medium',
    experienceLevel: 'junior',
    targetRole: 'fullstack',
  },
  {
    type: 'technical',
    topic: 'typescript',
    tags: ['typescript', 'generics', 'junior'],
    questionText: 'Generic trong TypeScript dùng để làm gì? Cho ví dụ thực tế trong dự án.',
    answerText: `**Vấn đề:** Nếu không có Generic, viết hàm dùng cho nhiều kiểu dữ liệu phải dùng \`any\` (mất type-safety) hoặc overload/lặp code.

**Generic:** Cho phép tạo ra các component/hàm/interface hoạt động được với nhiều kiểu dữ liệu khác nhau bằng cách nhận kiểu dữ liệu như một tham số (type parameter \`<T>\`).

\`\`\`typescript
// API Response Wrapper chuẩn trong dự án thực tế
interface ApiResponse<T> {
  data: T;
  statusCode: number;
  message: string;
}

interface User {
  id: string;
  name: string;
  email: string;
}

async function fetchData<T>(url: string): Promise<ApiResponse<T>> {
  const res = await fetch(url);
  return res.json();
}

// Gọi hàm:
const response = await fetchData<User>('/api/user/1');
console.log(response.data.name); // Tự động gợi ý autocomplete 'name' chuẩn xác
\`\`\``,
    keyPoints: [
      'Giải thích mục đích: tái sử dụng code nhưng vẫn giữ 100% type-safety',
      'Định nghĩa type parameter <T>',
      'Đưa ra ví dụ thực tế (ApiResponse<T> hoặc generic function)',
      'Nhắc đến generic constraints (extends) khi cần ràng buộc type',
    ],
    cueKeywords: ['type parameter', 'tái sử dụng code', 'ApiResponse<T>'],
    defaultTimeLimit: 90,
    difficultyLevel: 'medium',
    experienceLevel: 'junior',
    targetRole: 'fullstack',
  },
  {
    type: 'technical',
    topic: 'react',
    tags: ['react', 'useMemo', 'useCallback', 'performance', 'junior'],
    questionText: 'useMemo và useCallback dùng khi nào? Khác nhau ra sao và tránh bẫy lạm dụng như thế nào?',
    answerText: `**Khái niệm:**
- \`useMemo(() => computeValue(a, b), [a, b])\`: Memoize **kết quả tính toán** (giá trị), chỉ tính toán lại khi deps thay đổi.
- \`useCallback(fn, [deps])\`: Memoize **tham chiếu của chính function**, tránh tạo function mới sau mỗi lần render.

**Khi nào THỰC SỰ cần dùng:**
1. **useMemo:** Khi có phép tính CPU-heavy (xử lý mảng hàng nghìn phần tử, biến đổi dữ liệu phức tạp), hoặc khi cần truyền object/array làm dependency cho một hook khác để tránh trigger effect liên tục.
2. **useCallback:** Khi truyền callback function xuống component con đã được bọc \`React.memo\` (để \`React.memo\` không bị vô hiệu hóa bởi shallow compare).

**Bẫy lạm dụng (Over-optimization):**
Bản thân \`useMemo\` và \`useCallback\` cũng tốn bộ nhớ để lưu dependency array và chi phí so sánh ở mỗi lần render. Không nên bọc các hàm đơn giản hoặc phép tính cơ bản vì chi phí quản lý hook lớn hơn chi phí tính toán lại.`,
    keyPoints: [
      'useMemo cache giá trị, useCallback cache tham chiếu hàm',
      'useCallback có ý nghĩa lớn nhất khi kết hợp với React.memo ở component con',
      'useMemo dùng cho tính toán nặng hoặc giữ stable reference cho deps',
      'Phân tích chi phí trade-off, tránh bẫy lạm dụng cho mọi function đơn giản',
    ],
    cueKeywords: ['Memoize', 'React.memo kết hợp', 'Chi phí trade-off'],
    defaultTimeLimit: 120,
    difficultyLevel: 'medium',
    experienceLevel: 'junior',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'database',
    tags: ['database', 'n+1', 'orm', 'prisma', 'junior'],
    questionText: 'N+1 Query Problem trong ORM là gì? Cách nhận biết và khắc phục trong Prisma / SQL?',
    answerText: `**Định nghĩa:**
N+1 Query Problem xảy ra khi ứng dụng thực hiện **1 câu query** để lấy danh sách $N$ bản ghi cha, sau đó trong vòng lặp lại thực hiện thêm **$N$ câu query con** để lấy dữ liệu liên quan của từng bản ghi -> Tổng cộng tốn $1 + N$ roundtrips tới database.

\`\`\`typescript
// CODE LỖI N+1 (Nếu có 1,000 users -> Tốn 1,001 câu queries!):
const users = await prisma.user.findMany(); // 1 query
for (const user of users) {
  const posts = await prisma.post.findMany({ where: { userId: user.id } }); // N queries
}

// KHẮC PHỤC 1: Dùng Eager Loading với 'include' trong Prisma (chỉ tốn 1-2 queries):
const usersWithPosts = await prisma.user.findMany({
  include: { posts: true },
});

// KHẮC PHỤC 2: Gom nhóm bằng 'WHERE IN':
const userIds = users.map(u => u.id);
const allPosts = await prisma.post.findMany({
  where: { userId: { in: userIds } },
});
\`\`\`

**Cách phát hiện:** Bật SQL Query Logging của Prisma (\`log: ['query']\`) hoặc dùng công cụ APM để theo dõi số lượng queries phát sinh trên mỗi HTTP request.`,
    keyPoints: [
      'Giải thích bản chất 1 query cha + N queries con trong vòng lặp',
      'Phân tích tác hại làm nghẽn DB connection pool và tăng độ trễ mạng',
      'Giải pháp chuẩn: include (Eager loading) hoặc WHERE IN',
      'Nêu cách giám sát qua Prisma log query và APM',
    ],
    cueKeywords: ['1 + N roundtrips', 'include / Eager Loading', 'WHERE IN Batching'],
    defaultTimeLimit: 90,
    difficultyLevel: 'medium',
    experienceLevel: 'junior',
    targetRole: 'backend',
  },
  {
    type: 'technical',
    topic: 'web_security',
    tags: ['security', 'cors', 'browser', 'junior'],
    questionText: 'CORS là gì? Preflight Request (OPTIONS) hoạt động như thế nào và cách cấu hình an toàn ở Backend?',
    answerText: `**1. CORS (Cross-Origin Resource Sharing):**
Là cơ chế bảo mật do **Trình duyệt (Browser)** thực thi dựa trên **Same-Origin Policy (SOP)**. Mặc định, trình duyệt chặn các request AJAX/Fetch từ Origin này (\`https://myapp.com\`) gọi tới API ở Origin khác (\`https://api.com\`) nếu server API không khai báo cho phép.

*Origin gồm 3 thành phần:* Protocol + Domain + Port (khác bất kỳ thành phần nào là Cross-Origin).

**2. Preflight Request (HTTP OPTIONS):**
Trước khi gửi request chính, trình duyệt tự động gửi 1 request \`OPTIONS\` thăm dò nếu request thuộc loại "Không đơn giản" (Có method \`PUT/DELETE/PATCH\` hoặc có custom header như \`Authorization\`, \`Content-Type: application/json\`).

\`\`\`
Browser ───────── OPTIONS /api/data (Thăm dò) ─────────► Backend API
Browser ◄── 204 No Content (Allow-Origin: myapp.com) ─── Backend API
Browser ───────── POST /api/data (Request thật) ───────► Backend API
Browser ◄──────── 200 OK (Trả về dữ liệu) ────────────── Backend API
\`\`\`

**3. Cấu hình an toàn ở Backend:**
- **Không bao giờ dùng \`Access-Control-Allow-Origin: *\`** cho các API có gửi kèm thông tin xác thực (Credentials/Cookies).
- Khai báo Whitelist cụ thể các domain hợp lệ: \`cors({ origin: ['https://frontend.com'], credentials: true })\`.`,
    keyPoints: [
      'Định nghĩa CORS là cơ chế do Trình duyệt thực thi dựa trên SOP',
      'Giải thích Preflight Request OPTIONS kích hoạt khi nào',
      'Nêu các headers quan trọng: Access-Control-Allow-Origin, Allow-Methods, Allow-Headers',
      'Cảnh báo bảo mật: Không dùng wildcard * khi có credentials/cookie',
    ],
    cueKeywords: ['Same-Origin Policy', 'Preflight OPTIONS', 'Whitelist Origin vs *'],
    defaultTimeLimit: 90,
    difficultyLevel: 'medium',
    experienceLevel: 'junior',
    targetRole: 'fullstack',
  },

  // ==========================================================================
  // LEVEL 4: MID-LEVEL (2 - 4 NĂM KINH NGHIỆM)
  // ==========================================================================
  {
    type: 'technical',
    topic: 'react',
    tags: ['react', 'rsc', 'nextjs', 'architecture', 'mid'],
    questionText: 'React Server Components (RSC) là gì? Khác biệt về luồng thực thi và bundle size so với Client Components?',
    answerText: `**Bản chất của React Server Components (RSC):**
RSC là kiến trúc trong React 18+ (mặc định trong Next.js App Router), trong đó các component được thực thi **hoàn toàn trên server**. Kết quả trả về cho client là một định dạng JSON dạng stream đặc biệt (RSC Payload), không phải HTML tĩnh và cũng **không chứa mã JavaScript của component đó**.

**Bảng so sánh chi tiết:**
| Đặc điểm | Server Component | Client Component (\`'use client'\`) |
|---|---|---|
| Môi trường thực thi | 100% trên Server (Build-time hoặc Request-time) | Server (pre-render HTML) + Client (Hydration) |
| JS Bundle gửi về Client | **0 KB** (Dependencies như Lodash, Dayjs không bị bundle) | Toàn bộ JS code được tải xuống trình duyệt |
| Khả năng truy cập | File system, Database trực tiếp, Secret API Keys | Browser APIs (localStorage, window, geolocation) |
| State & Lifecycle | Không hỗ trợ (\`useState\`, \`useEffect\`) | Hỗ trợ đầy đủ |
| Tương tác UI | Không hỗ trợ event listeners (\`onClick\`, \`onChange\`) | Hỗ trợ đầy đủ |

**Mô hình lồng nhau (Composition Pattern):**
Server Component có thể import và render Client Component. Tuy nhiên, Client Component **không thể import trực tiếp** Server Component, mà phải truyền Server Component vào dưới dạng \`children\` (Props slot pattern):
\`\`\`jsx
// ClientLayout.tsx ('use client')
export default function ClientLayout({ children }) {
  const [theme, setTheme] = useState('dark');
  return <div className={theme}>{children}</div>; // children là Server Component
}
\`\`\``,
    keyPoints: [
      'Giải thích cơ chế thực thi 100% trên Server và 0 KB JavaScript gửi về client',
      'Phân biệt rõ ràng khả năng truy cập tài nguyên (DB vs Browser APIs)',
      'Nêu được giới hạn (không dùng useState/useEffect/onClick trong Server Component)',
      'Trình bày đúng composition pattern truyền Server Component qua children prop',
    ],
    cueKeywords: ['RSC Payload', '0 KB bundle', 'Children prop composition'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'mid',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'nextjs',
    tags: ['nextjs', 'hydration', 'ssr', 'debugging', 'mid'],
    questionText: 'Lỗi Hydration Error trong Next.js/React SSR là gì? Nguyên nhân gốc rễ và các kỹ thuật xử lý triệt để?',
    answerText: `**Định nghĩa Hydration:**
Hydration là quá trình React trên trình duyệt tải mã JavaScript, phân tích cây DOM đã được Server render sẵn (HTML), sau đó gắn các Event Listeners và State nội bộ vào các nút DOM thật để trang có thể tương tác được.

**Nguyên nhân gây Hydration Error (Mismatch):**
Xảy ra khi cây HTML được sinh ra từ Server **khác biệt** với cây Virtual DOM render lần đầu tiên trên Client.
1. **Sử dụng Browser-only API khi render:** Đọc \`window.innerWidth\`, \`localStorage\`, \`navigator.userAgent\` trực tiếp trong thân component render.
2. **Dữ liệu thời gian/ngẫu nhiên không đồng nhất:** Dùng \`new Date().toLocaleTimeString()\` hoặc \`Math.random()\` (Server render lúc 10:00:00, Client hydrate lúc 10:00:01).
3. **HTML lồng sai chuẩn ngữ nghĩa:** Ví dụ đặt thẻ \`<p>\` lồng bên trong thẻ \`<p>\`, hoặc đặt thẻ \`<div>\` bên trong thẻ \`<p>\` (trình duyệt tự động sửa cấu trúc DOM trước khi React hydrate).

**Kỹ thuật khắc phục triệt để:**
1. **Đẩy logic đọc browser vào useEffect:**
\`\`\`jsx
const [mounted, setMounted] = useState(false);
useEffect(() => { setMounted(true); }, []);
if (!mounted) return <Skeleton />; // Server & First Client render giống hệt nhau
return <div>{localStorage.getItem('theme')}</div>;
\`\`\`
2. **Dùng Dynamic Import với ssr: false:**
\`\`\`jsx
const HeavyChartNoSSR = dynamic(() => import('@/components/HeavyChart'), { ssr: false });
\`\`\`
3. **suppressHydrationWarning:** Dùng cho các thẻ có text phụ thuộc client-time như timestamp.`,
    keyPoints: [
      'Định nghĩa bản chất quá trình Hydration trong SSR',
      'Chỉ ra 3 nguyên nhân gốc rễ gây mismatch (browser API, thời gian/random, sai chuẩn HTML tag)',
      'Nêu các giải pháp chuẩn: mounted state pattern, dynamic no-ssr, suppressHydrationWarning',
    ],
    cueKeywords: ['DOM Mismatch', 'Hydration Phase', 'dynamic ssr: false'],
    defaultTimeLimit: 120,
    difficultyLevel: 'medium',
    experienceLevel: 'mid',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'react',
    tags: ['web_vitals', 'performance', 'frontend_optimization', 'mid'],
    questionText: 'Core Web Vitals là gì? Làm thế nào để đo lường và tối ưu LCP, INP, và CLS trong ứng dụng web hiện đại?',
    answerText: `**Core Web Vitals (3 chỉ số cốt lõi của Google đánh giá UX & SEO):**

**1. LCP (Largest Contentful Paint) - Tốc độ tải nội dung chính (< 2.5s):**
- **Đo lường:** Thời gian hiển thị phần tử lớn nhất trong khung nhìn (hero image, banner, khối text lớn).
- **Tối ưu:**
  - Dùng \`next/image\` với thuộc tính \`priority\` cho hình ảnh Hero.
  - Sử dụng CDN và cache header (Cloudflare, Vercel Edge Cache).
  - Preload critical resources: \`<link rel="preload" as="image" href="..." />\`.
  - Tối ưu TTFB (Time to First Byte) của server.

**2. INP (Interaction to Next Paint) - Độ mượt tương tác (< 200ms - thay thế FID từ 2024):**
- **Đo lường:** Độ trễ từ khi người dùng click/tap/type cho đến khi frame tiếp theo được trình duyệt vẽ lên màn hình.
- **Tối ưu:**
  - Tránh block Main Thread: Chia nhỏ Long Tasks (>50ms) bằng \`scheduler.yield()\` hoặc \`setTimeout\`.
  - Dùng \`useTransition\` trong React để đánh dấu state update không khẩn cấp (non-blocking).
  - Chuyển tác vụ tính toán nặng sang Web Workers.

**3. CLS (Cumulative Layout Shift) - Độ ổn định thị giác (< 0.1):**
- **Đo lường:** Tổng điểm số các lần dịch chuyển layout bất ngờ khi trang đang tải.
- **Tối ưu:**
  - Luôn khai báo kích thước cố định (\`width\` & \`height\` hoặc \`aspect-ratio\`) cho hình ảnh, video, iframe, ad banners.
  - Dùng CSS \`font-display: swap\` kết hợp font fallback có size metric tương đương để tránh layout shift khi load webfont (Next.js \`next/font\` tự động xử lý).`,
    keyPoints: [
      'Nêu đúng định nghĩa và ngưỡng chuẩn của LCP (<2.5s), INP (<200ms), CLS (<0.1)',
      'Tối ưu LCP: priority image, preload, CDN, giảm TTFB',
      'Tối ưu INP: tránh Long Tasks, dùng useTransition / Web Worker',
      'Tối ưu CLS: kích thước ảnh cố định, aspect-ratio, tối ưu webfont loading',
    ],
    cueKeywords: ['LCP / INP / CLS', 'Long Tasks', 'useTransition'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'mid',
    targetRole: 'frontend',
  },
  {
    type: 'technical',
    topic: 'nodejs_backend',
    tags: ['nodejs', 'streams', 'backpressure', 'memory_optimization', 'mid'],
    questionText: 'Node.js Streams và cơ chế Backpressure là gì? Làm thế nào để xử lý file 10GB mà không gây sập RAM (OOM)?',
    answerText: `**Vấn đề:** Nếu dùng \`fs.readFile()\` để đọc file 10GB, Node.js sẽ load toàn bộ 10GB vào RAM -> Vượt ngưỡng \`max-old-space-size\` gây lỗi Crash process: \`JavaScript heap out of memory\`.

**Giải pháp: Node.js Streams:**
Streams xử lý dữ liệu theo từng khối nhỏ (Chunks, mặc định 64KB cho buffer), truyền tuần tự từ nguồn đến đích mà không cần giữ toàn bộ dữ liệu trong bộ nhớ.

**4 loại Streams trong Node.js:**
- \`Readable\`: Đọc dữ liệu (\`fs.createReadStream\`, HTTP incoming request).
- \`Writable\`: Ghi dữ liệu (\`fs.createWriteStream\`, HTTP response).
- \`Duplex\`: Vừa đọc vừa ghi (TCP Socket).
- \`Transform\`: Biến đổi dữ liệu trên luồng (\`zlib.createGzip\`, crypto).

**Cơ chế Backpressure (Áp suất ngược):**
- Xảy ra khi tốc độ đọc (\`Readable\`) nhanh hơn nhiều so với tốc độ ghi (\`Writable\`) -> Chunks bị dồn ứ trong RAM buffer.
- Khi buffer đạt ngưỡng \`highWaterMark\`, \`writable.write()\` trả về \`false\`.
- Luồng đọc sẽ tự động tạm dừng (\`readable.pause()\`) và chỉ tiếp tục (\`readable.resume()\`) khi luồng ghi phát ra sự kiện \`'drain'\`.
- Phương thức chuẩn: Dùng \`stream.pipeline()\` (tự động xử lý backpressure và error cleanup).

\`\`\`javascript
import { pipeline } from 'node:stream/promises';
import fs from 'node:fs';
import zlib from 'node:zlib';

await pipeline(
  fs.createReadStream('large-10gb-file.csv'),
  zlib.createGzip(),
  fs.createWriteStream('compressed.csv.gz')
); // RAM tiêu thụ luôn ổn định dưới ~30MB!
\`\`\``,
    keyPoints: [
      'Giải thích lỗi OOM khi dùng fs.readFile với file lớn',
      'Định nghĩa 4 loại Streams (Readable, Writable, Duplex, Transform)',
      'Giải thích cơ chế Backpressure và sự kiện drain',
      'Dùng stream.pipeline() để tự động quản lý backpressure và xử lý lỗi an toàn',
    ],
    cueKeywords: ['highWaterMark', 'Backpressure & drain', 'stream.pipeline'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'mid',
    targetRole: 'backend',
  },
  {
    type: 'technical',
    topic: 'database',
    tags: ['database', 'indexing', 'explain_analyze', 'performance', 'mid'],
    questionText: 'Giải thích cơ chế Indexing trong Database. Làm thế nào để phân tích một câu truy vấn chậm bằng EXPLAIN ANALYZE?',
    answerText: `**Cấu trúc dữ liệu của Index (B-Tree Index):**
Index là cấu trúc cây B-Tree tự cân bằng, lưu trữ các giá trị của cột đã được sắp xếp cùng con trỏ trỏ tới dòng dữ liệu vật lý (Row ID/Tuple ID). Độ phức tạp tìm kiếm giảm từ \`O(N)\` (Seq Scan) xuống \`O(log N)\` (Index Scan).

**Các loại Scan phổ biến khi đọc EXPLAIN ANALYZE:**
1. **Seq Scan (Sequential Scan):** Quét toàn bộ bảng từ đầu đến cuối. Rất chậm trên bảng lớn.
2. **Index Scan:** Tra cứu cây B-Tree để lấy vị trí, sau đó đọc từng dòng từ Disk page.
3. **Index Only Scan (Lý tưởng nhất):** Toàn bộ các cột trong câu \`SELECT\` và \`WHERE\` đều nằm trọn trong Index (Covering Index) -> Không cần chạm vào bảng chính.
4. **Bitmap Index Scan:** Gom các con trỏ từ index vào một bitmap trong RAM rồi đọc hàng loạt trang đĩa, tối ưu I/O.

**Các lưu ý khi tạo Composite Index (A, B):**
- **Leftmost Prefix Rule:** Index \`(A, B)\` chỉ có tác dụng khi câu \`WHERE\` có chứa \`A\` (\`WHERE A=1\` hoặc \`WHERE A=1 AND B=2\`). Nếu chỉ \`WHERE B=2\` thì index vô hiệu.
- **Không dùng hàm/toán tử trực tiếp trên cột index:** \`WHERE YEAR(created_at) = 2026\` sẽ vô hiệu hóa index (phải đổi thành \`WHERE created_at >= '2026-01-01' AND created_at < '2027-01-01'\`).`,
    keyPoints: [
      'Giải thích cấu trúc B-Tree giúp giảm độ phức tạp tìm kiếm về O(log N)',
      'Phân biệt Seq Scan, Index Scan, Index Only Scan trong EXPLAIN ANALYZE',
      'Nêu nguyên tắc Leftmost Prefix trong Composite Index',
      'Chỉ ra lỗi phổ biến biến đổi cột bằng function làm vô hiệu hóa index',
    ],
    cueKeywords: ['B-Tree', 'Seq Scan vs Index Only Scan', 'Leftmost Prefix'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'mid',
    targetRole: 'backend',
  },
  {
    type: 'technical',
    topic: 'database',
    tags: ['database', 'transaction', 'acid', 'isolation_levels', 'mid'],
    questionText: 'Các cấp độ cô lập giao dịch (Transaction Isolation Levels) trong SQL giải quyết các hiện tượng dị thường (Anomalies) nào?',
    answerText: `**3 hiện tượng dị thường (Read Anomalies):**
1. **Dirty Read:** Transaction A đọc dữ liệu chưa được commit của Transaction B (nếu B rollback, dữ liệu A đọc là "rác").
2. **Non-repeatable Read:** Transaction A đọc cùng 1 dòng 2 lần nhưng nhận 2 giá trị khác nhau vì Transaction B đã UPDATE và commit ở giữa 2 lần đọc đó.
3. **Phantom Read:** Transaction A query một khoảng dữ liệu (\`WHERE age > 18\`), Transaction B INSERT thêm dòng mới thỏa mãn điều kiện và commit -> Lần đọc sau của A thấy xuất hiện thêm dòng "ma".

**4 cấp độ cô lập chuẩn ANSI/ISO SQL:**
| Isolation Level | Dirty Read | Non-repeatable Read | Phantom Read |
|---|---|---|---|
| **Read Uncommitted** | Bị ảnh hưởng | Bị ảnh hưởng | Bị ảnh hưởng |
| **Read Committed** (Mặc định Postgres) | **Đã ngăn chặn** | Bị ảnh hưởng | Bị ảnh hưởng |
| **Repeatable Read** | **Đã ngăn chặn** | **Đã ngăn chặn** | **Đã ngăn chặn** (trong Postgres dùng MVCC) |
| **Serializable** (Khắt khe nhất) | **Đã ngăn chặn** | **Đã ngăn chặn** | **Đã ngăn chặn** |

**Trade-off:** Isolation Level càng cao thì dữ liệu càng an toàn, nhưng hiệu năng xử lý đồng thời (Concurrency) càng giảm và nguy cơ gặp Deadlock / Transaction Retry càng tăng.`,
    keyPoints: [
      'Giải thích rõ 3 hiện tượng: Dirty Read, Non-repeatable Read, Phantom Read',
      'Trình bày 4 cấp độ cô lập từ thấp đến cao',
      'Nhắc đến PostgreSQL mặc định là Read Committed và dùng MVCC',
      'Phân tích trade-off giữa tính toàn vẹn dữ liệu và thông lượng (concurrency)',
    ],
    cueKeywords: ['Dirty Read / Phantom Read', 'Read Committed vs Repeatable Read', 'MVCC'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'mid',
    targetRole: 'backend',
  },
  {
    type: 'technical',
    topic: 'nodejs_backend',
    tags: ['redis', 'caching', 'cache_stampede', 'backend_architecture', 'mid'],
    questionText: 'Các chiến lược Caching với Redis (Cache-aside, Write-through)? Làm thế nào để phòng chống Cache Stampede và Cache Avalanche?',
    answerText: `**1. Các chiến lược Caching:**
- **Cache-Aside (Lazy Loading - Phổ biến nhất):** Ứng dụng đọc từ Cache trước. Nếu Cache Miss -> đọc từ DB -> ghi vào Cache -> trả về client.
- **Write-Through:** Ứng dụng ghi dữ liệu vào Cache, Cache tự đồng bộ ghi vào DB trước khi trả về thành công.
- **Write-Behind (Write-Back):** Ứng dụng ghi vào Cache và return ngay, việc ghi DB được xếp hàng xử lý bất đồng bộ sau (tốc độ ghi cực nhanh nhưng rủi ro mất dữ liệu nếu Redis crash).

**2. Các sự cố Caching kinh điển & Cách khắc phục:**

- **Cache Stampede (Thundering Herd):**
  - *Hiện tượng:* Một key cực hot (ví dụ thông tin trang chủ Shopee) hết hạn (TTL) đúng thời điểm có 10,000 request/giây -> Tất cả 10,000 request đồng loạt lao thẳng vào DB làm sập DB.
  - *Giải pháp:* Dùng **Distributed Lock (Mutex)** (chỉ cho 1 request được query DB và set cache, các request khác chờ), hoặc dùng kỹ thuật **Probabilistic Early Expiration (XFetch)**.

- **Cache Avalanche (Tuyết lở):**
  - *Hiện tượng:* Hàng loạt keys được cài đặt cùng một TTL (ví dụ 1 tiếng) -> Cùng hết hạn tại một thời điểm khiến DB quá tải đột ngột.
  - *Giải pháp:* Thêm một khoảng thời gian ngẫu nhiên (Jitter) vào TTL (\`TTL = base_ttl + random(0, 300s)\`).

- **Cache Penetration:** Query liên tục các key không hề tồn tại trong DB -> Bị chọc thủng cache vào DB. Khắc phục bằng **Bloom Filter** hoặc cache giá trị null ngắn hạn.`,
    keyPoints: [
      'Phân biệt Cache-Aside, Write-Through, Write-Behind',
      'Giải thích hiện tượng Cache Stampede và cách xử lý bằng Mutex Lock / XFetch',
      'Giải thích hiện tượng Cache Avalanche và cách xử lý bằng Random TTL Jitter',
      'Nhắc đến Bloom Filter để chặn Cache Penetration',
    ],
    cueKeywords: ['Cache-Aside', 'Cache Stampede & Mutex', 'TTL Jitter / Bloom Filter'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'mid',
    targetRole: 'backend',
  },
  {
    type: 'situational',
    topic: 'situational',
    tags: ['debugging', 'memory_leak', 'production_incident', 'nodejs', 'mid'],
    questionText: 'Node.js production service của bạn bị tăng dần mức sử dụng RAM theo thời gian cho tới khi bị OOM crash. Bạn sẽ tiến hành debug và tìm ra nguyên nhân gốc rễ (Root Cause) như thế nào?',
    answerText: `**Quy trình 5 bước điều tra Memory Leak chuẩn Production:**

1. **Khắc phục tạm thời (Mitigation):**
   - Thiết lập tự động restart qua Process Manager (PM2 / Kubernetes Liveness Probe).
   - Đảm bảo có nhiều instances chạy phía sau Load Balancer để khi 1 instance restart không gây gián đoạn người dùng.

2. **Tái hiện và Thu thập Dữ liệu (Profiling & Snapshot):**
   - Kết nối công cụ APM (Datadog, New Relic) hoặc bật cờ \`--inspect\` trên môi trường Staging/Canary.
   - Chụp **2 bản Heap Snapshots** cách nhau 15-30 phút (khi RAM đang tăng) bằng công cụ \`v8.writeHeapSnapshot()\` hoặc Chrome DevTools.

3. **Phân tích Heap Snapshot (Comparison View):**
   - So sánh 2 bản snapshot trên Chrome DevTools Memory Tab.
   - Lọc theo **Objects Allocated between Snapshot 1 and 2**.
   - Tìm các object có \`Retained Size\` tăng bất thường.

4. **Các nguyên nhân phổ biến nhất trong Node.js:**
   - **Global Caching không giới hạn:** Dùng object/array \`const cache = {}\` làm cache trong RAM mà không có cơ chế giới hạn dung lượng (LRU Cache) và TTL.
   - **Event Listener Leak:** Gọi \`emitter.on('event', fn)\` lặp đi lặp lại ở mỗi request mà không bao giờ \`removeListener\`.
   - **Unclosed Closures:** Biến lớn bị giữ tham chiếu vô tình bên trong hàm callback sống lâu.
   - **Socket / Database Connection Pools:** Quên release connection sau khi query xong.

5. **Sửa lỗi & Thêm Regression Test:**
   - Viết unit/load test với Autocannon / Artillery để verify RAM phẳng (flatline) sau khi tải kết thúc.`,
    keyPoints: [
      'Nêu giải pháp tạm thời đảm bảo SLA (Kubernetes probe, replica)',
      'Trình bày phương pháp chụp và so sánh Heap Snapshots',
      'Liệt kê các nguyên nhân leak phổ biến (Global object cache, EventListener, unreleased DB connection)',
      'Có quy trình load test kiểm chứng sau khi fix',
    ],
    cueKeywords: ['Heap Snapshot Comparison', 'Global Cache Leak', 'Event Listener Leak'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'mid',
    targetRole: 'backend',
  },
  {
    type: 'behavioral',
    topic: 'behavioral',
    tags: ['star_method', 'conflict_resolution', 'code_review', 'mid'],
    questionText: 'Hãy kể lại một lần bạn và đồng nghiệp có bất đồng quan điểm kỹ thuật gay gắt trong một Pull Request (Code Review). Bạn đã xử lý tình huống đó như thế nào?',
    answerText: `**Cấu trúc trả lời theo phương pháp STAR:**

- **Situation (Tình huống):**
  Trong một dự án xây dựng tính năng giỏ hàng, tôi và một bạn đồng nghiệp tranh luận gay gắt trong PR. Bạn muốn lưu toàn bộ giỏ hàng phức tạp vào LocalStorage để tối ưu tốc độ client, trong khi tôi đề xuất lưu trên Server Database kết hợp Redis để đồng bộ đa thiết bị (Web + Mobile).

- **Task (Nhiệm vụ):**
  Cần đưa ra quyết định kiến trúc đúng đắn nhất cho người dùng và sản phẩm mà không làm chậm deadline release và không gây rạn nứt quan hệ đồng nghiệp.

- **Action (Hành động):**
  1. *Chuyển từ tranh luận text sang trao đổi trực tiếp:* Nhận thấy comment qua lại trên GitHub bắt đầu kéo dài, tôi chủ động hẹn bạn 15 phút gọi thoại / gặp trực tiếp.
  2. *Tập trung vào dữ liệu và Trade-offs, không công kích cá nhân:* Tôi vẽ bảng so sánh cụ thể về trải nghiệm người dùng khi đổi thiết bị, nguy cơ mất dữ liệu khi xóa cache trình duyệt, và chi phí server.
  3. *Lắng nghe và tìm giải pháp dung hòa:* Tôi công nhận ưu điểm giảm tải server của bạn, và đề xuất giải pháp hybrid: Lưu draft tạm ở client khi chưa đăng nhập, nhưng đồng bộ lên server ngay khi user authenticate.

- **Result (Kết quả):**
  Cả hai thống nhất phương án hybrid, PR được merge đúng hạn. Tính năng ra mắt không gặp lỗi mất giỏ hàng khi user chuyển từ điện thoại sang máy tính. Quan hệ làm việc giữa chúng tôi gắn kết hơn vì cùng tôn trọng tinh thần đóng góp vì sản phẩm.`,
    keyPoints: [
      'Trình bày đúng cấu trúc STAR (Situation, Task, Action, Result)',
      'Thể hiện thái độ chuyên nghiệp: chuyển sang thảo luận trực tiếp, dựa trên dữ liệu',
      'Có kỹ năng dung hòa (compromise) và tìm giải pháp win-win',
      'Đúc kết kết quả tích cực cho sản phẩm và văn hóa team',
    ],
    cueKeywords: ['STAR Method', 'Data-driven discussion', 'Giải pháp Hybrid Win-Win'],
    defaultTimeLimit: 120,
    difficultyLevel: 'medium',
    experienceLevel: 'mid',
    targetRole: 'general',
  },

  // ==========================================================================
  // LEVEL 5: SENIOR (4 - 7 NĂM KINH NGHIỆM)
  // ==========================================================================
  {
    type: 'technical',
    topic: 'system_design',
    tags: ['system_design', 'idempotency', 'payment_gateway', 'distributed_systems', 'senior'],
    questionText: 'Idempotency Key là gì? Thiết kế cơ chế xử lý giao dịch thanh toán đảm bảo Exactly-once processing dù mạng bị chập chờn hoặc user bấm double-click?',
    answerText: `**1. Vấn đề:** Trong thanh toán, mạng bị timeout giữa client và server hoặc user bấm nút "Thanh toán" 2 lần liên tiếp có thể dẫn đến **Double Charge (trừ tiền 2 lần)**.

**2. Giải pháp: Idempotency Key Pattern:**
Idempotency Key là một mã định danh duy nhất (UUID v4) do Client tạo ra cho mỗi hành động thanh toán và gửi kèm trong Header: \`Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d\`.

\`\`\`
Client                  API Gateway / Server               Redis / DB
  │                              │                              │
  ├─── POST /pay (Key: UUID) ───►│                              │
  │                              ├──── SETNX key (Lock 60s) ───►│ (Acquire Lock)
  │                              │◄─── OK (First Request) ──────┤
  │                              │                              │
  │                              ├── Thực hiện trừ tiền & DB ───┤
  │                              │                              │
  │                              ├── Lưu Response vào Cache ────┤ (Status 200, Body)
  │◄─── 200 OK (Thành công) ─────┤                              │
  │                              │                              │
  ├─── POST /pay (Trùng Key) ───►│                              │
  │                              ├──── Kiểm tra Key đã tồn tại ─►│
  │                              │◄─── Đã có Cache Response ────┤
  │◄─── Trả về Cache Response ───┤ (KHÔNG trừ tiền lần 2)      │
\`\`\`

**3. Chi tiết các bước thực hiện:**
1. **Acquire Atomic Lock (Redis \`SET key processing NX EX 120\`):**
   - Nếu trả về \`OK\`: Đây là request đầu tiên -> Tiến hành gọi cổng thanh toán (Stripe/VNPay) và update database.
   - Nếu trả về \`nil\` (Key đã tồn tại):
     - Nếu status là \`processing\`: Trả về \`409 Conflict\` (Đang xử lý, vui lòng không gửi lại).
     - Nếu status là \`completed\`: Trả về ngay **bản sao Response cũ** đã lưu trong cache mà **không chạy lại business logic**.
2. **Database Unique Constraint:** Bảng \`Transactions\` có ràng buộc \`UNIQUE(idempotency_key)\` làm chốt chặn cuối cùng ở tầng DB.`,
    keyPoints: [
      'Định nghĩa tính chất Idempotent (gọi n lần kết quả trạng thái hệ thống như 1 lần)',
      'Trình bày quy trình dùng Redis SETNX làm distributed lock',
      'Xử lý 3 trạng thái của key (New, Processing -> 409, Completed -> Cached response)',
      'Kết hợp Database Unique Constraint làm chốt chặn an toàn cuối cùng',
    ],
    cueKeywords: ['Idempotency-Key UUID', 'Redis SETNX Mutex', 'Cached Response'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'senior',
    targetRole: 'backend',
  },
  {
    type: 'technical',
    topic: 'system_design',
    tags: ['system_design', 'rate_limiting', 'redis', 'sliding_window', 'senior'],
    questionText: 'Thiết kế hệ thống Distributed Rate Limiter chịu tải hàng trăm nghìn RPS. So sánh Token Bucket và Sliding Window Counter?',
    answerText: `**1. So sánh 2 thuật toán phổ biến nhất:**

| Tiêu chí | Token Bucket | Sliding Window Counter (Redis Sorted Set) |
|---|---|---|
| Nguyên lý | Nạp token đều đặn vào bucket dung lượng $B$, mỗi request tiêu thụ 1 token | Lưu timestamp của request vào Sorted Set (ZSET), đếm số phần tử trong khung $[now - window, now]$ |
| Khả năng chịu Burst | Rất tốt (cho phép burst tối đa bằng dung lượng $B$) | Nghiêm ngặt theo khung thời gian trượt |
| Chi phí bộ nhớ | Rất thấp ($O(1)$ - chỉ lưu số lượng token và lastUpdated) | Cao hơn ($O(N)$ phần tử trong 1 window) |
| Ứng dụng | AWS API Gateway, Nginx, Stripe rate limiter | Giới hạn OTP SMS, ngăn spam API nhạy cảm |

**2. Triển khai Distributed Rate Limiter với Redis Lua Script:**
Để tránh race condition giữa nhiều node API server, toàn bộ logic kiểm tra và trừ token phải được đóng gói trong **Redis Lua Script** (thực thi atomic):

\`\`\`lua
-- Sliding Window Counter Lua Script
local key = KEYS[1]
local now = tonumber(ARGV[1])
local window = tonumber(ARGV[2])
local limit = tonumber(ARGV[3])

local clearBefore = now - window
redis.call('ZREMRANGEBYSCORE', key, 0, clearBefore)
local currentRequests = redis.call('ZCARD', key)

if currentRequests < limit then
    redis.call('ZADD', key, now, now)
    redis.call('EXPIRE', key, math.ceil(window / 1000))
    return 1 -- Allowed
else
    return 0 -- Rejected (429 Too Many Requests)
end
\`\`\``,
    keyPoints: [
      'So sánh chi tiết Token Bucket vs Sliding Window Counter',
      'Nhấn mạnh việc dùng Redis Lua Script để đảm bảo tính nguyên tử (Atomicity)',
      'Nêu mã lỗi chuẩn 429 Too Many Requests kèm Retry-After header',
      'Đề xuất vị trí đặt Rate Limiter (API Gateway / Envoy proxy) trước khi vào backend core',
    ],
    cueKeywords: ['Token Bucket vs Sliding Window', 'Redis Lua Script (Atomic)', '429 Rate Limit'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'senior',
    targetRole: 'backend',
  },
  {
    type: 'technical',
    topic: 'system_design',
    tags: ['system_design', 'microservices', 'saga_pattern', 'distributed_transactions', 'senior'],
    questionText: 'Trong kiến trúc Microservices, làm thế nào để đảm bảo tính nhất quán dữ liệu qua nhiều service mà không dùng 2PC (Two-Phase Commit)? Giải thích Saga Pattern.',
    answerText: `**Vấn đề:** Trong Microservices theo mô hình Database-per-service, không thể dùng ACID transaction của DB truyền thống. Two-Phase Commit (2PC) bị coi là anti-pattern vì gây blocking, giảm throughput và tạo điểm lỗi đơn (SPOF).

**Giải pháp: SAGA Pattern:**
Saga chia một transaction phân tán lớn thành một chuỗi các **Local Transactions** tại từng service. Mỗi service cập nhật DB riêng của mình. Nếu một bước bị lỗi, Saga sẽ kích hoạt các **Compensating Transactions (Giao dịch bù trừ)** để rollback ngược lại các bước trước đó.

\`\`\`
Thành công: [Order Service] ──► [Payment Service] ──► [Inventory Service]
                   │                     │                     │
Khi lỗi:           │◄── Cancel Order ────┴── Refund Money ◄────┘ (Hết hàng!)
\`\`\`

**2 cách điều phối Saga:**
1. **Choreography (Hướng sự kiện - Event-driven):**
   - Các service giao tiếp qua Message Broker (Kafka/RabbitMQ) bằng các event (OrderCreated -> PaymentProcessed -> InventoryReserved).
   - *Ưu điểm:* Loose coupling, phù hợp quy trình đơn giản (2-4 bước).
   - *Nhược điểm:* Khó theo dõi luồng dữ liệu khi hệ thống phình to.

2. **Orchestration (Bộ điều phối trung tâm):**
   - Một service trung tâm (Saga Orchestrator như Temporal / Camunda) gửi command trực tiếp tới từng service và lắng nghe reply.
   - *Ưu điểm:* Dễ quản lý luồng phức tạp, dễ theo dõi trạng thái, dễ xử lý timeout.`,
    keyPoints: [
      'Giải thích lý do 2PC không phù hợp trong Microservices (blocking, low throughput)',
      'Định nghĩa Saga Pattern và cơ chế Compensating Transactions (giao dịch bù trừ)',
      'Phân biệt Choreography (Event-based) vs Orchestration (Central Controller)',
      'Nhắc đến tính chất Eventual Consistency (nhất quán cuối cùng)',
    ],
    cueKeywords: ['Compensating Transaction', 'Choreography vs Orchestration', 'Eventual Consistency'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'senior',
    targetRole: 'backend',
  },
  {
    type: 'technical',
    topic: 'system_design',
    tags: ['database', 'sharding', 'partitioning', 'scalability', 'senior'],
    questionText: 'Database Sharding khác Partitioning như thế nào? Thiết kế Sharding Key cần lưu ý những vấn đề gì (Hotspot, Cross-shard queries)?',
    answerText: `**1. Phân biệt Sharding vs Partitioning:**
- **Table Partitioning (Phân vùng nội bộ):** Chia một bảng lớn thành nhiều bảng con vật lý nhưng vẫn nằm trên **cùng 1 Database Server** (ví dụ chia theo \`created_at\` theo từng tháng).
- **Database Sharding (Phân mảnh ngang phân tán):** Chia dữ liệu của một bảng ra **nhiều Database Server độc lập vật lý** khác nhau, mỗi server (shard) lưu một phần dữ liệu.

**2. Tiêu chí chọn Sharding Key:**
- **Độ phân tán cao (High Cardinality):** Dữ liệu phải được chia đều giữa các shard, tránh **Hotspotting** (1 shard gánh 80% traffic trong khi các shard khác nhàn rỗi).
- **Tránh Cross-Shard Queries:** Sharding key lý tưởng gom các dữ liệu hay query chung vào cùng 1 shard (ví dụ: Shard theo \`tenant_id\` cho ứng dụng B2B SaaS).

**3. Các thách thức lớn khi triển khai Sharding:**
- **Cross-Shard Join:** Không thể JOIN giữa 2 bảng nằm trên 2 shard khác nhau (phải xử lý gộp ở tầng Application hoặc phi chuẩn hóa denormalize dữ liệu).
- **Distributed Transactions:** Cần cơ chế Saga phức tạp nếu giao dịch đụng chạm nhiều shard.
- **Resharding:** Khi hệ thống tăng từ 4 shards lên 8 shards, cần dùng thuật toán **Consistent Hashing** để giảm thiểu việc di chuyển dữ liệu giữa các node.`,
    keyPoints: [
      'Phân biệt rõ Partitioning (cùng server) vs Sharding (nhiều server vật lý)',
      'Tiêu chí chọn Sharding Key (High Cardinality, tránh Hotspotting)',
      'Các thách thức: Cross-shard join, Distributed transaction, Resharding',
      'Ứng dụng thuật toán Consistent Hashing khi scale shard',
    ],
    cueKeywords: ['Consistent Hashing', 'Hotspotting', 'Cross-shard join'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'senior',
    targetRole: 'backend',
  },
  {
    type: 'technical',
    topic: 'system_design',
    tags: ['system_design', 'resilience', 'circuit_breaker', 'high_availability', 'senior'],
    questionText: 'Circuit Breaker Pattern hoạt động như thế nào trong hệ sinh thái Microservices? Khi nào nên áp dụng Fallback và Exponential Backoff with Jitter?',
    answerText: `**1. Vấn đề Cascading Failure:**
Khi Service B gặp sự cố (chậm/lỗi), Service A gọi Service B liên tục -> Hàng nghìn threads của Service A bị block chờ timeout -> Cạn kiệt connection pool -> Service A sập theo dây chuyền.

**2. Cơ chế 3 trạng thái của Circuit Breaker:**
\`\`\`
        ┌────────────────────────────────────────────────────────┐
        │                                                        │
        ▼                                                        │
   [ CLOSED ] ── (Tỷ lệ lỗi > 50%) ──► [ OPEN ]                  │
   (Bình thường)                       (Chặn toàn bộ request,    │
        ▲                               trả lỗi ngay / Fallback) │
        │                                       │                │
        │                                (Sau Timeout 30s)       │
        │                                       │                │
        │                                       ▼                │
        └─── (Test vài request thành công) ── [ HALF-OPEN ] ─────┘
                                             (Nếu vẫn lỗi -> OPEN lại)
\`\`\`

**3. Kỹ thuật bổ trợ:**
- **Fallback (Graceful Degradation):** Khi Circuit Breaker ở trạng thái OPEN, trả về dữ liệu mặc định hoặc cache cũ (ví dụ: Trang gợi ý sản phẩm không load được AI thì trả về Top 10 sản phẩm bán chạy tĩnh).
- **Exponential Backoff with Jitter:**
  - Retry giãn cách theo cấp số nhân: $1s, 2s, 4s, 8s...$
  - Thêm nhiễu ngẫu nhiên (**Jitter**) để ngăn hàng triệu client retry cùng một giây gây sập server vừa hồi phục.`,
    keyPoints: [
      'Giải thích nguy cơ Cascading Failure làm sập toàn bộ hệ thống',
      'Trình bày 3 trạng thái: Closed, Open, Half-Open',
      'Nêu giải pháp Fallback để Graceful Degradation',
      'Giải thích Exponential Backoff kèm Jitter để tránh Thundering Herd khi retry',
    ],
    cueKeywords: ['Closed / Open / Half-Open', 'Graceful Degradation', 'Exponential Backoff + Jitter'],
    defaultTimeLimit: 120,
    difficultyLevel: 'hard',
    experienceLevel: 'senior',
    targetRole: 'backend',
  },
  {
    type: 'situational',
    topic: 'situational',
    tags: ['incident_response', 'high_pressure', 'database_crash', 'senior'],
    questionText: 'Trong đợt Flash Sale 11/11, hệ thống đột ngột bị sập, CPU Database chạm 100%, hàng nghìn đơn hàng đang bị nghẽn. Với vai trò Senior/Lead Engineer on-call, bạn xử lý sự cố này theo quy trình nào?',
    answerText: `**Quy trình Incident Management 4 giai đoạn chuẩn Enterprise:**

**1. Triage & Ổn định khẩn cấp (First 5-10 minutes):**
- **Bật chế độ cứu hộ (Shed Load / Degraded Mode):** Kích hoạt Rate Limiting ở Cloudflare / API Gateway, tạm thời chặn các request không thiết yếu (xem lịch sử, review sản phẩm, push notification).
- **Bật Queue / Virtual Waiting Room:** Đưa user vào hàng chờ để điều tiết lưu lượng vào backend ở mức chịu tải an toàn.
- **Tăng tài nguyên khẩn cấp:** Scale up compute DB instance hoặc thêm Read Replicas nếu hỗ trợ auto-scaling.

**2. Cô lập nguyên nhân gốc (Root Cause Isolation):**
- Kiểm tra \`pg_stat_activity\` (Postgres) hoặc Slow Query Log để tìm câu truy vấn đang chiếm khóa (Lock contention) hoặc full table scan.
- Kill các câu query chạy quá lâu làm nghẽn connection pool: \`SELECT pg_terminate_backend(pid)\`.

**3. Khôi phục dịch vụ theo từng bậc (Recovery):**
- Mở dần lưu lượng qua API Gateway (10% -> 50% -> 100%) và quan sát biểu đồ CPU/RAM/Latencies trên Grafana/Datadog.

**4. Post-Mortem (Hậu kỳ sự cố không đổ lỗi - Blameless):**
- Tổ chức buổi họp Post-Mortem phân tích timeline sự cố.
- Xác định Action Items: Thêm index cho slow query, cấu hình Connection Pooling (PgBouncer), tối ưu cache layer trước đợt sale tiếp theo.`,
    keyPoints: [
      'Ưu tiên hàng đầu là ổn định hệ thống (Shed load, Virtual waiting room, Degraded mode)',
      'Quy trình kill slow queries và giải phóng connection pool',
      'Mở lại lưu lượng có kiểm soát theo từng bậc',
      'Tổ chức Blameless Post-Mortem và lên Action Items phòng ngừa tái diễn',
    ],
    cueKeywords: ['Shed Load / Degraded Mode', 'Kill slow queries', 'Blameless Post-Mortem'],
    defaultTimeLimit: 180,
    difficultyLevel: 'hard',
    experienceLevel: 'senior',
    targetRole: 'fullstack',
  },
  {
    type: 'behavioral',
    topic: 'behavioral',
    tags: ['star_method', 'mentorship', 'leadership', 'senior'],
    questionText: 'Hãy kể về một lần bạn dẫn dắt (mentor) một kỹ sư Junior đang gặp khó khăn trong công việc vươn lên trở thành một thành viên đóng góp hiệu quả trong team?',
    answerText: `**Trả lời theo cấu trúc STAR:**

- **Situation:** Khi tôi làm Senior tại công ty, team tiếp nhận một bạn Junior mới. Sau 2 tháng probation, bạn thường xuyên trễ deadline, code gặp nhiều bug cơ bản trong PR và bạn trở nên e dè, ngại giao tiếp trong các buổi Daily Standup.

- **Task:** Với vai trò mentor, mục tiêu của tôi là giúp bạn lấy lại sự tự tin, cải thiện kỹ năng kỹ thuật và đạt tiêu chuẩn chất lượng của team mà không làm bạn cảm thấy bị áp lực quá mức.

- **Action:**
  1. *1-on-1 lắng nghe chân thành:* Tôi mời bạn đi cafe trò chuyện, lắng nghe khó khăn của bạn (bạn chia sẻ bị ngợp trước codebase microservices quá lớn và sợ hỏi nhiều sẽ bị đánh giá kém).
  2. *Chia nhỏ mục tiêu (Milestones):* Tôi cùng bạn chia nhỏ các task phức tạp thành các sub-tasks rõ ràng với acceptance criteria chi tiết.
  3. *Pair-Programming định kỳ:* Mỗi tuần dành 2 buổi (mỗi buổi 1 tiếng) để Pair Programming, hướng dẫn bạn tư duy phân tích bài toán, kỹ năng debug và viết Unit Test.
  4. *Tạo môi trường an toàn (Psychological Safety):* Khuyến khích bạn đặt câu hỏi công khai trên Slack team và ghi nhận công khai các đóng góp tích cực của bạn trong Sprint Review.

- **Result:** Sau 3 tháng, bạn đã có thể độc lập nhận và hoàn thành các task mức độ trung bình mà không cần người kèm sát, tỷ lệ bug trong PR giảm 60%. Sau 1 năm, bạn chính thức được promote lên Mid-level Engineer.`,
    keyPoints: [
      'Thể hiện kỹ năng thấu cảm và lắng nghe (Active Listening / 1-on-1)',
      'Hành động cụ thể: Pair Programming, chia nhỏ task, hướng dẫn test',
      'Xây dựng môi trường an toàn tâm lý (Psychological Safety)',
      'Kết quả đo lường được: giảm bug, độc lập làm việc, được thăng cấp',
    ],
    cueKeywords: ['1-on-1 Mentorship', 'Pair Programming', 'Psychological Safety'],
    defaultTimeLimit: 120,
    difficultyLevel: 'medium',
    experienceLevel: 'senior',
    targetRole: 'general',
  },

  // ==========================================================================
  // LEVEL 6: LEAD / PRINCIPAL / ENGINEERING MANAGER (7+ NĂM KINH NGHIỆM)
  // ==========================================================================
  {
    type: 'technical',
    topic: 'system_design',
    tags: ['tech_strategy', 'monolith_vs_microservices', 'architecture', 'lead'],
    questionText: 'Khi nào bạn quyết định KHÔNG NÊN chuyển đổi từ Monolith sang Microservices? Tiêu chí đánh giá một kiến trúc Modular Monolith là gì?',
    answerText: `**1. Khi nào KHÔNG NÊN chuyển sang Microservices (Microservices Anti-patterns):**
- **Quy mô team nhỏ (< 15-20 engineers):** Chi phí vận hành (DevOps, CI/CD, Observability, Distributed Tracing, Service Mesh) sẽ "ăn mòn" 50%+ thời gian phát triển sản phẩm của team.
- **Domain chưa ổn định (Unclear Bounded Contexts):** Nếu ranh giới nghiệp vụ liên tục thay đổi, việc tách microservices sai sẽ dẫn đến **Distributed Monolith** (vừa chịu chi phí mạng của microservices, vừa bị dính chặt coupling như monolith).
- **Traffic và dữ liệu chưa chạm giới hạn:** Một Monolith tối ưu tốt trên server hiện đại có thể xử lý hàng chục nghìn RPS dễ dàng.

**2. Kiến trúc Modular Monolith (Lựa chọn tối ưu giai đoạn chuyển tiếp):**
- **Định nghĩa:** Toàn bộ code chạy trong cùng một tiến trình (Single Deployment Unit), nhưng được phân chia thành các **Modules nghiệp vụ độc lập nghiêm ngặt**.
- **Quy tắc cốt lõi:**
  - Mỗi module sở hữu schema dữ liệu riêng (không query trộm DB của module khác).
  - Giao tiếp giữa các module chỉ thông qua Public Interfaces / In-memory Event Bus.
  - Khi cần scale một module cụ thể, chỉ cần "bốc" module đó ra thành microservice độc lập trong 1-2 ngày mà không cần đập đi xây lại toàn bộ codebase.`,
    keyPoints: [
      'Chỉ ra nguy cơ của Distributed Monolith khi chia sai bounded context',
      'Đánh giá chi phí vận hành (Operational Overhead) so với quy mô team',
      'Trình bày rõ ưu điểm và nguyên tắc thiết kế của Modular Monolith',
      'Đưa ra lộ trình chuyển đổi thực tế dựa trên nhu cầu kinh doanh',
    ],
    cueKeywords: ['Distributed Monolith', 'Modular Monolith', 'Bounded Contexts'],
    defaultTimeLimit: 180,
    difficultyLevel: 'hard',
    experienceLevel: 'lead',
    targetRole: 'fullstack',
  },
  {
    type: 'technical',
    topic: 'system_design',
    tags: ['dora_metrics', 'engineering_management', 'kpi', 'devops', 'lead'],
    questionText: 'DORA Metrics là gì? Bạn sử dụng 4 chỉ số DORA như thế nào để đo lường và cải thiện hiệu suất của tổ chức kỹ thuật?',
    answerText: `**DORA Metrics (Bộ 4 chỉ số vàng của DevOps Research & Assessment):**

**1. Deployment Frequency (Tần suất triển khai):**
- *Ý nghĩa:* Đo lường tốc độ đưa giá trị đến tay người dùng.
- *Mục tiêu Elite:* Triển khai nhiều lần mỗi ngày (On-demand).
- *Cách cải thiện:* Tự động hóa CI/CD, chia nhỏ PR (<200 dòng), dùng Feature Flags (LaunchDarkly/PostHog) để decouple deploy và release.

**2. Lead Time for Changes (Thời gian từ khi commit code đến khi chạy trên Production):**
- *Ý nghĩa:* Đo lường hiệu quả của quy trình kiểm thử và review code.
- *Mục tiêu Elite:* < 1 giờ.
- *Cách cải thiện:* Tối ưu thời gian chạy test suite song song, chuẩn hóa SLA review PR trong team.

**3. Change Failure Rate (Tỷ lệ triển khai gây lỗi trên Production):**
- *Ý nghĩa:* Đo lường chất lượng của code trước khi release.
- *Mục tiêu Elite:* 0% - 15%.
- *Cách cải thiện:* Tăng độ bao phủ Automated E2E/Integration tests, triển khai Canary Releases để phát hiện lỗi sớm trên tập nhỏ người dùng.

**4. Mean Time to Recovery (MTTR - Thời gian trung bình khôi phục sau sự cố):**
- *Ý nghĩa:* Đo lường độ nhạy bén và khả năng xử lý sự cố.
- *Mục tiêu Elite:* < 1 giờ.
- *Cách cải thiện:* One-click Rollback tự động, còi báo động Alerting chuẩn xác qua PagerDuty/Slack, Runbooks xử lý sự cố có sẵn.`,
    keyPoints: [
      'Liệt kê chính xác 4 chỉ số DORA: Deployment Frequency, Lead Time, Change Failure Rate, MTTR',
      'Phân loại theo 2 nhóm: Tốc độ (Velocity) và Độ ổn định (Stability)',
      'Nêu các hành động kỹ thuật cụ thể để cải thiện từng chỉ số (Feature flags, Canary, Automated testing)',
      'Sử dụng dữ liệu DORA để tối ưu quy trình mà không tạo áp lực tiêu cực lên team',
    ],
    cueKeywords: ['DORA 4 Metrics', 'Velocity vs Stability', 'Canary & One-click Rollback'],
    defaultTimeLimit: 180,
    difficultyLevel: 'hard',
    experienceLevel: 'lead',
    targetRole: 'devops',
  },
  {
    type: 'technical',
    topic: 'system_design',
    tags: ['disaster_recovery', 'rto_rpo', 'cloud_architecture', 'lead'],
    questionText: 'Phân biệt RTO và RPO trong Disaster Recovery. Thiết kế chiến lược phục hồi thảm họa Multi-Region Active-Passive vs Active-Active?',
    answerText: `**1. Định nghĩa RTO và RPO:**
- **RTO (Recovery Time Objective):** Thời gian tối đa cho phép hệ thống bị gián đoạn (Downtime) cho tới khi khôi phục hoạt động bình thường.
- **RPO (Recovery Point Objective):** Lượng dữ liệu tối đa chấp nhận bị mất mát (đo bằng thời gian, ví dụ mất 15 phút dữ liệu gần nhất) khi thảm họa xảy ra.

**2. Các chiến lược Disaster Recovery theo chi phí và RTO/RPO:**
\`\`\`
Chi phí thấp, RTO/RPO cao ──────────────────────────────► Chi phí cao, RTO/RPO gần bằng 0
[ Backup & Restore ]  ►  [ Pilot Light ]  ►  [ Warm Standby ]  ►  [ Active-Active Multi-Region ]
\`\`\`

- **Pilot Light / Warm Standby (Active-Passive):**
  - Region chính (Primary) xử lý 100% traffic.
  - Region phụ (Secondary) duy trì database replica được replicate liên tục và một tập hợp server nhỏ tối thiểu.
  - Khi Region chính sập, Route53 Healthcheck tự động chuyển hướng traffic sang Region phụ và scale up server trong 5-10 phút.
  - *Đánh giá:* Chi phí hợp lý, RTO ~5-15 phút, RPO ~vài giây (độ trễ replication).

- **Multi-Region Active-Active:**
  - Cả 2 Region đồng thời nhận traffic người dùng (định tuyến theo Geolocation / Latency).
  - Đòi hỏi công nghệ **Multi-Region Distributed Database** (như CockroachDB, AWS Aurora Global DB, Google Spanner) xử lý xung đột ghi (Conflict Resolution).
  - *Đánh giá:* RTO ~0, RPO ~0, nhưng chi phí hạ tầng và độ phức tạp kỹ thuật cực kỳ cao.`,
    keyPoints: [
      'Phân biệt rõ ràng RTO (thời gian chết chấp nhận) vs RPO (lượng dữ liệu mất mát chấp nhận)',
      'Trình bày phổ 4 cấp độ DR: Backup, Pilot Light, Warm Standby, Active-Active',
      'Phân tích ưu nhược điểm kỹ thuật và chi phí của Active-Passive vs Active-Active',
      'Đề xuất chiến lược phù hợp với ngân sách và SLA cam kết với khách hàng',
    ],
    cueKeywords: ['RTO vs RPO', 'Pilot Light / Warm Standby', 'Multi-Region Active-Active'],
    defaultTimeLimit: 180,
    difficultyLevel: 'hard',
    experienceLevel: 'lead',
    targetRole: 'devops',
  },
  {
    type: 'situational',
    topic: 'situational',
    tags: ['performance_management', 'people_management', 'leadership', 'lead'],
    questionText: 'Một Senior Engineer trong team của bạn gần đây có dấu hiệu giảm sút hiệu suất rõ rệt, thường xuyên chậm trễ cam kết và làm ảnh hưởng tới tinh thần các thành viên khác. Bạn sẽ xử lý tình huống này như thế nào?',
    answerText: `**Quy trình 4 bước xử lý Underperformance theo phong cách Empathy-First & Data-Driven:**

**1. Thu thập dữ liệu khách quan (Data Gathering):**
- Tránh phán xét dựa trên cảm tính. Chuẩn bị các dữ liệu cụ thể: các task bị trễ trong sprint, PR feedback bị tồn đọng, các cam kết trong sprint planning không đạt được.

**2. Buổi họp 1-on-1 riêng tư & Cởi mở (Root Cause Exploration):**
- Mở đầu bằng sự quan tâm chân thành: *"Tôi nhận thấy trong 3 sprint gần đây bạn có vẻ gặp khó khăn với các cam kết. Mọi thứ trong công việc và cuộc sống của bạn vẫn ổn chứ?"*
- Tìm hiểu nguyên nhân thực sự:
  - *Vấn đề cá nhân / Sức khỏe / Gia đình?* -> Tạo điều kiện nghỉ phép hoặc linh hoạt giờ làm.
  - *Bị Burnout / Mất động lực vì làm mãi task nhàm chán?* -> Thảo luận phân bổ lại dự án phù hợp với career path.
  - *Bất đồng ngầm với định hướng kỹ thuật của team?* -> Tạo không gian lắng nghe và gỡ bỏ khúc mắc.

**3. Thiết lập Thỏa thuận Cải thiện Rõ ràng (Action Plan & Clear Expectations):**
- Đặt ra các mục tiêu cụ thể, đo lường được (SMART goals) cho 4-6 tuần tiếp theo.
- Lên lịch check-in 1-on-1 hàng tuần để phản hồi liên tục, không để đến cuối quý mới đánh giá.

**4. Đưa ra quyết định dứt khoát nếu không cải thiện:**
- Nếu sau quá trình hỗ trợ tận tình mà kỹ sư vẫn không đạt cam kết tối thiểu, tiến hành quy trình chính thức (Performance Improvement Plan - PIP) phối hợp cùng HR để đảm bảo tính công bằng và bảo vệ văn hóa chung của toàn đội ngũ.`,
    keyPoints: [
      'Thu thập dữ liệu khách quan trước khi trao đổi',
      'Tiếp cận với sự thấu cảm (Empathy-First) để tìm hiểu nguyên nhân gốc rễ (Burnout, cá nhân, bất đồng)',
      'Lập kế hoạch cải thiện rõ ràng với mục tiêu SMART và check-in định kỳ',
      'Quyết đoán thực hiện quy trình bảo vệ hiệu suất chung của tổ chức',
    ],
    cueKeywords: ['Empathy-First', 'Data-driven feedback', 'SMART Action Plan'],
    defaultTimeLimit: 180,
    difficultyLevel: 'hard',
    experienceLevel: 'lead',
    targetRole: 'general',
  },
  {
    type: 'brainteaser',
    topic: 'brainteaser',
    tags: ['fermi_estimation', 'brainteaser', 'system_estimation', 'big_tech', 'lead'],
    questionText: 'Ước lượng (Fermi Estimation): Hệ thống video ngắn (tương tự TikTok / YouTube Shorts) với 10 triệu người dùng hoạt động hàng ngày (DAU) sẽ cần bao nhiêu dung lượng lưu trữ (Storage) và băng thông mạng (Network Bandwidth) mỗi ngày?',
    answerText: `**Khung tư duy ước lượng theo phương pháp Fermi (Top-down approach):**

**1. Các giả định cơ bản (Assumptions):**
- **DAU:** 10 triệu người dùng/ngày.
- **Tỷ lệ người sáng tạo nội dung (Creators):** ~2% DAU upload video = $10M \\times 2\\% = 200,000$ videos mới/ngày.
- **Thời lượng video trung bình:** 30 giây.
- **Dung lượng video trung bình sau khi nén (1080p, H.264):** ~10 MB / video.
- **Thời gian xem trung bình của mỗi user:** 30 phút/ngày (tương đương xem ~60 videos/user/ngày).

**2. Tính toán Dung lượng lưu trữ (Storage per Day):**
$$\\text{Dung lượng gốc} = 200,000 \\text{ videos} \\times 10 \\text{ MB} = 2,000,000 \\text{ MB} = 2 \\text{ TB/ngày}$$
- Video được encode thành nhiều độ phân giải (360p, 720p, 1080p) + Replicas (x3) cho Disaster Recovery:
$$\\text{Tổng dung lượng lưu trữ cần thiết} = 2 \\text{ TB} \\times 3 \\times 2 \\approx \\mathbf{12 \\text{ TB/ngày}}$$
- Một năm hệ thống cần: $12 \\text{ TB} \\times 365 \\approx \\mathbf{4.38 \\text{ PB/năm}}$.

**3. Tính toán Băng thông mạng (Egress Bandwidth / CDN):**
- Tổng dung lượng video người dùng xem mỗi ngày:
$$\\text{Total Egress} = 10,000,000 \\text{ DAU} \\times 60 \\text{ videos} \\times 10 \\text{ MB} = 6,000,000,000 \\text{ MB} = 6 \\text{ PB/ngày}$$
- Chuyển đổi sang Băng thông trung bình (Gigabits per second):
$$\\text{Bandwidth (Gbps)} = \\frac{6 \\text{ PB} \\times 8 \\text{ Pbits}}{86,400 \\text{ giây}} = \\frac{48,000,000 \\text{ Gbits}}{86,400} \\approx \\mathbf{555 \\text{ Gbps}}$$
- Tính hệ số Peak Traffic (giờ cao điểm buổi tối $\\times 2$): $\\approx \\mathbf{1.1 \\text{ Tbps}}$.

**4. Kết luận kiến trúc:**
Cần phân phối qua mạng lưới CDN toàn cầu (Edge Cache) để giảm tải 95%+ egress trực tiếp vào Origin Server.`,
    keyPoints: [
      'Trình bày rõ ràng các giả định hợp lý (DAU, creator ratio, video size, watch time)',
      'Tính toán chính xác Storage (tính cả encoding đa độ phân giải và replica factor)',
      'Tính toán chính xác Network Egress và chuyển đổi sang Gbps / Peak traffic',
      'Đưa ra giải pháp kiến trúc CDN Edge Caching dựa trên kết quả tính toán',
    ],
    cueKeywords: ['Fermi Estimation', 'Storage (PB/year)', 'Peak Bandwidth (Tbps) & CDN'],
    defaultTimeLimit: 180,
    difficultyLevel: 'hard',
    experienceLevel: 'lead',
    targetRole: 'fullstack',
  },
]

// ============================================================================
// MAIN SEED EXECUTION
// ============================================================================

async function main() {
  console.log('🌱 Bắt đầu nạp ngân hàng câu hỏi đa cấp bậc vào Database...')
  let createdCount = 0
  let updatedCount = 0

  for (const q of questions) {
    const existing = await prisma.question.findFirst({
      where: { questionText: q.questionText },
    })

    if (!existing) {
      await prisma.question.create({
        data: {
          type: q.type,
          topic: q.topic,
          tags: q.tags,
          questionText: q.questionText,
          answerText: q.answerText,
          keyPoints: q.keyPoints,
          cueKeywords: q.cueKeywords,
          defaultTimeLimit: q.defaultTimeLimit,
          difficultyLevel: q.difficultyLevel,
          experienceLevel: q.experienceLevel,
          targetRole: q.targetRole,
          isDefault: true,
        },
      })
      createdCount++
    } else {
      await prisma.question.update({
        where: { id: existing.id },
        data: {
          type: q.type,
          topic: q.topic,
          tags: q.tags,
          answerText: q.answerText,
          keyPoints: q.keyPoints,
          cueKeywords: q.cueKeywords,
          defaultTimeLimit: q.defaultTimeLimit,
          difficultyLevel: q.difficultyLevel,
          experienceLevel: q.experienceLevel,
          targetRole: q.targetRole,
          isDefault: true,
        },
      })
      updatedCount++
    }
  }

  console.log(`✅ Hoàn tất Seeding: ${createdCount} câu hỏi mới tạo, ${updatedCount} câu hỏi đã được cập nhật metadata.`)
  const total = await prisma.question.count()
  console.log(`📊 Tổng số câu hỏi hiện có trong Database: ${total}`)
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed dữ liệu:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })