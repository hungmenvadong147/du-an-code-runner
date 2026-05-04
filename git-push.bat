@echo off
REM Script tự động commit và push lên GitHub (Windows)

REM Kiểm tra xem có thay đổi không
git status --short > temp.txt
set /p changes=<temp.txt
del temp.txt

if "%changes%"=="" (
    echo ✅ Không có thay đổi nào để commit
    exit /b 0
)

REM Lấy commit message từ tham số hoặc dùng message mặc định
if "%~1"=="" (
    set COMMIT_MSG=Update: Auto commit at %date% %time%
) else (
    set COMMIT_MSG=%~1
)

echo 📝 Đang commit với message: %COMMIT_MSG%

REM Add tất cả files
git add .

REM Commit
git commit -m "%COMMIT_MSG%"

REM Push lên GitHub
echo 🚀 Đang push lên GitHub...
git push origin main

echo ✅ Hoàn thành!
