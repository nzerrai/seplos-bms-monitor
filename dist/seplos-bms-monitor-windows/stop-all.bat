@echo off
chcp 65001 >nul
title Seplos BMS Monitor - Arret

echo ==========================================
echo   Seplos BMS Monitor - Arret des services
echo ==========================================
echo.

echo [INFO] Arret du backend (Java)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8082 ^| findstr LISTENING') do (
    taskkill /PID %%a /F >nul 2>&1
    echo   PID %%a arrete.
)

echo [INFO] Arret du frontend (serve)...
for /f "tokens=5" %%a in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
    taskkill /PID %%a /F >nul 2>&1
    echo   PID %%a arrete.
)

echo.
echo [OK] Tous les services ont ete arretes.
echo.
pause
