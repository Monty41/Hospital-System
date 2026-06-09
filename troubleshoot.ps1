Write-Host "====================================" -ForegroundColor Cyan
Write-Host "MediCare Pro - Troubleshooting Script" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

# Check Node.js
Write-Host "Checking Node.js..." -ForegroundColor Yellow
try {
    $nodeVersion = node --version
    Write-Host "`u{2713} Node.js installed: $nodeVersion" -ForegroundColor Green
} catch {
    Write-Host "`u{274C} Node.js NOT installed!" -ForegroundColor Red
    Write-Host "Please install Node.js from: https://nodejs.org/" -ForegroundColor Red
}
Write-Host ""

# Check npm
Write-Host "Checking npm..." -ForegroundColor Yellow
try {
    $npmVersion = npm --version
    Write-Host "`u{2713} npm installed: v$npmVersion" -ForegroundColor Green
} catch {
    Write-Host "`u{274C} npm NOT found!" -ForegroundColor Red
}
Write-Host ""

# Check MongoDB
Write-Host "Checking MongoDB..." -ForegroundColor Yellow
try {
    $mongoService = Get-Service -Name "MongoDB" -ErrorAction Stop
    if ($mongoService.Status -eq "Running") {
        Write-Host "`u{2713} MongoDB service is RUNNING" -ForegroundColor Green
    } else {
        Write-Host "`u{26A0} MongoDB service is STOPPED" -ForegroundColor Yellow
        Write-Host "Attempting to start MongoDB..." -ForegroundColor Yellow
        try {
            Start-Service -Name "MongoDB"
            Write-Host "`u{2713} MongoDB started successfully" -ForegroundColor Green
        } catch {
            Write-Host "`u{274C} Failed to start MongoDB service" -ForegroundColor Red
        }
    }
} catch {
    Write-Host "`u{274C} MongoDB service NOT FOUND!" -ForegroundColor Red
    Write-Host ""
    Write-Host "MongoDB is not installed or not registered as a Windows service." -ForegroundColor Red
    Write-Host ""
    Write-Host "SOLUTION:" -ForegroundColor Cyan
    Write-Host "1. Install MongoDB Community Server:" -ForegroundColor White
    Write-Host "   https://www.mongodb.com/try/download/community" -ForegroundColor Gray
    Write-Host ""
    Write-Host "2. OR use MongoDB manually without service:" -ForegroundColor White
    Write-Host "   a. Create data directory: mkdir C:\data\db" -ForegroundColor Gray
    Write-Host "   b. Start MongoDB manually:" -ForegroundColor Gray
    Write-Host '      "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath C:\data\db' -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. OR use MongoDB Atlas (cloud):" -ForegroundColor White
    Write-Host "   https://www.mongodb.com/cloud/atlas" -ForegroundColor Gray
}
Write-Host ""

# Check if server dependencies are installed
Write-Host "Checking server dependencies..." -ForegroundColor Yellow
Set-Location -Path "$PSScriptRoot\server"
if (Test-Path "node_modules") {
    Write-Host "`u{2713} Server dependencies installed" -ForegroundColor Green
} else {
    Write-Host "`u{26A0} Server dependencies NOT installed" -ForegroundColor Yellow
    Write-Host "Installing server dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`u{2713} Server dependencies installed successfully" -ForegroundColor Green
    } else {
        Write-Host "`u{274C} Failed to install server dependencies" -ForegroundColor Red
    }
}
Write-Host ""

# Check if client dependencies are installed
Write-Host "Checking client dependencies..." -ForegroundColor Yellow
Set-Location -Path "$PSScriptRoot\client"
if (Test-Path "node_modules") {
    Write-Host "`u{2713} Client dependencies installed" -ForegroundColor Green
} else {
    Write-Host "`u{26A0} Client dependencies NOT installed" -ForegroundColor Yellow
    Write-Host "Installing client dependencies..." -ForegroundColor Yellow
    npm install
    if ($LASTEXITCODE -eq 0) {
        Write-Host "`u{2713} Client dependencies installed successfully" -ForegroundColor Green
    } else {
        Write-Host "`u{274C} Failed to install client dependencies" -ForegroundColor Red
    }
}
Write-Host ""

# Check .env file
Write-Host "Checking .env file..." -ForegroundColor Yellow
if (Test-Path "$PSScriptRoot\server\.env") {
    Write-Host "`u{2713} .env file exists" -ForegroundColor Green
    
    # Read and display MongoDB URI
    $mongoUri = Select-String -Path "$PSScriptRoot\server\.env" -Pattern "MONGO_URI"
    if ($mongoUri) {
        Write-Host "   MongoDB URI: $($mongoUri.Line)" -ForegroundColor Gray
    }
} else {
    Write-Host "`u{274C} .env file NOT FOUND!" -ForegroundColor Red
    Write-Host "Creating default .env file..." -ForegroundColor Yellow
    @"
PORT=5000
MONGO_URI=mongodb://localhost:27017/hospital_db
JWT_SECRET=hospital_secret_key_2025
NODE_ENV=development
"@ | Out-File -FilePath "$PSScriptRoot\server\.env" -Encoding utf8
    Write-Host "`u{2713} .env file created" -ForegroundColor Green
}
Write-Host ""

Write-Host "====================================" -ForegroundColor Cyan
Write-Host "Troubleshooting Complete!" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

# Summary
Write-Host "SUMMARY:" -ForegroundColor Yellow
Write-Host ""

$issues = 0
if (-not $nodeVersion) { $issues++ }
if (-not $mongoService) { $issues++ }

if ($issues -eq 0) {
    Write-Host "`u{2713} All checks passed! You're ready to run the application." -ForegroundColor Green
    Write-Host ""
    Write-Host "NEXT STEPS:" -ForegroundColor Cyan
    Write-Host "1. Run: .\start.ps1 (to start both servers)" -ForegroundColor White
    Write-Host "2. Or manually:" -ForegroundColor White
    Write-Host "   Terminal 1: cd server; npm run dev" -ForegroundColor Gray
    Write-Host "   Terminal 2: cd client; npm run dev" -ForegroundColor Gray
    Write-Host "3. Open browser: http://localhost:3000" -ForegroundColor White
} else {
    Write-Host "`u{26A0} Found $issues issue(s) that need attention." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please fix the issues above before running the application." -ForegroundColor Red
}
Write-Host ""
Write-Host "Press any key to continue..." -ForegroundColor Gray
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
