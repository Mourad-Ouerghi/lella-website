@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>&1
if errorlevel 1 (
  echo Node.js is needed to open LELLA.
  echo Please install Node.js, then double-click run-lella again.
  echo https://nodejs.org/
  pause
  exit /b 1
)

echo Opening LELLA...
node launcher.js
if errorlevel 1 (
  echo.
  echo LELLA could not start. Please show this message to someone who can help.
  pause
)
