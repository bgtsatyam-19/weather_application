@echo off
REM MERN Weather App - Auto Start Script for Windows
REM This script starts both backend and frontend servers

echo.
echo ╔════════════════════════════════════════════════╗
echo ║    WeatherHub MERN App - Auto Start Script     ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Check if npm is installed
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo Checking project structure...

REM Check if server folder exists
if not exist "server" (
    echo ERROR: server folder not found!
    echo Please run this script from the weather project root directory
    pause
    exit /b 1
)

REM Check if client folder exists
if not exist "client" (
    echo ERROR: client folder not found!
    echo Please run this script from the weather project root directory
    pause
    exit /b 1
)

echo ✓ Project structure found
echo.

REM Ask if user has set API key
echo ⚠️  IMPORTANT: Before starting, make sure you have:
echo    1. OpenWeatherMap API key (get from https://openweathermap.org/api)
echo    2. Updated server/.env with your API key
echo    3. MongoDB running (local or Atlas)
echo.

set /p continue="Continue? (y/n): "
if /i not "%continue%"=="y" (
    echo Cancelled.
    exit /b 0
)

echo.
echo Starting servers in new windows...
echo.

REM Start Backend Server
echo Starting Backend Server (Port 5000)...
start cmd /k "cd server && npm run dev"

REM Wait a bit for backend to start
timeout /t 2 /nobreak

REM Start Frontend Server
echo Starting Frontend Server (Port 5173)...
start cmd /k "cd client && npm run dev"

echo.
echo ╔════════════════════════════════════════════════╗
echo ║  Backend: http://localhost:5000                ║
echo ║  Frontend: http://localhost:5173               ║
echo ║  Opening in browser...                         ║
echo ╚════════════════════════════════════════════════╝
echo.

REM Wait for servers to start, then open browser
timeout /t 4 /nobreak
start "" http://localhost:5173

echo.
echo Servers are running!
echo Close these windows to stop the servers.
echo.
pause
