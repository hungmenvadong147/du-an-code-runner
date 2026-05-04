# 📚 Hướng dẫn sử dụng Git cho dự án

## ✅ Code đã được push lên GitHub

Repository: https://github.com/hungmenvadong147/du-an-code-runner

## 🚀 Cách push code tự động

### Option 1: Sử dụng script PowerShell (Khuyến nghị cho Windows)

```powershell
# Push với message tự động
.\git-push.ps1

# Push với message tùy chỉnh
.\git-push.ps1 "Add new feature: Teacher Dashboard"
```

### Option 2: Sử dụng file .bat (Windows)

```cmd
# Push với message tự động
git-push.bat

# Push với message tùy chỉnh
git-push.bat "Add new feature: Teacher Dashboard"
```

### Option 3: Sử dụng bash script (Linux/Mac)

```bash
# Cấp quyền thực thi (chỉ cần làm 1 lần)
chmod +x git-push.sh

# Push với message tự động
./git-push.sh

# Push với message tùy chỉnh
./git-push.sh "Add new feature: Teacher Dashboard"
```

### Option 4: Sử dụng lệnh Git trực tiếp

```bash
# Xem thay đổi
git status

# Add tất cả files
git add .

# Commit với message
git commit -m "Your commit message here"

# Push lên GitHub
git push origin main
```

## 📝 Các lệnh Git thường dùng

### Kiểm tra trạng thái

```bash
# Xem files đã thay đổi
git status

# Xem chi tiết thay đổi
git diff

# Xem lịch sử commit
git log
git log --oneline
```

### Làm việc với branches

```bash
# Tạo branch mới
git branch feature-name

# Chuyển sang branch khác
git checkout feature-name

# Tạo và chuyển sang branch mới
git checkout -b feature-name

# Xem danh sách branches
git branch

# Merge branch vào main
git checkout main
git merge feature-name

# Xóa branch
git branch -d feature-name
```

### Pull code mới từ GitHub

```bash
# Pull code mới nhất
git pull origin main

# Hoặc
git fetch origin
git merge origin/main
```

### Hoàn tác thay đổi

```bash
# Hoàn tác file chưa commit
git checkout -- filename

# Hoàn tác tất cả files chưa commit
git checkout -- .

# Hoàn tác commit cuối (giữ lại thay đổi)
git reset --soft HEAD~1

# Hoàn tác commit cuối (xóa thay đổi)
git reset --hard HEAD~1
```

### Xem remote repository

```bash
# Xem remote
git remote -v

# Thêm remote mới
git remote add origin <url>

# Đổi URL remote
git remote set-url origin <new-url>
```

## 🔄 Workflow khuyến nghị

### 1. Trước khi bắt đầu làm việc

```bash
# Pull code mới nhất
git pull origin main
```

### 2. Trong quá trình làm việc

```bash
# Thường xuyên commit
git add .
git commit -m "Descriptive message"
```

### 3. Khi hoàn thành tính năng

```bash
# Push lên GitHub
git push origin main

# Hoặc dùng script
.\git-push.ps1 "Complete feature X"
```

## 📋 Commit Message Best Practices

### Format chuẩn:

```
<type>: <subject>

<body> (optional)
```

### Types:

- `feat`: Tính năng mới
- `fix`: Sửa bug
- `docs`: Cập nhật documentation
- `style`: Format code (không ảnh hưởng logic)
- `refactor`: Refactor code
- `test`: Thêm tests
- `chore`: Cập nhật build, dependencies

### Ví dụ:

```bash
git commit -m "feat: Add Teacher Dashboard with course management"
git commit -m "fix: Fix progress bar not updating"
git commit -m "docs: Update README with installation guide"
git commit -m "refactor: Improve code structure in services"
```

## 🔐 Xác thực GitHub

### Nếu gặp lỗi authentication:

#### Option 1: Personal Access Token (Khuyến nghị)

1. Vào GitHub Settings → Developer settings → Personal access tokens
2. Generate new token (classic)
3. Chọn scopes: `repo`, `workflow`
4. Copy token

Khi push, dùng token thay cho password:
```
Username: your-github-username
Password: your-personal-access-token
```

#### Option 2: SSH Key

```bash
# Tạo SSH key
ssh-keygen -t ed25519 -C "your-email@example.com"

# Copy public key
cat ~/.ssh/id_ed25519.pub

# Thêm vào GitHub Settings → SSH Keys

# Đổi remote sang SSH
git remote set-url origin git@github.com:hungmenvadong147/du-an-code-runner.git
```

## 🛠️ Troubleshooting

### Lỗi: "fatal: not a git repository"

```bash
git init
git remote add origin https://github.com/hungmenvadong147/du-an-code-runner.git
```

### Lỗi: "rejected - non-fast-forward"

```bash
# Pull trước khi push
git pull origin main --rebase
git push origin main
```

### Lỗi: "merge conflict"

```bash
# Xem files conflict
git status

# Sửa conflicts trong files
# Sau đó:
git add .
git commit -m "Resolve merge conflicts"
git push origin main
```

### Xóa file khỏi Git (nhưng giữ local)

```bash
# Xóa file khỏi Git
git rm --cached filename

# Thêm vào .gitignore
echo "filename" >> .gitignore

# Commit
git commit -m "Remove filename from Git"
git push origin main
```

## 📦 .gitignore

File `.gitignore` đã được tạo với nội dung:

```
node_modules/
.env
.env.local
dist/
build/
*.log
.DS_Store
```

Nếu cần thêm files/folders khác, edit file `.gitignore`.

## 🎯 Quick Commands

```bash
# Xem thay đổi và push nhanh
git status && git add . && git commit -m "Quick update" && git push origin main

# Hoặc dùng script
.\git-push.ps1 "Quick update"
```

## 📞 Cần trợ giúp?

- GitHub Docs: https://docs.github.com/
- Git Docs: https://git-scm.com/doc
- Git Cheat Sheet: https://education.github.com/git-cheat-sheet-education.pdf

---

**Repository**: https://github.com/hungmenvadong147/du-an-code-runner  
**Branch chính**: main  
**Last updated**: 2026-05-04
