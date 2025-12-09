@echo off
echo ========================================
echo   Starting Accessible Navigator Backend
echo ========================================
echo.
echo Backend will run on: http://localhost:5000
echo Health check: http://localhost:5000/health
echo.
echo Press Ctrl+C to stop the server
echo ========================================
echo.

cd backend
npm start
