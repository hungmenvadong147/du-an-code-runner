# 📊 Tính năng Theo dõi Tiến trình Học (Progress Tracking)

## Tổng quan

Tính năng Progress Tracking cho phép người dùng theo dõi tiến trình học tập của mình, bao gồm:
- Trạng thái từng bài học (chưa học / đang học / hoàn thành)
- Phần trăm hoàn thành khóa học
- Tự động lưu code
- Thống kê chi tiết

## Kiến trúc

### Backend

#### 1. Data Model (Progress)

```typescript
interface Progress {
  userId: string;           // ID của user
  lessonId: string;         // ID của bài học
  status: ProgressStatus;   // Trạng thái: not_started | in_progress | completed
  lastCode?: string;        // Code đã lưu
  updatedAt: Date;          // Thời gian cập nhật
}
```

#### 2. Storage

- **File**: `backend/data/progress.json`
- **Format**: JSON file lưu trữ progress của tất cả users
- **Structure**:
```json
{
  "guest": [
    {
      "userId": "guest",
      "lessonId": "1",
      "status": "completed",
      "lastCode": "console.log('Hello');",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

#### 3. Service Layer

**File**: `backend/src/services/progress.service.ts`

Các method chính:
- `getUserProgress(userId)` - Lấy toàn bộ tiến trình
- `updateProgress(userId, lessonId, status, lastCode)` - Cập nhật tiến trình
- `getLessonProgress(userId, lessonId)` - Lấy progress của 1 bài
- `markAsCompleted(userId, lessonId)` - Đánh dấu hoàn thành
- `markAsInProgress(userId, lessonId)` - Đánh dấu đang học
- `getNextLesson(userId)` - Lấy bài tiếp theo chưa hoàn thành

#### 4. API Endpoints

```
GET  /api/progress/:userId
     Response: UserProgressResponse
     
POST /api/progress/update
     Body: { userId, lessonId, status?, lastCode? }
     Response: { success, progress }
     
GET  /api/progress/:userId/:lessonId
     Response: Progress
     
GET  /api/progress/:userId/next-lesson
     Response: { nextLessonId }
     
DELETE /api/progress/:userId/reset
     Response: { success, message }
```

### Frontend

#### 1. Custom Hooks

**useProgress** (`frontend/src/hooks/useProgress.ts`)
- Quản lý state của progress
- Load progress từ server
- Cập nhật progress
- Lấy status và saved code của bài học

**useDebounce** (`frontend/src/hooks/useDebounce.ts`)
- Debounce giá trị để tránh gọi API quá nhiều
- Delay: 2 giây

#### 2. Components

**ProgressBar** (`frontend/src/components/ProgressBar.tsx`)
- Hiển thị progress bar với animation
- Hiển thị số bài đã hoàn thành / tổng số bài
- Hiển thị % hoàn thành

**Sidebar** (updated)
- Hiển thị icon trạng thái cho mỗi bài:
  - ✅ Hoàn thành (completed)
  - 🟡 Đang học (in_progress)
  - ⚪ Chưa học (not_started)
- Hiển thị ProgressBar ở đầu
- Footer với thống kê chi tiết

#### 3. MainPage Integration

**Auto-tracking logic**:

1. **Khi mở bài học**:
   - Nếu status = `not_started` → Đánh dấu `in_progress`
   - Load code đã lưu từ server

2. **Khi gõ code**:
   - Debounce 2 giây
   - Tự động gọi API lưu code

3. **Khi Run Code**:
   - Lưu code hiện tại

4. **Khi Submit**:
   - Backend tự động cập nhật:
     - Pass tất cả test → `completed`
     - Chưa pass → `in_progress`
   - Lưu code

## Luồng hoạt động

### 1. User mở bài học lần đầu

```
User click bài học
  ↓
Frontend: Load lesson
  ↓
Check progress status
  ↓
Status = "not_started"
  ↓
Call API: updateProgress(userId, lessonId, "in_progress")
  ↓
Backend: Save to progress.json
  ↓
Frontend: Load example code
```

### 2. User gõ code

```
User types code
  ↓
State: code updated
  ↓
useDebounce (2s delay)
  ↓
debouncedCode updated
  ↓
useEffect triggered
  ↓
Call API: updateProgress(userId, lessonId, undefined, code)
  ↓
Backend: Save code to progress.json
  ↓
