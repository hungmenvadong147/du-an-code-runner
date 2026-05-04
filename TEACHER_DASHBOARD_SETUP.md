# 👨‍🏫 Teacher Dashboard - Hướng dẫn cài đặt

## ✅ Backend đã hoàn thành

### Các tính năng đã implement:

1. **Role System**: student, teacher, admin
2. **Course Management**: CRUD operations
3. **Lesson Management**: Dynamic lesson creation/editing
4. **Student Tracking**: Theo dõi tiến trình học viên
5. **Analytics**: Thống kê tổng quan

### API Endpoints mới:

```
# Course Management
GET    /api/courses
GET    /api/courses/:id
POST   /api/courses/create
PUT    /api/courses/:id
DELETE /api/courses/:id
GET    /api/teacher/:teacherId/courses

# Lesson Management (Teacher)
GET    /api/teacher/lessons
GET    /api/teacher/lessons/:id
POST   /api/teacher/lessons/create
PUT    /api/teacher/lessons/:id
DELETE /api/teacher/lessons/:id

# Student Tracking
GET    /api/teacher/students-progress
GET    /api/teacher/students/:userId/progress
GET    /api/teacher/students/:userId/lessons/:lessonId/submission

# Analytics
GET    /api/teacher/analytics
```

## 🚀 Cách chạy Backend

```bash
cd backend
npm install
npm run dev
```

## 📝 Test API với curl hoặc Postman

### 1. Tạo Course mới

```bash
curl -X POST http://localhost:5000/api/courses/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "JavaScript Cơ bản",
    "description": "Khóa học JavaScript cho người mới bắt đầu",
    "createdBy": "teacher"
  }'
```

### 2. Lấy danh sách Courses

```bash
curl http://localhost:5000/api/courses
```

### 3. Tạo Lesson mới

```bash
curl -X POST http://localhost:5000/api/teacher/lessons/create \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Bài 4: Vòng lặp For",
    "description": "Học cách sử dụng vòng lặp for",
    "content": "# Vòng lặp For\n\nViết chương trình in ra các số từ 1 đến 10",
    "exampleCode": {
      "javascript": "for (let i = 1; i <= 10; i++) {\n  console.log(i);\n}",
      "python": "for i in range(1, 11):\n    print(i)",
      "cpp": "#include <iostream>\nusing namespace std;\n\nint main() {\n    for (int i = 1; i <= 10; i++) {\n        cout << i << endl;\n    }\n    return 0;\n}"
    },
    "testCases": [
      {
        "input": "",
        "expectedOutput": "1\n2\n3\n4\n5\n6\n7\n8\n9\n10",
        "description": "In số từ 1 đến 10"
      }
    ],
    "createdBy": "teacher"
  }'
```

### 4. Xem tiến trình học viên

```bash
curl http://localhost:5000/api/teacher/students-progress
```

### 5. Xem Analytics

```bash
curl http://localhost:5000/api/teacher/analytics
```

### 6. Xem code đã submit của học viên

```bash
curl http://localhost:5000/api/teacher/students/guest/lessons/1/submission
```

## 📊 Data Storage

Backend lưu dữ liệu vào các file JSON:

- `backend/data/courses.json` - Danh sách courses
- `backend/data/lessons.json` - Danh sách lessons (dynamic)
- `backend/data/progress.json` - Tiến trình học viên

## 🎯 Tính năng đã hoàn thành (Backend)

✅ Course CRUD
✅ Lesson CRUD  
✅ Student Progress Tracking
✅ Analytics Dashboard
✅ View Student Submissions
✅ Role-based data (teacher/student)
✅ File-based storage (JSON)

## 🔜 Frontend (Cần implement)

Để hoàn thiện Teacher Dashboard, cần tạo các components sau:

### 1. Teacher Layout
- Sidebar với menu: Courses, Students, Analytics
- Header với user info

### 2. Courses Page
- Danh sách courses
- Nút tạo course mới
- Form tạo/sửa course
- Nút xóa course

### 3. Lessons Page
- Danh sách lessons theo course
- Form tạo lesson với:
  - Title, Description, Content
  - Code editor cho 3 ngôn ngữ
  - Test cases (dynamic add/remove)
- Nút sửa/xóa lesson

