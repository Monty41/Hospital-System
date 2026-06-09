@echo off
echo ====================================
echo MediCare Pro - Quick Start Script
echo ====================================
echo.

echo [1/4] Checking MongoDB...
net start MongoDB >nul 2>&1
if %errorlevel% neq 0 (
    echo WARNING: MongoDB service could not be started. Please start it manually.
) else (
    echo ✓ MongoDB started successfully
)
echo.

echo [2/4] Installing Backend Dependencies...
cd server
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)
echo ✓ Backend dependencies installed
echo.

echo [3/4] Seeding Database...
call npm run seed
if %errorlevel% neq 0 (
    echo ERROR: Failed to seed database
    pause
    exit /b 1
)
echo ✓ Database seeded successfully
echo.

echo [4/4] Installing Frontend Dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)
echo ✓ Frontend dependencies installed
echo.

echo ====================================
echo Installation Complete! 🎉
echo ====================================
echo.
echo To start the application:
echo.
echo 1. Open TWO terminal windows
echo.
echo 2. In first terminal (Backend):
echo    cd hospital-app\server
echo    npm run dev
echo.
echo 3. In second terminal (Frontend):
echo    cd hospital-app\client
echo    npm run dev
echo.
echo 4. Open browser: http://localhost:3000
echo.
echo Login Credentials:
echo - Admin: admin@hospital.com / admin123
echo - Doctor: doctor@hospital.com / doctor123
echo - Receptionist: reception@hospital.com / reception123
echo.
pause
