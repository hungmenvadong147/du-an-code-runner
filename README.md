# 🎓 E-Learning Platform với Code Runner

Ứng dụng web e-learning mini tích hợp code runner, cho phép học viên học lập trình và chạy code trực tiếp trên trình duyệt.

## ✨ Tính năng

- 📚 **Quản lý bài học**: Danh sách bài học với nội dung chi tiết
- 💻 **Code Editor**: Monaco Editor (giống VS Code) hỗ trợ JavaScript, Python, C++
- ▶️ **Code Runner**: Chạy code trực tiếp qua Judge0 API
- ✅ **Hệ thống chấm bài**: Tự động chấm với test cases
- 📊 **Theo dõi tiến trình**: 
  - Hiển thị trạng thái bài học (chưa học / đang học / hoàn thành)
  - Progress bar với % hoàn thành
  - Thống kê chi tiết trong sidebar
  - Tự động cập nhật khi hoàn thành bài
- 💾 **Auto-save code**: Tự động lưu code sau 2 giây (debounced)
- 🌙 **Dark Mode**: Chuyển đổi giao diện sáng/tối
- 📱 **Responsive**: Giao diện thân thiện trên mọi thiết bị

## 🛠️ Công nghệ sử dụng

### Frontend
- React 18 + TypeScript
- Vite (build tool)
- TailwindCSS (styling)
- Monaco Editor (code editor)
- Axios (HTTP client)

### Backend
- Node.js + Express
- TypeScript
- Judge0 API (code execution)
- CORS enabled

## 📋 Yêu cầu hệ thống

- Node.js >= 16.x
- npm hoặc yarn
- Judge0 API key (hoặc self-hosted Judge0)

## 🚀 Cài đặt và chạy

### 1. Clone repository

```bash
git clone <repository-url>
cd elearning-platform
```

### 2. Cài đặt Frontend

```bash
cd frontend
npm install
```

### 3. Cài đặt Backend

```bash
cd backend
npm install
```

### 4. Cấu hình Judge0 API

#### Option 1: Sử dụng Judge0 qua RapidAPI (Khuyến nghị cho development)

