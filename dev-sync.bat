@echo off
setlocal enabledelayedexpansion

set "INTERVAL=15"
if not "%~1"=="" set "INTERVAL=%~1"

git rev-parse --is-inside-work-tree >nul 2>&1
if errorlevel 1 (
  echo [Error] Not inside a Git repository.
  exit /b 1
)

for /f "delims=" %%b in ('git rev-parse --abbrev-ref HEAD 2^>nul') do set "BRANCH=%%b"
if "%BRANCH%"=="" set "BRANCH=main"

echo Branch: %BRANCH%
echo Poll interval: %INTERVAL%s
echo.

call :sync_once
if errorlevel 1 (
  echo [Warning] Initial Git sync had issues; starting web server anyway.
)

echo [%TIME%] Git sync finished. Starting Astro dev server...
start "Astro Dev Server" cmd /c "bun run dev || npm run dev"

:loop
timeout /t %INTERVAL% /nobreak >nul
call :sync_once
goto loop

:sync_once
set "DIRTY="
for /f "delims=" %%s in ('git status --porcelain 2^>nul') do set "DIRTY=1"

if defined DIRTY (
  exit /b 0
)

git fetch --quiet origin >nul 2>&1
if errorlevel 1 (
  echo [%TIME%] [Warning] git fetch failed.
  exit /b 1
)

set "AHEAD=0"
set "BEHIND=0"
for /f "tokens=1,2" %%a in ('git rev-list --left-right --count "%BRANCH%...origin/%BRANCH%" 2^>nul') do (
  set "AHEAD=%%a"
  set "BEHIND=%%b"
)

if not "!BEHIND!"=="0" (
  echo [%TIME%] Pulling !BEHIND! commit^(s^) from origin/%BRANCH%...
  git pull --ff-only
  if errorlevel 1 (
    echo [%TIME%] [Warning] Fast-forward pull failed. Check local branch state.
    exit /b 1
  )

  set "AHEAD=0"
  for /f "tokens=1,2" %%a in ('git rev-list --left-right --count "%BRANCH%...origin/%BRANCH%" 2^>nul') do (
    set "AHEAD=%%a"
  )
)

if not "!AHEAD!"=="0" (
  echo [%TIME%] Pushing !AHEAD! local commit^(s^) to origin/%BRANCH%...
  git push origin "%BRANCH%"
  if errorlevel 1 (
    echo [%TIME%] [Warning] Push failed. Check remote permissions or upstream changes.
    exit /b 1
  )
)

exit /b 0