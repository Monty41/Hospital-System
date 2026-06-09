@echo off
echo ====================================
echo Starting MediCare Pro Application
echo ====================================
echo.

REM Start backend in new window
echo Starting Backend Server...
start "MediCare Pro - Backend" cmd /k "cd server && npm run dev"

REM Wait a bit for backend to start
timeout /t 3 /nobreak >nul

REM Start frontend in new window
echo Starting Frontend Application...
start "MediCare Pro - Frontend" cmd /k "cd client && npm run dev"

echo.
echo ====================================
echo Application Started! 🚀
echo ====================================
echo.
echo Two windows have been opened:
echo - Backend Server (Port 5000)
echo - Frontend Server (Port 3000)
echo.
echo Open your browser to: http://localhost:3000
echo.
echo Press Ctrl+C in each window to stop the servers
echo.
pause