1. Đăng ký tài khoản tại [RapidAPI](https://rapidapi.com/)
2. Subscribe Judge0 CE: https://rapidapi.com/judge0-official/api/judge0-ce
3. Copy API Key

#### Option 2: Self-host Judge0 (Cho production)

```bash
# Clone Judge0
git clone https://github.com/judge0/judge0.git
cd judge0

# Chạy với Docker
docker-compose up -d
```

### 5. Tạo file .env cho Backend

```bash
cd backend
cp .env.example .env
```

Chỉnh sửa file `.env`:

```env
PORT=5000

# Nếu dùng RapidAPI
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=your_rapidapi_key_here

# Nếu self-host
# JUDGE0_API_URL=http://localhost:2358
# JUDGE0_API_KEY=
```

### 6. Chạy ứng dụng

#### Chạy Backend (Terminal 1)

```bash
cd backend
npm run dev
```

Backend sẽ chạy tại: http://localhost:5000

#### Chạy Frontend (Terminal 2)

```bash
cd frontend
npm run dev
```

Frontend sẽ chạy tại: http://localhost:3000

### 7. Truy cập ứng dụng

Mở trình duyệt và truy cập: http://localhost:3000

## 📁 Cấu trúc thư mục

```
elearning-platform/
├── frontend/
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Sidebar.tsx
│   │   │   ├── LessonContent.tsx
│   │   │   ├── CodeEditor.tsx
│   │   │   └── Console.tsx
│   │   ├── pages/           # Pages
│   │   │   └── MainPage.tsx
│   │   ├── services/        # API services
│   │   │   └── api.ts
│   │   ├── types/           # TypeScript types
│   │   │   └── index.ts
│   │   ├── constants/       # Constants
│   │   │   └── languages.ts
│   │   ├── data/            # Mock data
│   │   │   └── lessons.ts
│   │   ├── App.tsx
│   │   ├── main.tsx
│   │   └── index.css
│   ├── package.json
│   ├── vite.config.ts
│   └── tailwind.config.js
│
├── backend/
│   ├── src/
│   │   ├── controllers/     # Request handlers
│   │   │   └── code.controller.ts
│   │   ├── services/        # Business logic
│   │   │   └── judge0.service.ts
│   │   ├── routes/          # API routes
│   │   │   └── index.ts
│   │   ├── types/           # TypeScript types
│   │   │   └── index.ts
│   │   ├── data/            # Data storage
│   │   │   └── lessons.ts
│   │   └── server.ts        # Entry point
│   ├── package.json
│   ├── tsconfig.json
│   └── .env.example
│
└── README.md
```

## 🎯 Sử dụng

1. **Chọn bài học**: Click vào bài học trong sidebar bên trái
2. **Đọc đề bài**: Xem nội dung và yêu cầu bài học
3. **Viết code**: Sử dụng Monaco Editor để viết code
4. **Chọn ngôn ngữ**: Chuyển đổi giữa JavaScript, Python, C++
5. **Run Code**: Chạy thử code để xem output
6. **Submit**: Nộp bài để chấm điểm với test cases

## 🔒 Bảo mật

- ✅ Code KHÔNG được thực thi trực tiếp trên server
- ✅ Sử dụng Judge0 API (sandbox environment)
- ✅ Input validation và sanitization
- ✅ Timeout và memory limits
- ✅ CORS configuration

## 📝 API Endpoints

### Backend API

```
GET  /health                      - Health check
GET  /api/lessons                 - Lấy danh sách bài học
GET  /api/lessons/:id             - Lấy chi tiết bài học
POST /api/run                     - Chạy code
POST /api/submit                  - Submit và chấm bài

# Progress Tracking
GET  /api/progress/:userId        - Lấy toàn bộ tiến trình của user
POST /api/progress/update         - Cập nhật tiến trình
GET  /api/progress/:userId/:lessonId - Lấy progress của một bài học
GET  /api/progress/:userId/next-lesson - Lấy bài học tiếp theo
DELETE /api/progress/:userId/reset - Reset progress (test)
```

### POST /api/run

Request body:
```json
{
  "code": "console.log('Hello');",
  "language": "javascript",
  "stdin": ""
}
```

Response:
```json
{
  "stdout": "Hello\n",
  "stderr": "",
  "status": "Accepted",
  "time": "0.1s",
  "memory": "1024 KB"
}
```

### POST /api/submit

Request body:
```json
{
  "code": "console.log('Hello, World!');",
  "language": "javascript",
  "lessonId": "1"
}
```

Response:
```json
{
  "passed": true,
  "totalTests": 3,
  "passedTests": 3,
  "results": [
    {
      "testCase": 1,
      "passed": true,
      "input": "5\n3",
      "expectedOutput": "8",
      "actualOutput": "8"
    }
  ]
}
```

## 🎨 Tùy chỉnh

### Thêm bài học mới

Chỉnh sửa file:
- `frontend/src/data/lessons.ts`
- `backend/src/data/lessons.ts`

### Thêm ngôn ngữ lập trình

1. Cập nhật `frontend/src/constants/languages.ts`
2. Cập nhật `backend/src/types/index.ts` (LANGUAGE_IDS)
3. Thêm example code trong lessons

### Thay đổi theme

Chỉnh sửa `frontend/tailwind.config.js`

## 🐛 Troubleshooting

### Lỗi kết nối Judge0

- Kiểm tra JUDGE0_API_KEY trong file .env
- Kiểm tra quota của RapidAPI account
- Thử sử dụng self-hosted Judge0

### Code không chạy

- Kiểm tra syntax code
- Xem console output để debug
- Kiểm tra network tab trong DevTools

### Port đã được sử dụng

```bash
# Thay đổi port trong file .env (backend)
PORT=5001

# Thay đổi port trong vite.config.ts (frontend)
server: { port: 3001 }
```

## 📚 Tài liệu tham khảo

- [Judge0 Documentation](https://ce.judge0.com/)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [React Documentation](https://react.dev/)
- [Express.js](https://expressjs.com/)
- [TailwindCSS](https://tailwindcss.com/)

## 🤝 Đóng góp

Mọi đóng góp đều được chào đón! Hãy tạo issue hoặc pull request.

## 📄 License

MIT License

## 👨‍💻 Tác giả

Được xây dựng với ❤️ bởi Kiro AI

---

**Lưu ý**: Đây là project demo cho mục đích học tập. Để sử dụng trong production, cần thêm:
- Authentication & Authorization
- Database (PostgreSQL, MongoDB)
- Rate limiting
- Caching
- Monitoring & Logging
- Unit tests & Integration tests
