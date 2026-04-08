@echo off
chcp 65001 >nul
title Seplos BMS Monitor - Frontend

echo ==========================================
echo   Seplos BMS Monitor - Frontend
echo ==========================================
echo.

:: Verification de Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERREUR] Node.js n'est pas installe ou pas dans le PATH.
    echo.
    echo Telechargez Node.js depuis :
    echo   https://nodejs.org/
    echo.
    pause
    exit /b 1
)

:: Installer serve si necessaire
where serve >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Installation du serveur web (serve)...
    npm install -g serve
    echo.
)

echo [INFO] Demarrage du frontend sur le port 3000...
echo [INFO] Interface web : http://localhost:3000
echo.
echo [INFO] Appuyez sur Ctrl+C pour arreter.
echo ==========================================
echo.

serve -s frontend -l 3000
pause
