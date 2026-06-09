Write-Host "====================================" -ForegroundColor Cyan
Write-Host "MongoDB Local Installation Helper" -ForegroundColor Cyan
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""

Write-Host "Checking if MongoDB is installed..." -ForegroundColor Yellow

try {
    $mongoService = Get-Service -Name "MongoDB" -ErrorAction Stop
    Write-Host "`u{2713} MongoDB is already installed!" -ForegroundColor Green
    Write-Host "  Status: $($mongoService.Status)" -ForegroundColor Gray
    
    if ($mongoService.Status -eq "Running") {
        Write-Host "  MongoDB is RUNNING" -ForegroundColor Green
    } else {
        Write-Host "  Starting MongoDB service..." -ForegroundColor Yellow
        Start-Service -Name "MongoDB"
        Write-Host "  MongoDB started successfully!" -ForegroundColor Green
    }
    
    Write-Host ""
    Write-Host "Next step: Update your .env file!" -ForegroundColor Cyan
    Write-Host "Change MONGO_URI to: mongodb://localhost:27017/hospital_db" -ForegroundColor Gray
    Write-Host ""
    
} catch {
    Write-Host "`u{274C} MongoDB is NOT installed" -ForegroundColor Red
    Write-Host ""
    Write-Host "DOWNLOAD INSTRUCTIONS:" -ForegroundColor Cyan
    Write-Host "=====================" -ForegroundColor Cyan
    Write-Host ""
    Write-Host "1. Go to: https://www.mongodb.com/try/download/community" -ForegroundColor White
    Write-Host ""
    Write-Host "2. Select:" -ForegroundColor White
    Write-Host "   - Version: 7.0.x (latest)" -ForegroundColor Gray
    Write-Host "   - Platform: Windows" -ForegroundColor Gray
    Write-Host "   - Package: MSI" -ForegroundColor Gray
    Write-Host ""
    Write-Host "3. Download and run the installer" -ForegroundColor White
    Write-Host ""
    Write-Host "4. During installation:" -ForegroundColor White
    Write-Host "   - Choose 'Complete' installation" -ForegroundColor Gray
    Write-Host "   - CHECK: 'Install MongoDB as a Service'" -ForegroundColor Gray
    Write-Host "   - Keep default settings" -ForegroundColor Gray
    Write-Host ""
    Write-Host "5. After installation, run this script again OR:" -ForegroundColor White
    Write-Host "   net start MongoDB" -ForegroundColor Gray
    Write-Host ""
    Write-Host "6. Then update your .env file:" -ForegroundColor White
    Write-Host "   MONGO_URI=mongodb://localhost:27017/hospital_db" -ForegroundColor Gray
    Write-Host ""
    
    Write-Host "Want me to open the download page?" -ForegroundColor Yellow
    $answer = Read-Host "Type 'yes' to open in browser"
    
    if ($answer -eq 'yes') {
        Start-Process "https://www.mongodb.com/try/download/community"
        Write-Host "Download page opened!" -ForegroundColor Green
    }
}

Write-Host ""
Write-Host "====================================" -ForegroundColor Cyan
Write-Host ""
