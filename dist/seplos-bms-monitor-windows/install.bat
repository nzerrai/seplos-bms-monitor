@echo off
chcp 65001 >nul
title Seplos BMS Monitor - Installation

echo ==========================================
echo   Seplos BMS Monitor - Verification
echo ==========================================
echo.

set ERRORS=0

:: Verification Java
echo [1/3] Verification de Java...
where java >nul 2>&1
if %errorlevel% neq 0 (
    echo   [MANQUANT] Java 17+ non detecte.
    echo   Telechargez depuis : https://adoptium.net/
    set /a ERRORS+=1
) else (
    echo   [OK] Java detecte :
    java -version 2>&1
)
echo.

:: Verification Node.js
echo [2/3] Verification de Node.js...
where node >nul 2>&1
if %errorlevel% neq 0 (
    echo   [MANQUANT] Node.js non detecte.
    echo   Telechargez depuis : https://nodejs.org/
    set /a ERRORS+=1
) else (
    for /f "tokens=*" %%v in ('node --version') do echo   [OK] Node.js %%v
)
echo.

:: Installation serve
echo [3/3] Installation du serveur web...
where serve >nul 2>&1
if %errorlevel% neq 0 (
    echo   Installation de serve...
    npm install -g serve
    if %errorlevel% neq 0 (
        echo   [ERREUR] Echec de l'installation de serve.
        set /a ERRORS+=1
    ) else (
        echo   [OK] serve installe.
    )
) else (
    echo   [OK] serve deja installe.
)
echo.

:: Creation du dossier data
if not exist "data" mkdir data
if not exist "logs" mkdir logs
echo [OK] Dossiers data/ et logs/ crees.
echo.

:: Resume
echo ==========================================
if %ERRORS% equ 0 (
    echo   [OK] Installation terminee avec succes !
    echo.
    echo   Pour demarrer l'application :
    echo     - Double-cliquez sur start-all.bat
    echo.
    echo   Ou demarrez separement :
    echo     - start-backend.bat  (API sur port 8082)
    echo     - start-frontend.bat (IHM sur port 3000)
    echo.
    echo   Pour arreter :
    echo     - Double-cliquez sur stop-all.bat
) else (
    echo   [ATTENTION] %ERRORS% prerequis manquant(s).
    echo   Installez les composants manquants puis relancez install.bat.
)
echo ==========================================
echo.
pause
