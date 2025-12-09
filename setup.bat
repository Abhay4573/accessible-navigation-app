@echo off
echo ========================================
echo   Accessible Navigator - Setup Script
echo ========================================
echo.

echo Checking Node.js installation...
node --version
if errorlevel 1 (
    echo ERROR: Node.js is not installed!
    echo Please install Node.js from https://nodejs.org
    pause
    exit /b 1
)

echo.
echo Node.js found! Continuing setup...
echo.

echo ========================================
echo   Step 1: Installing Backend Dependencies
echo ========================================
cd backend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install backend dependencies
    pause
    exit /b 1
)

echo.
echo ========================================
echo   Step 2: Installing Frontend Dependencies
echo ========================================
cd ..\frontend
call npm install
if errorlevel 1 (
    echo ERROR: Failed to install frontend dependencies
    pause
    exit /b 1
)

cd ..

echo.
echo ========================================
echo   ✓ Installation Complete!
echo ========================================
echo.
echo Next steps:
echo 1. Open TWO separate terminal windows
echo.
echo Terminal 1 - Start Backend:
echo    cd backend
echo    npm start
echo.
echo Terminal 2 - Start Frontend:
echo    cd frontend
echo    npm start
echo.
echo The app will open automatically in your browser!
echo ========================================
echo.
pause
