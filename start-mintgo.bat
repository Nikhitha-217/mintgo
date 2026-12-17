@echo off
title Mintgo website and admin panel
cd /d "%~dp0"
where node >nul 2>nul || (echo Please install Node.js from https://nodejs.org and try again. & pause & exit /b)
if not exist node_modules call npm install --no-fund --no-audit
node server.js --open
pause
