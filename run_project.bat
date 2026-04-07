@echo off
echo Starting Hospital Management System...
echo.
cd /d "%~dp0Hospital-Management-Html-master"
echo Opening browser and starting server...
start http://localhost:8000
python -m http.server 8000
pause