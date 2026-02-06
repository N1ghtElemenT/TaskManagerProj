@echo off
REM TaskFlow - Full Stack Setup Script
REM This script sets up both the backend and frontend

echo.
echo ========================================
echo TaskFlow - Full Stack Setup
echo ========================================
echo.

REM Check if .NET is installed
dotnet --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: .NET SDK is not installed or not in PATH
    echo Please install .NET 8.0 SDK from https://dotnet.microsoft.com/download
    pause
    exit /b 1
)

REM Check if Node.js is installed
node --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b 1
)

echo .NET Version:
dotnet --version
echo.
echo Node Version:
node --version
echo.

REM Setup Backend
echo.
echo ========================================
echo Setting up Backend...
echo ========================================
cd backend

echo Installing EF Core Tools...
dotnet tool install --global dotnet-ef >nul 2>&1

echo Creating database migrations...
dotnet ef migrations add InitialCreate

if %errorlevel% neq 0 (
    echo ERROR: Failed to create migrations
    pause
    exit /b 1
)

echo Updating database...
dotnet ef database update

if %errorlevel% neq 0 (
    echo ERROR: Failed to update database
    pause
    exit /b 1
)

cd ..

echo Backend setup completed successfully!
echo.

REM Setup Frontend
echo.
echo ========================================
echo Setting up Frontend...
echo ========================================

echo Installing npm packages...
call npm install --legacy-peer-deps

if %errorlevel% neq 0 (
    echo ERROR: Failed to install npm packages
    pause
    exit /b 1
)

echo Frontend setup completed successfully!
echo.

REM Print instructions
echo.
echo ========================================
echo Setup Complete!
echo ========================================
echo.
echo To start the application:
echo.
echo 1. Backend (Terminal 1):
echo    cd backend
echo    dotnet run
echo.
echo    The API will be available at:
echo    https://localhost:5001
echo    Swagger UI: https://localhost:5001/
echo.
echo 2. Frontend (Terminal 2):
echo    npm run dev
echo.
echo    The app will be available at:
echo    http://localhost:5173
echo.
echo 3. Open your browser and go to: http://localhost:5173
echo    Register a new account and start creating tasks!
echo.
echo For more information, see QUICKSTART.md and README.md
echo.
pause
