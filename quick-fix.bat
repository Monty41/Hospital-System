@echo off
echo ====================================
echo MediCare Pro - One Click Fix
echo ====================================
echo.
echo This script will:
echo 1. Check Node.js and npm
echo 2. Install server dependencies
echo 3. Install client dependencies
echo 4. Help you configure MongoDB
echo.
pause

echo.
echo Checking Node.js...
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js not found!
    echo Please install Node.js from: https://nodejs.org/
    pause
    exit /b 1
)
echo OK: Node.js is installed
echo.

echo Checking npm...
npm --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: npm not found!
    pause
    exit /b 1
)
echo OK: npm is installed
echo.

echo Installing Server Dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install server dependencies
    pause
    exit /b 1
)
echo OK: Server dependencies installed
echo.

echo Installing Client Dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install client dependencies
    pause
    exit /b 1
)
echo OK: Client dependencies installed
echo.

echo ====================================
echo Installation Complete!
echo ====================================
echo.
echo IMPORTANT: MongoDB Configuration Required
echo.
echo You have 2 options:
echo.
echo OPTION 1: Use MongoDB Atlas (Cloud Database)
echo   1. Open server\.env file
echo   2. Update MONGO_URI with your actual password
echo   3. Current value has placeholder: ^<password^>
echo.
echo OPTION 2: Install Local MongoDB
echo   Download from: https://www.mongodb.com/try/download/community
echo   Then update MONGO_URI in server\.env to:
echo   MONGO_URI=mongodb://localhost:27017/hospital_db
echo.
echo After configuring MongoDB, run:
echo   start.bat
echo.
echo Or manually start both servers:
echo   Terminal 1: cd server ^&^& npm run dev
echo   Terminal 2: cd client ^&^& npm run dev
echo.
echo For detailed help, see:
echo   FIX_ERROR.md
echo   WINDOWS_SETUP.md
echo.
pause