Show "💾 Đang lưu..." indicator
```

### 3. User submit bài

```
User clicks "Submit"
  ↓
Call API: submitCode({ code, language, lessonId, userId })
  ↓
Backend: Run all test cases
  ↓
All passed?
  ├─ Yes → markAsCompleted(userId, lessonId)
  └─ No  → markAsInProgress(userId, lessonId)
  ↓
Backend: Save code
  ↓
Return results to frontend
  ↓
Frontend: Display results
  ↓
useProgress hook: Auto reload progress
  ↓
UI: Update sidebar icons & progress bar
```

## User ID Management

**Current Implementation**: Guest User
- Default userId: `"guest"`
- Tất cả users dùng chung 1 account
- Phù hợp cho demo/prototype

**Future Enhancement**: Real Authentication
- Implement login/register
- JWT tokens
- User-specific progress
- Database (PostgreSQL/MongoDB)

## Tối ưu hóa

### 1. Debouncing
- Tránh gọi API mỗi lần user gõ phím
- Delay: 2 giây
- Chỉ save khi code thay đổi

### 2. Conditional Updates
- Chỉ update status khi cần thiết
- Không update `completed` → `in_progress`
- So sánh code trước khi save

### 3. Error Handling
- Try-catch cho tất cả API calls
- Fallback khi mất kết nối
- Console log errors (không block UI)

## Testing

### Test Progress Flow

1. **Test auto-save**:
   - Mở bài học
   - Gõ code
   - Đợi 2 giây
   - Reload trang → Code vẫn còn

2. **Test status tracking**:
   - Mở bài mới → Icon ⚪ → 🟡
   - Submit pass → Icon 🟡 → ✅
   - Progress bar tăng

3. **Test persistence**:
   - Hoàn thành vài bài
   - Restart server
   - Reload frontend
   - Progress vẫn giữ nguyên

### Reset Progress (để test)

```bash
# Call API
curl -X DELETE http://localhost:5000/api/progress/guest/reset

# Hoặc xóa file
rm backend/data/progress.json
```

## Mở rộng trong tương lai

### 1. Authentication System
- Login/Register
- JWT tokens
- User profiles

### 2. Database Integration
- PostgreSQL hoặc MongoDB
- Migrations
- Indexes cho performance

### 3. Advanced Features
- Streak tracking (học liên tục X ngày)
- Achievements/Badges
- Leaderboard
- Time tracking (thời gian học)
- Code history (xem lại code cũ)

### 4. Analytics
- Dashboard cho admin
- User engagement metrics
- Popular lessons
- Completion rates

### 5. Social Features
- Share progress
- Compare with friends
- Discussion forums

## Troubleshooting

### Progress không lưu
- Kiểm tra backend đang chạy
- Kiểm tra console log
- Kiểm tra file `backend/data/progress.json` có tồn tại không

### Code không auto-save
- Kiểm tra debounce (đợi 2 giây)
- Kiểm tra network tab
- Kiểm tra console errors

### Progress bar không cập nhật
- Reload progress: `loadProgress()`
- Kiểm tra progressData state
- Kiểm tra API response

## Code Examples

### Manually update progress

```typescript
// Mark lesson as completed
await updateLessonProgress('1', 'completed');

// Save code
await updateLessonProgress('1', undefined, 'console.log("Hello");');

// Both
await updateLessonProgress('1', 'in_progress', 'console.log("Test");');
```

### Get progress status

```typescript
const status = getLessonProgressStatus('1');
// Returns: 'not_started' | 'in_progress' | 'completed'
```

### Get saved code

```typescript
const savedCode = getSavedCode('1');
// Returns: string | undefined
```

## Performance Considerations

- **File I/O**: JSON file đọc/ghi đồng bộ → Có thể chậm với nhiều users
- **Solution**: Migrate sang database (Redis cho cache, PostgreSQL cho persistence)
- **Debouncing**: Giảm số lượng API calls
- **Lazy loading**: Chỉ load progress khi cần

## Security Notes

- ⚠️ Hiện tại không có authentication
- ⚠️ Bất kỳ ai cũng có thể update progress của "guest"
- ⚠️ Cần implement proper auth trước khi deploy production
- ✅ Input validation đã có
- ✅ Error handling đã có

---

**Version**: 1.0.0  
**Last Updated**: 2026-05-04  
**Author**: Kiro AI