### 4. Students Page
- Bảng danh sách học viên
- Progress bar cho mỗi học viên
- Chi tiết progress khi click
- Xem code đã submit

### 5. Analytics Page
- Cards hiển thị:
  - Tổng số học viên
  - % hoàn thành trung bình
  - Tổng số bài học
- Biểu đồ bài học khó nhất

## 🛠️ Cấu trúc Frontend cần tạo

```
frontend/src/
├── pages/
│   └── teacher/
│       ├── TeacherDashboard.tsx
│       ├── CoursesPage.tsx
│       ├── LessonsPage.tsx
│       ├── StudentsPage.tsx
│       └── AnalyticsPage.tsx
├── components/
│   └── teacher/
│       ├── TeacherLayout.tsx
│       ├── CourseForm.tsx
│       ├── LessonForm.tsx
│       ├── StudentTable.tsx
│       └── AnalyticsCards.tsx
└── services/
    └── teacher-api.ts
```

## 📝 Ví dụ sử dụng API trong Frontend

```typescript
// teacher-api.ts
import axios from 'axios';

const API_BASE = '/api';

export const teacherAPI = {
  // Courses
  getCourses: () => axios.get(`${API_BASE}/courses`),
  createCourse: (data) => axios.post(`${API_BASE}/courses/create`, data),
  deleteCourse: (id) => axios.delete(`${API_BASE}/courses/${id}`),
  
  // Lessons
  createLesson: (data) => axios.post(`${API_BASE}/teacher/lessons/create`, data),
  updateLesson: (id, data) => axios.put(`${API_BASE}/teacher/lessons/${id}`, data),
  deleteLesson: (id) => axios.delete(`${API_BASE}/teacher/lessons/${id}`),
  
  // Students
  getStudentsProgress: () => axios.get(`${API_BASE}/teacher/students-progress`),
  getStudentSubmission: (userId, lessonId) => 
    axios.get(`${API_BASE}/teacher/students/${userId}/lessons/${lessonId}/submission`),
  
  // Analytics
  getAnalytics: () => axios.get(`${API_BASE}/teacher/analytics`)
};
```

## 🔐 Bảo mật (Tạm thời)

Hiện tại chưa có authentication. Để phân biệt teacher/student:

- `userId = "teacher"` → Teacher role
- `userId = "guest"` hoặc `"student*"` → Student role

**Trong production cần**:
- JWT authentication
- Role-based access control (RBAC)
- Middleware kiểm tra quyền

## 🎨 UI Design Suggestions

### Teacher Dashboard Layout:
```
+------------------+------------------------+
|   Sidebar        |    Main Content        |
|                  |                        |
| 📚 Courses       |  [Content based on     |
| 👥 Students      |   selected menu]       |
| 📊 Analytics     |                        |
| ⚙️  Settings     |                        |
+------------------+------------------------+
```

### Colors (TailwindCSS):
- Primary: blue-600
- Success: green-500
- Warning: yellow-500
- Danger: red-500
- Background: gray-50
- Sidebar: gray-800

## 🧪 Testing Workflow

1. **Chạy Backend**:
```bash
cd backend
npm run dev
```

2. **Test với curl** (xem examples ở trên)

3. **Kiểm tra data files**:
```bash
cat backend/data/courses.json
cat backend/data/lessons.json
cat backend/data/progress.json
```

4. **Reset data** (nếu cần):
```bash
rm backend/data/courses.json
rm backend/data/lessons.json
# Backend sẽ tự tạo lại với default data
```

## 📚 Next Steps

1. ✅ Backend API hoàn thành
2. ⏳ Tạo Teacher Frontend UI
3. ⏳ Tích hợp với Student UI hiện tại
4. ⏳ Add authentication
5. ⏳ Deploy to production

## 🐛 Troubleshooting

### Lỗi "Cannot find module"
```bash
cd backend
npm install
```

### Port 5000 đã được sử dụng
Thay đổi PORT trong `.env`:
```
PORT=5001
```

### Data không lưu
Kiểm tra quyền ghi file:
```bash
chmod -R 755 backend/data/
```

---

**Status**: Backend hoàn thành ✅  
**Next**: Implement Frontend UI  
**Version**: 1.0.0
