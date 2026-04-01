@echo off
echo === Building JSON Formatter ===
echo.

echo [1/3] Installing npm dependencies...
cd /d "%~dp0src\JsonFormatter.Web"
call npm install
if errorlevel 1 (echo ERROR: npm install failed & exit /b 1)

echo.
echo [2/3] Building React app...
call npm run build
if errorlevel 1 (echo ERROR: React build failed & exit /b 1)

echo.
echo [3/3] Publishing C# app...
cd /d "%~dp0"
dotnet publish src\JsonFormatter\JsonFormatter.csproj -c Release -r win-x64 --self-contained -o publish
if errorlevel 1 (echo ERROR: dotnet publish failed & exit /b 1)

echo.
echo === Build complete! ===
echo Executable: %~dp0publish\JsonFormatter.exe
pause
