# 🚀 Hướng dẫn chạy nhanh

## Bước 1: Cài đặt dependencies

### Frontend
```bash
cd frontend
npm install
```

### Backend
```bash
cd backend
npm install
```

## Bước 2: Cấu hình Judge0 API

### Option A: Sử dụng RapidAPI (Dễ nhất - Khuyến nghị)

1. Truy cập: https://rapidapi.com/
2. Đăng ký tài khoản miễn phí
3. Subscribe Judge0 CE: https://rapidapi.com/judge0-official/api/judge0-ce
4. Copy API Key từ RapidAPI

### Option B: Self-host Judge0 (Nâng cao)

```bash
git clone https://github.com/judge0/judge0.git
cd judge0
docker-compose up -d
```

## Bước 3: Tạo file .env

```bash
cd backend
cp .env.example .env
```

Chỉnh sửa file `.env`:

```env
PORT=5000
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=paste_your_api_key_here
```

## Bước 4: Chạy ứng dụng

### Terminal 1 - Backend
```bash
cd backend
npm run dev
```

Đợi thông báo: `🚀 Server running on: http://localhost:5000`

### Terminal 2 - Frontend
```bash
cd frontend
npm run dev
```

Đợi thông báo: `Local: http://localhost:3000`

## Bước 5: Mở trình duyệt

Truy cập: http://localhost:3000

## 🎉 Xong!

Bây giờ bạn có thể:
1. Chọn bài học từ sidebar
2. Viết code trong editor
3. Nhấn "Run Code" để chạy thử
4. Nhấn "Submit" để nộp bài và chấm điểm

## ⚠️ Lưu ý

- Đảm bảo cả backend và frontend đều đang chạy
- Kiểm tra console nếu có lỗi
- Judge0 API có giới hạn request (free tier: 50 requests/day)

## 🐛 Gặp vấn đề?

### Backend không chạy
- Kiểm tra port 5000 có bị chiếm không
- Kiểm tra file .env đã tạo chưa

### Frontend không kết nối được backend
- Kiểm tra backend đã chạy chưa
- Kiểm tra URL trong `frontend/vite.config.ts`

### Code không chạy được
- Kiểm tra JUDGE0_API_KEY trong .env
- Kiểm tra quota RapidAPI
- Xem console log để debug

## 📞 Cần trợ giúp?

Xem file README.md để biết thêm chi tiết!
