@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ==========================================
echo   VITA: 55 ispytaniy - local server
echo ==========================================
echo.
echo On this PC:  http://localhost:8000/
echo.
echo On your phone (same Wi-Fi network), open:
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /R /C:"IPv4"') do (
  for /f "tokens=*" %%b in ("%%a") do echo   http://%%b:8000/
)
echo.
echo If the phone cannot connect, allow Python (py) through Windows Firewall.
echo Keep this window open while playing. Press Ctrl+C to stop.
echo.
py -m http.server 8000 --bind 0.0.0.0
