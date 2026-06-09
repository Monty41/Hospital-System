@echo off
echo ====================================
echo MongoDB Quick Fix - Switch to Local
echo ====================================
echo.
echo This will update your .env file to use LOCAL MongoDB
echo instead of MongoDB Atlas (no authentication needed!)
echo.
pause

echo.
echo Backing up current .env file...
copy server\.env server\.env.backup >nul
echo Done! Backup saved as server\.env.backup
echo.

echo Updating .env to use local MongoDB...
(
echo PORT=5000
echo MONGO_URI=mongodb://localhost:27017/hospital_db
echo JWT_SECRET=hospital_secret_key_2025
echo NODE_ENV=development
) > server\.env

echo Done! .env file updated.
echo.
echo ====================================
echo Next Steps:
echo ====================================
echo.
echo 1. Make sure MongoDB is installed and running:
echo    net start MongoDB
echo.
echo 2. Restart your server:
echo    cd server
echo    npm run dev
echo.
echo 3. The error should be GONE!
echo.
echo If MongoDB is NOT installed:
echo Download from: https://www.mongodb.com/try/download/community
echo.
pause
