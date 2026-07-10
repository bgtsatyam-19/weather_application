#!/usr/bin/env pwsh
# MERN Weather App - Auto Start Script for PowerShell
# Usage: .\start-app.ps1

Write-Host ""
Write-Host "╔════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║    WeatherHub MERN App - Auto Start Script     ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Check if npm is installed
try {
    $npmVersion = npm --version 2>$null
    Write-Host "✓ npm found: $npmVersion" -ForegroundColor Green
} catch {
    Write-Host "❌ ERROR: npm is not installed or not in PATH" -ForegroundColor Red
    Write-Host "Please install Node.js from https://nodejs.org/" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

# Check project structure
Write-Host "Checking project structure..." -ForegroundColor Yellow

if (-not (Test-Path "server")) {
    Write-Host "❌ ERROR: server folder not found!" -ForegroundColor Red
    Write-Host "Please run this script from the weather project root directory" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

if (-not (Test-Path "client")) {
    Write-Host "❌ ERROR: client folder not found!" -ForegroundColor Red
    Write-Host "Please run this script from the weather project root directory" -ForegroundColor Yellow
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✓ Project structure found" -ForegroundColor Green
Write-Host ""

# Checklist
Write-Host "⚠️  IMPORTANT: Before starting, make sure you have:" -ForegroundColor Yellow
Write-Host "   1. OpenWeatherMap API key (get from https://openweathermap.org/api)" -ForegroundColor White
Write-Host "   2. Updated server/.env with your API key" -ForegroundColor White
Write-Host "   3. MongoDB running (local or Atlas)" -ForegroundColor White
Write-Host ""

$continue = Read-Host "Continue? (y/n)"
if ($continue -ne "y" -and $continue -ne "Y") {
    Write-Host "Cancelled." -ForegroundColor Yellow
    exit 0
}

Write-Host ""
Write-Host "Starting servers..." -ForegroundColor Green
Write-Host ""

# Start Backend
Write-Host "Starting Backend Server (Port 5000)..." -ForegroundColor Cyan
Start-Process PowerShell -ArgumentList "-NoExit", "-Command", "cd $PSScriptRoot\server; npm run dev"

# Wait for backend to start
Start-Sleep -Seconds 2

# Start Frontend
Write-Host "Starting Frontend Server (Port 5173)..." -ForegroundColor Cyan
Start-Process PowerShell -ArgumentList "-NoExit", "-Command", "cd $PSScriptRoot\client; npm run dev"

Write-Host ""
Write-Host "╔════════════════════════════════════════════════╗" -ForegroundColor Green
Write-Host "║  Backend: http://localhost:5000                ║" -ForegroundColor Green
Write-Host "║  Frontend: http://localhost:5173               ║" -ForegroundColor Green
Write-Host "║  Opening in browser...                         ║" -ForegroundColor Green
Write-Host "╚════════════════════════════════════════════════╝" -ForegroundColor Green
Write-Host ""

# Wait and open browser
Start-Sleep -Seconds 4
Start-Process "http://localhost:5173"

Write-Host "✓ Servers are running!" -ForegroundColor Green
Write-Host "Close the terminal windows to stop the servers." -ForegroundColor Yellow
