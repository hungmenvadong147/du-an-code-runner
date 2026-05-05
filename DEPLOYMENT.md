# 🚀 Hướng dẫn Deploy

## Lỗi đã sửa

✅ **Fixed**: TypeScript error trong `lesson.service.ts`
- Vấn đề: `exampleCode` merge không đảm bảo tất cả fields
- Giải pháp: Sử dụng nullish coalescing operator (`??`) để đảm bảo tất cả fields có giá trị

## Deploy Backend lên Vercel

### Bước 1: Cài đặt Vercel CLI

```bash
npm install -g vercel
```

### Bước 2: Login vào Vercel

```bash
vercel login
```

### Bước 3: Deploy

```bash
# Deploy lần đầu
vercel

# Deploy production
vercel --prod
```

### Bước 4: Cấu hình Environment Variables

Trên Vercel Dashboard, thêm các biến môi trường:

```
PORT=5000
JUDGE0_API_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=your_rapidapi_key_here
NODE_ENV=production
```

## Deploy Frontend

### Option 1: Vercel (Khuyến nghị)

```bash
cd frontend
vercel
```

### Option 2: Netlify

```bash
cd frontend
npm run build
# Upload thư mục dist/ lên Netlify
```

### Option 3: GitHub Pages

```bash
cd frontend
npm run build
# Deploy thư mục dist/
```

## Cấu trúc Deploy

### Khuyến nghị:

1. **Backend**: Deploy lên Vercel/Railway/Render
2. **Frontend**: Deploy lên Vercel/Netlify/GitHub Pages
3. **Cập nhật API URL** trong frontend để trỏ đến backend đã deploy

### Cập nhật API URL trong Frontend

File: `frontend/src/services/api.ts`

```typescript
const API_BASE_URL = process.env.VITE_API_URL || '/api';
```

Tạo file `frontend/.env.production`:

```
VITE_API_URL=https://your-backend-url.vercel.app/api
```

## Alternative: Deploy cả 2 cùng lúc

### Railway (Khuyến nghị cho fullstack)

1. Kết nối GitHub repo với Railway
2. Railway sẽ tự động detect và deploy cả frontend + backend
3. Cấu hình environment variables

### Render

1. Tạo 2 services:
   - Web Service cho backend
   - Static Site cho frontend
2. Cấu hình build commands:
   - Backend: `cd backend && npm install && npm run build`
   - Frontend: `cd frontend && npm install && npm run build`

## Troubleshooting

### Lỗi: "Cannot find module"

Đảm bảo `package.json` có đúng dependencies:

```bash
cd backend
npm install
```

### Lỗi: TypeScript compilation

```bash
cd backend
npm run build
```

Nếu có lỗi, sửa trong code và commit lại.

### Lỗi: Environment variables

Kiểm tra file `.env` hoặc cấu hình trên platform:

```bash
# Local
cp backend/.env.example backend/.env
# Edit và thêm JUDGE0_API_KEY
```

## Monitoring

Sau khi deploy, kiểm tra:

1. **Health check**: `https://your-api.vercel.app/health`
2. **API endpoints**: Test với Postman/curl
3. **Logs**: Xem logs trên Vercel Dashboard

## Rollback

Nếu deploy bị lỗi:

```bash
# Vercel
vercel rollback

# Hoặc deploy lại version cũ
git checkout <previous-commit>
vercel --prod
```

## CI/CD với GitHub Actions

Tạo file `.github/workflows/deploy.yml`:

```yaml
name: Deploy to Vercel

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - name: Install Vercel CLI
        run: npm install -g vercel
      - name: Deploy to Vercel
        run: vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
        env:
          VERCEL_TOKEN: ${{ secrets.VERCEL_TOKEN }}
```

## Performance Tips

1. **Enable caching**: Vercel tự động cache
2. **Optimize bundle**: Đã cấu hình trong `vite.config.ts`
3. **Use CDN**: Vercel Edge Network tự động
4. **Monitor**: Sử dụng Vercel Analytics

---

**Last updated**: 2026-05-04  
**Status**: Ready to deploy ✅
