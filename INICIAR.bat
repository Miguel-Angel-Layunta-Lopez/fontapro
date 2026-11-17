@echo off
title FontaPro - Servidor local
cd /d "%~dp0"
echo.
echo  ==========================================
echo    FontaPro - Servidor local
echo  ==========================================
echo.
echo  Abriendo http://localhost:8000 ...
echo  (No cierres esta ventana mientras uses la app)
echo.
start "" http://localhost:8000
python -m http.server 8000
pause
