@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "PATH=C:\Program Files\nodejs;%PATH%"
if not exist node_modules call npm install --no-fund --no-audit
start "" http://localhost:5181
call npm run dev -- --port 5181
