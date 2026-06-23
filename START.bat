@echo off
title ToyLand - Starting Dev Server...
echo.
echo  ===================================
echo   ToyLand Toy Store - Starting...
echo  ===================================
echo.

:: Add Node.js to PATH for this session
set PATH=%PATH%;C:\Program Files\nodejs

:: Go to project folder
cd /d "%~dp0"

echo  Installing packages (first time only)...
call npm install

echo.
echo  Starting website at http://localhost:5173
echo  Press CTRL+C to stop the server.
echo.
call npm run dev

pause
