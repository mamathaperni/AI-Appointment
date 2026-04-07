@echo off
echo ============================================
echo 🏥 HOSPITAL MANAGEMENT SYSTEM STARTER
echo ============================================
echo.

echo 🔍 Checking system status...
echo.

REM Check if MongoDB is running
tasklist /FI "IMAGENAME eq mongod.exe" 2>NUL | find /I /N "mongod.exe">NUL
if %ERRORLEVEL% EQU 0 (
    echo ✅ MongoDB is running
) else (
    echo ❌ MongoDB is not running
    echo Please start MongoDB first:
    echo   1. Open Command Prompt as Administrator
    echo   2. Run: net start MongoDB
    echo   3. Or run: "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe"
    pause
    exit /b 1
)

echo.
echo 🚀 Starting Backend Server...
cd backend
start "Hospital Backend API" cmd /c "npm start > ../backend.log 2>&1"
cd ..
timeout /t 3 /nobreak > nul

echo.
echo 🌐 Starting Frontend Server...
cd "Hospital-Management-Html-master"
start "Hospital Frontend" cmd /k "python -m http.server 8000"
cd ..

echo.
echo ============================================
echo 🎉 HOSPITAL MANAGEMENT SYSTEM STARTED!
echo ============================================
echo.
echo 🌐 Frontend (Web App): http://localhost:8000
echo 🔧 Backend API: http://localhost:5000
echo.
echo 📝 To access the application:
echo    1. Open your browser
echo    2. Go to: http://localhost:8000
echo    3. Register/Login and try AI appointment booking!
echo.
echo 🛑 To stop: Close the command prompt windows
echo ============================================

pause
echo.
echo 🛑 To stop: Close this window and the backend cmd window
echo ============================================

pause


@REM cd backend
@REM run:npm start(to startbackend server)

@REM Hospital-Management-Html-master
@REM run:python -m http.server 8000(to start frontend server)




@REM C:\Users\Mamatha\OneDrive\Desktop\kashipara.com_hospital-management-html-m (2)\kashipara.com_hospital-management-html-m (1)\Hospital_Management_Documentation.pdf
@REM mongosh,use hospital,show collections,db.patients()find().pretty().