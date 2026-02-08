@echo off
echo Stopping any existing Dungoner processes...
taskkill /F /IM node.exe 2>nul
taskkill /F /FI "WINDOWTITLE eq Dungoner Server" 2>nul
timeout /t 1 /nobreak > nul
echo.
echo Starting Dungoner...
echo.

:: Start the server in a new window
start "Dungoner Server" cmd /k "pnpm dev:server"

:: Wait a moment for server to initialize
timeout /t 2 /nobreak > nul

:: Start the web app
echo Starting web app...
pnpm dev
