@echo off
setlocal

REM Start the HTTP server in a new window so it does not block the script
start "HTTP Server 8000" /min python -m http.server 8000

REM Wait 2 seconds for the server to bind to port 8000
timeout /t 2 /nobreak >nul

endlocal