Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Starting MediCare Pro Application" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

# Start backend in new window
Write-Host "Starting Backend Server..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\server'; npm run dev" -WindowStyle Normal

# Wait for backend to start
Write-Host "Waiting for backend to start (5 seconds)..." -ForegroundColor Gray
Start-Sleep -Seconds 5

# Start frontend in new window
Write-Host "Starting Frontend Application..." -ForegroundColor Yellow
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$PSScriptRoot\client'; npm run dev" -WindowStyle Normal

Write-Host ""
Write-Host "====================================" -ForegroundColor Green
Write-Host "Application Started!" -ForegroundColor Green
Write-Host "====================================" -ForegroundColor Green
Write-Host ""
Write-Host "Two windows have been opened:" -ForegroundColor White
Write-Host "- Backend Server (Port 5000)" -ForegroundColor Gray
Write-Host "- Frontend Server (Port 3000)" -ForegroundColor Gray
Write-Host ""
Write-Host "Open your browser to: " -ForegroundColor White -NoNewline
Write-Host "http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C in each window to stop the servers" -ForegroundColor Gray
Write-Host ""
Write-Host "Login Credentials:" -ForegroundColor Yellow
Write-Host "- Admin: admin@hospital.com / admin123" -ForegroundColor Gray
Write-Host "- Doctor: doctor@hospital.com / doctor123" -ForegroundColor Gray
Write-Host "- Receptionist: reception@hospital.com / reception123" -ForegroundColor Gray
Write-Host ""
pause
