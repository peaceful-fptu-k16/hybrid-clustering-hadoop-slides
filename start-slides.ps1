$env:PATH = "$env:LOCALAPPDATA\Programs\nodejs;C:\Program Files\nodejs;$env:PATH"
Set-Location $PSScriptRoot
Write-Host "Starting Hybrid Clustering Paper Slides (Academic Light 2.5D/3D + Remotion)..." -ForegroundColor Cyan
Write-Host "Audience view: http://localhost:5173" -ForegroundColor Green
Write-Host "Presenter view: http://localhost:5173/presenter" -ForegroundColor Yellow
npm run dev
