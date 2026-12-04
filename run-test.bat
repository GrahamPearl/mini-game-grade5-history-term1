@echo off
setlocal

REM Start the HTTP server in a new window so it does not block the script
start "HTTP Server 8000" /min python -m http.server 8000

REM Wait 2 seconds for the server to bind to port 8000
timeout /t 2 /nobreak >nul

REM Pass STEP_DELAY as an environment variable or CLI arg as needed by simulator1.py
set "STEP_DELAY=1.2"
python simulator1.py

REM Optional: close the server window when simulator1.py finishes
taskkill /FI "WINDOWTITLE eq HTTP Server 8000*" /T /F >nul 2>&1

endlocal