# 部署指南 | Deployment Guide

## 📦 准备工作 | Prerequisites

在开始之前，确保你已经有：
- ✅ GitHub 账户
- ✅ Vercel 账户（已有）
- ✅ Git 已安装在本地

---

## 🚀 完整部署流程

### 步骤 1: 初始化 Git 仓库

```bash
# 进入项目目录
cd "/Users/ryanmiller/Code/Web/Educational Web/mechanics-mechanisms"

# 初始化 Git 仓库（如果还没有的话）
git init

# 添加所有文件
git add .

# 创建第一次提交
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
```

### 步骤 2: 在 GitHub 创建远程仓库

1. **登录 GitHub**: https://github.com
2. **创建新仓库**:
   - 点击右上角的 "+" → "New repository"
   - Repository name: `mechanics-mechanisms` (或你喜欢的名字)
   - Description: `Interactive visualization system for learning robotics and mechanical engineering`
   - 选择 **Public** (公开) 或 **Private** (私有)
   - **不要**勾选 "Initialize this repository with a README"（因为我们已经有了）
   - 点击 "Create repository"

3. **连接本地仓库到 GitHub**:

复制 GitHub 给你的命令，应该类似于：

```bash
# 添加远程仓库（替换成你的 GitHub 用户名）
git remote add origin https://github.com/YOUR_USERNAME/mechanics-mechanisms.git

# 推送到 GitHub
git branch -M main
git push -u origin main
```

> **注意**: 将 `YOUR_USERNAME` 替换为你的 GitHub 用户名

### 步骤 3: 部署到 Vercel

#### 方法 A: 通过 Vercel 网站部署（推荐）

1. **登录 Vercel**: https://vercel.com
2. **导入项目**:
   - 点击 "Add New..." → "Project"
   - 选择 "Import Git Repository"
   - 如果没有连接 GitHub，点击 "Connect GitHub Account"
   - 授权后，找到你刚才创建的 `mechanics-mechanisms` 仓库
   - 点击 "Import"

3. **配置项目**:
   Vercel 会自动检测到这是一个 Vite 项目，配置应该是：
   ```
   Framework Preset: Vite
   Build Command: npm run build
   Output Directory: dist
   Install Command: npm install
   ```
   如果不正确，手动修改即可。

4. **部署**:
   - 点击 "Deploy"
   - 等待几分钟，Vercel 会自动构建并部署
   - 完成后会给你一个 URL，类似于: `https://mechanics-mechanisms-xxx.vercel.app`

#### 方法 B: 通过命令行部署

```bash
# 安装 Vercel CLI
npm install -g vercel

# 登录 Vercel
vercel login

# 部署（在项目目录下）
vercel

# 按照提示操作：
# - Set up and deploy? Yes
# - Which scope? 选择你的账户
# - Link to existing project? No
# - What's your project's name? mechanics-mechanisms
# - In which directory is your code located? ./
# - Want to override the settings? No

# 部署到生产环境
vercel --prod
```

### 步骤 4: 配置自定义域名（可选）

如果你有自己的域名：

1. 在 Vercel Dashboard 中，进入你的项目
2. 点击 "Settings" → "Domains"
3. 添加你的域名
4. 按照指示在你的域名提供商处添加 DNS 记录

---

## 🔧 环境变量配置（如需要）

如果项目需要环境变量：

1. 在 Vercel Dashboard → Settings → Environment Variables
2. 添加所需的环境变量
3. 重新部署项目

---

## 📝 后续更新流程

每次修改代码后：

```bash
# 1. 提交更改
git add .
git commit -m "描述你的更改"

# 2. 推送到 GitHub
git push

# 3. Vercel 会自动检测并重新部署（无需手动操作）
```

---

## ✅ 验证部署

部署完成后，访问 Vercel 给你的 URL：

- ✅ 首页加载正常
- ✅ 所有 10 个模块都能打开
- ✅ 3D 可视化正常工作
- ✅ 语言切换功能正常
- ✅ About 页面和 All Modules 页面正常

---

## 🐛 常见问题

### 问题 1: 推送到 GitHub 时要求登录

**解决方案**:
```bash
# 使用 SSH 代替 HTTPS
git remote set-url origin git@github.com:YOUR_USERNAME/mechanics-mechanisms.git

# 或配置 Git 凭证
git config --global user.name "你的名字"
git config --global user.email "你的邮箱"
```

### 问题 2: Vercel 构建失败

**检查**:
1. `package.json` 中的依赖是否完整
2. 构建命令是否正确：`npm run build`
3. Node.js 版本是否兼容（推荐 18.x）

### 问题 3: 部署后页面空白

**可能原因**:
1. 检查浏览器控制台是否有错误
2. 确认 `vite.config.js` 中的 base 路径配置
3. 检查路由配置是否正确

### 问题 4: 3D 可视化不工作

**检查**:
1. Three.js 依赖是否正确安装
2. 浏览器是否支持 WebGL
3. 控制台是否有错误信息

---

## 📊 性能优化建议

部署后可以考虑的优化：

1. **启用 Vercel Analytics**:
   - 在 Vercel Dashboard 中启用 Analytics
   - 可以看到访问量和性能数据

2. **配置缓存**:
   - Vercel 默认会处理静态资源缓存
   - 可以在 `vercel.json` 中自定义配置

3. **优化构建**:
   ```json
   // vercel.json（可选）
   {
     "buildCommand": "npm run build",
     "outputDirectory": "dist",
     "framework": "vite"
   }
   ```

---

## 🎉 完成！

如果一切顺利，你的项目现在应该：
- ✅ 在 GitHub 上有完整的代码仓库
- ✅ 在 Vercel 上自动部署
- ✅ 有一个可访问的在线 URL
- ✅ 每次推送到 GitHub 都会自动更新

你可以分享这个 URL 给其他人使用！

---

## 📞 需要帮助？

如果遇到问题：
1. 检查 Vercel 的部署日志
2. 查看 GitHub Actions（如果有配置）
3. 检查浏览器控制台错误
4. 参考 Vercel 文档: https://vercel.com/docs
