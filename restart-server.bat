@echo off
title Portfolio Builder - Dev Server
echo Restarting Portfolio Builder Development Server...
echo.
cd /d "c:\Users\s.ranjbar\Documents\Cline\Portfolio Builder\portfolio-builder"
echo Killing any existing Node processes...
taskkill /F /IM node.exe 2>nul

REM Wait until port 3000 is actually free (an old server holding it makes the
REM new instance useless and the browser talks to the stale routing table).
echo Waiting for port 3000 to be released...
set /a tries=0
:portwait
netstat -ano | findstr /R /C:":3000 .*LISTENING" >nul
if errorlevel 1 goto portfree
set /a tries+=1
if %tries% geq 15 (
  echo ERROR: Port 3000 is still in use after 15s. Close the old server manually.
  pause
  exit /b 1
)
timeout /t 1 /nobreak >nul
goto portwait
:portfree

REM A stale .next build can make ALL /api/* routes answer 404 while pages still
REM work. Delete it and verify it is really gone (locked files are common).
echo Clearing .next cache...
rmdir /s /q .next 2>nul
if exist .next (
  echo .next still locked, waiting 2s and retrying...
  timeout /t 2 /nobreak >nul
  rmdir /s /q .next 2>nul
)
if exist .next echo WARNING: could not clear .next - if API routes 404, close editors/terminals in this folder and rerun.
echo.
echo Starting Next.js dev server...
echo The server will stay open in the new window.
echo Do NOT close that window while working on the project.
echo.
start cmd /k "title Portfolio Builder - Dev Server && cd /d c:\Users\s.ranjbar\Documents\Cline\Portfolio Builder\portfolio-builder && npm run dev"

REM Poll until the server answers instead of a fixed sleep; cold builds can take
REM well over a minute and opening the browser too early shows a false 404.
echo Waiting for the server to come up (up to 2 minutes)...
set /a tries=0
:waitready
timeout /t 2 /nobreak >nul
curl -s --max-time 3 http://localhost:3000/api/auth/csrf | findstr /C:"csrfToken" >nul
if not errorlevel 1 goto ready
set /a tries+=1
if %tries% geq 60 (
  echo ERROR: server did not become ready in 2 minutes. Check the dev server window.
  pause
  exit /b 1
)
goto waitready
:ready
echo Server is up. Opening browser...
start http://localhost:3000
echo Done! The server is running at http://localhost:3000
timeout /t 3 /nobreak >nul
