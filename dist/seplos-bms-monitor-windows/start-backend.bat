@echo off
chcp 65001 >nul
title Seplos BMS Monitor - Backend

echo ==========================================
echo   Seplos BMS Monitor - Backend
echo ==========================================
echo.

:: Verification de Java
where java >nul 2>&1
if %errorlevel% neq 0 (
    echo [ERREUR] Java n'est pas installe ou pas dans le PATH.
    echo.
    echo Telechargez Java 17+ depuis :
    echo   https://adoptium.net/
    echo.
    pause
    exit /b 1
)

:: Afficher la version Java
echo [INFO] Version Java :
java -version 2>&1
echo.

:: Demarrage du backend
echo [INFO] Demarrage du serveur backend sur le port 8082...
echo [INFO] Interface API : http://localhost:8082/api
echo [INFO] Console H2    : http://localhost:8082/h2-console
echo [INFO] WebSocket     : http://localhost:8082/ws
echo.
echo [INFO] Appuyez sur Ctrl+C pour arreter le serveur.
echo ==========================================
echo.

java -jar backend\bms-monitor-1.0.0.jar --spring.config.location=file:config/application.properties

pause
