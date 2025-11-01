@echo off
REM Mechanics & Mechanisms - 一键启动脚本 (Windows)
REM One-Click Startup Script (Windows)

echo ==========================================
echo   Mechanics ^& Mechanisms 教学系统
echo   Interactive Learning System
echo ==========================================
echo.

REM 检查 package.json 是否存在
if not exist "package.json" (
    echo ❌ 错误：请在项目根目录运行此脚本
    echo ❌ Error: Please run this script from the project root directory
    pause
    exit /b 1
)

REM 检查 node_modules 是否存在
if not exist "node_modules" (
    echo 📦 首次运行，正在安装依赖...
    echo 📦 First run, installing dependencies...
    call npm install
    echo.
)

REM 启动开发服务器
echo 🚀 启动开发服务器...
echo 🚀 Starting development server...
echo.
echo ✅ 服务器启动后，浏览器将自动打开
echo ✅ Browser will open automatically when server is ready
echo.
echo 📍 访问地址: http://localhost:5173
echo 📍 URL: http://localhost:5173
echo.
echo ⏹️  按 Ctrl+C 停止服务器
echo ⏹️  Press Ctrl+C to stop the server
echo ==========================================
echo.

REM 延迟后在后台打开浏览器
start "" timeout /t 2 /nobreak ^& start http://localhost:5173

REM 启动 Vite 开发服务器
call npm run dev
