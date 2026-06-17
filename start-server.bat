@echo off
REM Test Center - Start Local Server
REM This script starts a local web server on port 8000

echo.
echo ================================================
echo      TEST CENTER - Local Server Startup
echo ================================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if %ERRORLEVEL% equ 0 (
    echo [OK] Python found! Starting server...
    echo.
    echo ================================================
    echo Server is running at: http://localhost:8000
    echo ================================================
    echo.
    echo Press Ctrl+C to stop the server
    echo.
    python -m http.server 8000
) else (
    echo [ERROR] Python is not installed or not in PATH
    echo.
    echo Please choose one of the following options:
    echo.
    echo 1. Install Python from: https://www.python.org/downloads/
    echo    (Make sure to check "Add Python to PATH" during installation)
    echo.
    echo 2. Or use Node.js:
    echo    - Install from: https://nodejs.org/
    echo    - Run: npm install -g http-server
    echo    - Then: http-server -p 8000
    echo.
    echo 3. Or use PHP:
    echo    - Install PHP
    echo    - Run: php -S localhost:8000
    echo.
    pause
)
