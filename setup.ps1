Write-Host "====================================" -ForegroundColor Cyan
Write-Host "MediCare Pro - Quick Start Script" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

# Step 1: Check MongoDB
Write-Host "[1/4] Checking MongoDB..." -ForegroundColor Yellow
try {
    $service = Get-Service -Name "MongoDB" -ErrorAction Stop
    if ($service.Status -eq "Running") {
        Write-Host "`u{2713} MongoDB is already running" -ForegroundColor Green
    } else {
        Start-Service -Name "MongoDB"
        Write-Host "`u{2713} MongoDB started successfully" -ForegroundColor Green
    }
} catch {
    Write-Host "WARNING: MongoDB service not found or could not be started." -ForegroundColor Red
    Write-Host "Please ensure MongoDB is installed and running." -ForegroundColor Red
}
Write-Host ""

# Step 2: Install Backend Dependencies
Write-Host "[2/4] Installing Backend Dependencies..." -ForegroundColor Yellow
Set-Location -Path "$PSScriptRoot\server"
if (Test-Path "package.json") {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install backend dependencies" -ForegroundColor Red
        pause
        exit 1
    }
    Write-Host "`u{2713} Backend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "ERROR: package.json not found in server directory" -ForegroundColor Red
    pause
    exit 1
}
Write-Host ""

# Step 3: Seed Database
Write-Host "[3/4] Seeding Database..." -ForegroundColor Yellow
npm run seed
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: Failed to seed database" -ForegroundColor Red
    Write-Host "Make sure MongoDB is running and try again." -ForegroundColor Red
    pause
    exit 1
}
Write-Host "`u{2713} Database seeded successfully" -ForegroundColor Green
Write-Host ""

# Step 4: Install Frontend Dependencies
Write-Host "[4/4] Installing Frontend Dependencies..." -ForegroundColor Yellow
Set-Location -Path "$PSScriptRoot\client"
if (Test-Path "package.json") {
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host "ERROR: Failed to install frontend dependencies" -ForegroundColor Red
        pause
        exit 1
    }
    Write-Host "`u{2713} Frontend dependencies installed" -ForegroundColor Green
} else {
    Write-Host "ERROR: package.json not found in client directory" -ForegroundColor Red
    pause
    exit 1
}
Write-Host ""

Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Installation Complete! " -ForegroundColor Green -NoNewline
Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "To start the application:" -ForegroundColor Yellow
Write-Host ""
Write-Host "1. Open TWO terminal windows" -ForegroundColor White
Write-Host ""
Write-Host "2. In first terminal (Backend):" -ForegroundColor White
Write-Host "   cd hospital-app\server" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "3. In second terminal (Frontend):" -ForegroundColor White
Write-Host "   cd hospital-app\client" -ForegroundColor Gray
Write-Host "   npm run dev" -ForegroundColor Gray
Write-Host ""
Write-Host "4. Open browser: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "Login Credentials:" -ForegroundColor Yellow
Write-Host "- Admin: admin@hospital.com / admin123" -ForegroundColor Gray
Write-Host "- Doctor: doctor@hospital.com / doctor123" -ForegroundColor Gray
Write-Host "- Receptionist: reception@hospital.com / reception123" -ForegroundColor Gray
Write-Host ""
pause
