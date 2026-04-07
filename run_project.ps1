# Hospital Management System Runner
# Run this script to start the local development server

param(
    [int]$Port = 8000
)

Write-Host "Starting Hospital Management System..." -ForegroundColor Green
Write-Host "Port: $Port" -ForegroundColor Yellow
Write-Host ""

# Get the script directory and navigate to the project folder
$scriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$projectDir = Join-Path $scriptDir "Hospital-Management-Html-master"

if (!(Test-Path $projectDir)) {
    Write-Host "Error: Project directory not found at $projectDir" -ForegroundColor Red
    Read-Host "Press Enter to exit"
    exit 1
}

Set-Location $projectDir

# Open browser
Write-Host "Opening browser..." -ForegroundColor Cyan
Start-Process "http://localhost:$Port"

# Start Python server
Write-Host "Starting Python HTTP server..." -ForegroundColor Cyan
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

try {
    python -m http.server $Port
} catch {
    Write-Host "Error starting server. Make sure Python is installed." -ForegroundColor Red
    Read-Host "Press Enter to exit"
}