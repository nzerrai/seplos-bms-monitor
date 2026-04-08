@echo off
chcp 65001 >nul
title Seplos BMS Monitor - Demarrage complet

echo ==========================================
echo   Seplos BMS Monitor - Demarrage complet
echo ==========================================
echo.

:: Verification de Java
where java >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERREUR] Java n'est pas installe ou pas dans le PATH.
    echo   Telechargez Java 17+ : https://adoptium.net/
    pause
    exit /b 1
)

:: Verification de Node.js
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERREUR] Node.js n'est pas installe ou pas dans le PATH.
    echo   Telechargez Node.js : https://nodejs.org/
    pause
    exit /b 1
)

:: Installer serve si necessaire
where serve >nul 2>&1
if %errorlevel% neq 0 (
    echo [INFO] Installation du serveur web (serve)...
    npm install -g serve
)

echo [INFO] Demarrage du backend...
start "Seplos BMS - Backend" cmd /k "java -jar backend\bms-monitor-1.0.0.jar --spring.config.location=file:config/application.properties"

echo [INFO] Attente du demarrage du backend (10 secondes)...
timeout /t 10 /nobreak >nul

echo [INFO] Demarrage du frontend...
start "Seplos BMS - Frontend" cmd /k "serve -s frontend -l 3000"

echo.
echo ==========================================
echo   Tous les services sont en cours de demarrage !
echo.
echo   Backend  : http://localhost:8082/api
echo   Frontend : http://localhost:3000
echo   H2 DB    : http://localhost:8082/h2-console
echo ==========================================
echo.

:: Ouvrir le navigateur
timeout /t 5 /nobreak >nul
start http://localhost:3000

echo Appuyez sur une touche pour fermer cette fenetre...
pause >nul
