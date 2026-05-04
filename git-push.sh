#!/bin/bash
# Script tự động commit và push lên GitHub

# Kiểm tra xem có thay đổi không
if [[ -z $(git status -s) ]]; then
    echo "✅ Không có thay đổi nào để commit"
    exit 0
fi

# Lấy commit message từ tham số hoặc dùng message mặc định
COMMIT_MSG="${1:-Update: Auto commit at $(date +'%Y-%m-%d %H:%M:%S')}"

echo "📝 Đang commit với message: $COMMIT_MSG"

# Add tất cả files
git add .

# Commit
git commit -m "$COMMIT_MSG"

# Push lên GitHub
echo "🚀 Đang push lên GitHub..."
git push origin main

echo "✅ Hoàn thành!"
