@echo off
echo ========================================
echo Hospital Management System - Backend Setup
echo ========================================
echo.

cd /d "%~dp0backend"

echo [1/4] Installing dependencies...
npm install
if %errorlevel% neq 0 (
    echo ❌ Failed to install dependencies
    pause
    exit /b 1
)
echo ✅ Dependencies installed successfully
echo.

echo [2/4] Seeding database with doctors...
npm run seed
if %errorlevel% neq 0 (
    echo ❌ Failed to seed database
    pause
    exit /b 1
)
echo ✅ Database seeded successfully
echo.

echo [3/4] Starting backend server...
echo Backend API will be available at: http://localhost:5000
echo Press Ctrl+C to stop the server
echo.

npm start