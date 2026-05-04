# Script tự động commit và push lên GitHub (PowerShell)

param(
    [string]$CommitMessage = "Update: Auto commit at $(Get-Date -Format 'yyyy-MM-dd HH:mm:ss')"
)

# Kiểm tra xem có thay đổi không
$changes = git status --short
if ([string]::IsNullOrWhiteSpace($changes)) {
    Write-Host "✅ Không có thay đổi nào để commit" -ForegroundColor Green
    exit 0
}

Write-Host "📝 Đang commit với message: $CommitMessage" -ForegroundColor Yellow

# Add tất cả files
git add .

# Commit
git commit -m $CommitMessage

# Push lên GitHub
Write-Host "🚀 Đang push lên GitHub..." -ForegroundColor Cyan
git push origin main

Write-Host "✅ Hoàn thành!" -ForegroundColor Green
