#!/bin/bash

# 部署脚本 - Mechanics & Mechanisms
# 此脚本帮助你快速初始化 Git 并准备部署

echo "🚀 Mechanics & Mechanisms - 部署准备工具"
echo "=========================================="
echo ""

# 检查是否在正确的目录
if [ ! -f "package.json" ]; then
    echo "❌ 错误: 请在项目根目录运行此脚本"
    exit 1
fi

# 检查 Git 是否已安装
if ! command -v git &> /dev/null; then
    echo "❌ 错误: 未检测到 Git，请先安装 Git"
    exit 1
fi

echo "✅ 环境检查通过"
echo ""

# 检查是否已经是 Git 仓库
if [ -d ".git" ]; then
    echo "📦 检测到已有 Git 仓库"
    echo ""
    read -p "是否要查看当前状态？(y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        git status
    fi
else
    echo "📦 初始化 Git 仓库..."
    git init
    echo "✅ Git 仓库初始化完成"
fi

echo ""
echo "📝 准备提交代码..."
echo ""

# 显示将要提交的文件数量
FILES_COUNT=$(git status --short | wc -l | tr -d ' ')
echo "检测到 $FILES_COUNT 个文件有更改"

read -p "是否继续添加所有文件并提交？(y/n) " -n 1 -r
echo ""

if [[ $REPLY =~ ^[Yy]$ ]]; then
    # 添加所有文件
    git add .

    # 创建提交
    git commit -m "feat: Complete implementation of all 10 interactive modules

- ✅ Rotation Matrix module with 3D visualization
- ✅ Euler Angles with gimbal lock detection
- ✅ Axis-Angle representation using Rodrigues' formula
- ✅ Quaternion with SLERP interpolation
- ✅ Homogeneous Transform (4×4 matrices)
- ✅ DH Parameters for robot kinematics
- ✅ Forward Kinematics for 2R robot
- ✅ Inverse Kinematics with dual solutions
- ✅ Jacobian Matrix with singularity detection
- ✅ Dynamics with interactive pendulum simulation
- 🌍 Full bilingual support (English/Chinese)
- 📱 Responsive design
- 🎨 Modern UI with Framer Motion animations"

    echo ""
    echo "✅ 代码已提交到本地仓库"
fi

echo ""
echo "=========================================="
echo "📚 下一步操作指南："
echo "=========================================="
echo ""
echo "1️⃣  在 GitHub 创建新仓库："
echo "   - 访问: https://github.com/new"
echo "   - 仓库名: mechanics-mechanisms"
echo "   - 不要勾选 'Initialize with README'"
echo ""
echo "2️⃣  连接到 GitHub（替换 YOUR_USERNAME）："
echo "   git remote add origin https://github.com/YOUR_USERNAME/mechanics-mechanisms.git"
echo "   git branch -M main"
echo "   git push -u origin main"
echo ""
echo "3️⃣  部署到 Vercel："
echo "   - 访问: https://vercel.com/new"
echo "   - 导入你的 GitHub 仓库"
echo "   - 点击 Deploy"
echo ""
echo "💡 详细步骤请查看 DEPLOYMENT_GUIDE.md"
echo ""
echo "✨ 准备完成！祝部署顺利！"
