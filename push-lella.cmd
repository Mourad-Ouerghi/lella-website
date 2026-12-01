@echo off
setlocal
cd /d "%~dp0"

set "GIT_EXE="
for /f "delims=" %%G in ('where git.exe 2^>nul') do if not defined GIT_EXE set "GIT_EXE=%%G"
if not defined GIT_EXE (
  echo Git for Windows is needed to send changes to GitHub.
  echo Install it from https://git-scm.com/download/win, then double-click this file again.
  pause
  exit /b 1
)

for %%G in ("%GIT_EXE%") do set "GIT_CMD_DIR=%%~dpG"
for %%G in ("%GIT_CMD_DIR%..") do set "GIT_ROOT=%%~fG"
set "BASH_EXE=%GIT_ROOT%\bin\bash.exe"
if not exist "%BASH_EXE%" (
  echo Git Bash could not be found. Reinstall Git for Windows with Git Bash included.
  pause
  exit /b 1
)

echo Sending your LELLA changes to GitHub...
"%BASH_EXE%" "%~dp0push-lella.sh"
set "RESULT=%ERRORLEVEL%"
if not "%RESULT%"=="0" (
  echo.
  echo The update did not finish. Please show this window to someone who can help.
)
pause
exit /b %RESULT%
