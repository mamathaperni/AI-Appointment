@echo off
echo Seeding doctors...
cd backend
npm run seed
echo Starting full system...
cd ..
.\run_full_system.bat
pause

