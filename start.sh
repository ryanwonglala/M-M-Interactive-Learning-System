#!/bin/bash

# Mechanics & Mechanisms - 一键启动脚本
# One-Click Startup Script

echo "=========================================="
echo "  Mechanics & Mechanisms 教学系统"
echo "  Interactive Learning System"
echo "=========================================="
echo ""

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误：请在项目根目录运行此脚本"
    echo "❌ Error: Please run this script from the project root directory"
    exit 1
fi

# 检查 node_modules 是否存在
if [ ! -d "node_modules" ]; then
    echo "📦 首次运行，正在安装依赖..."
    echo "📦 First run, installing dependencies..."
    npm install
    echo ""
fi

# 启动开发服务器
echo "🚀 启动开发服务器..."
echo "🚀 Starting development server..."
echo ""
echo "✅ 服务器启动后，浏览器将自动打开"
echo "✅ Browser will open automatically when server is ready"
echo ""
echo "📍 访问地址: http://localhost:5173"
echo "📍 URL: http://localhost:5173"
echo ""
echo "⏹️  按 Ctrl+C 停止服务器"
echo "⏹️  Press Ctrl+C to stop the server"
echo "=========================================="
echo ""

# 延迟2秒后在后台打开浏览器
(sleep 2 && open http://localhost:5173) &

# 启动 Vite 开发服务器
npm run dev
