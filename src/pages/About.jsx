import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';

const About = () => {
  const { language } = useLanguage();

  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark via-engineering-blue to-engineering-dark p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-900/70 backdrop-blur-sm rounded-xl p-8 border-2 border-gray-700"
        >
          <h1 className="text-4xl font-bold text-white mb-6">
            {language === 'zh' ? '关于本项目' : 'About This Project'}
          </h1>

          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {language === 'zh' ? '项目简介' : 'Project Overview'}
              </h2>
              <p className="leading-relaxed">
                {language === 'zh' ? (
                  <>
                    《Mechanics & Mechanisms 可视化交互教学网页系统》是一个专注于机器人学和机械系统的交互式教育平台。
                    通过3D可视化和实时交互，帮助学生和工程师更直观地理解复杂的机械和运动学概念。
                  </>
                ) : (
                  <>
                    "Mechanics & Mechanisms Interactive Visualization System" is an interactive educational platform
                    focused on robotics and mechanical systems. Through 3D visualization and real-time interaction,
                    it helps students and engineers understand complex mechanical and kinematic concepts more intuitively.
                  </>
                )}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {language === 'zh' ? '核心功能' : 'Core Features'}
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>{language === 'zh' ? '10个交互式模块，涵盖从基础旋转到高级动力学' : '10 interactive modules covering from basic rotation to advanced dynamics'}</li>
                <li>{language === 'zh' ? '实时3D可视化，使用Three.js渲染' : 'Real-time 3D visualization using Three.js'}</li>
                <li>{language === 'zh' ? '完整的中英文双语支持' : 'Complete bilingual support (Chinese/English)'}</li>
                <li>{language === 'zh' ? '数学公式展示，使用KaTeX渲染' : 'Mathematical formula display using KaTeX'}</li>
                <li>{language === 'zh' ? '响应式设计，支持多种设备' : 'Responsive design supporting multiple devices'}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {language === 'zh' ? '技术栈' : 'Technology Stack'}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                  <h3 className="text-sm font-semibold text-blue-400">React 18</h3>
                  <p className="text-xs text-gray-400">{language === 'zh' ? '前端框架' : 'Frontend Framework'}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                  <h3 className="text-sm font-semibold text-green-400">Three.js</h3>
                  <p className="text-xs text-gray-400">{language === 'zh' ? '3D渲染' : '3D Rendering'}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                  <h3 className="text-sm font-semibold text-purple-400">Framer Motion</h3>
                  <p className="text-xs text-gray-400">{language === 'zh' ? '动画' : 'Animation'}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                  <h3 className="text-sm font-semibold text-yellow-400">KaTeX</h3>
                  <p className="text-xs text-gray-400">{language === 'zh' ? '数学渲染' : 'Math Rendering'}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                  <h3 className="text-sm font-semibold text-cyan-400">Tailwind CSS</h3>
                  <p className="text-xs text-gray-400">{language === 'zh' ? '样式' : 'Styling'}</p>
                </div>
                <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                  <h3 className="text-sm font-semibold text-red-400">Vite</h3>
                  <p className="text-xs text-gray-400">{language === 'zh' ? '构建工具' : 'Build Tool'}</p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {language === 'zh' ? '模块列表' : 'Module List'}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  { id: 1, name: language === 'zh' ? '旋转矩阵' : 'Rotation Matrix' },
                  { id: 2, name: language === 'zh' ? '欧拉角' : 'Euler Angles' },
                  { id: 3, name: language === 'zh' ? '轴角表示' : 'Axis-Angle' },
                  { id: 4, name: language === 'zh' ? '四元数' : 'Quaternions' },
                  { id: 5, name: language === 'zh' ? '齐次变换' : 'Homogeneous Transform' },
                  { id: 6, name: language === 'zh' ? 'DH参数' : 'DH Parameters' },
                  { id: 7, name: language === 'zh' ? '正向运动学' : 'Forward Kinematics' },
                  { id: 8, name: language === 'zh' ? '逆向运动学' : 'Inverse Kinematics' },
                  { id: 9, name: language === 'zh' ? '雅可比矩阵' : 'Jacobian' },
                  { id: 10, name: language === 'zh' ? '动力学' : 'Dynamics' }
                ].map((module) => (
                  <div key={module.id} className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/50">
                    <span className="text-blue-400 font-mono text-sm">{module.id}.</span>
                    <span className="ml-2 text-gray-300">{module.name}</span>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {language === 'zh' ? '使用说明' : 'Usage Guide'}
              </h2>
              <ol className="list-decimal list-inside space-y-2">
                <li>{language === 'zh' ? '从知识地图选择感兴趣的模块' : 'Select a module of interest from the knowledge map'}</li>
                <li>{language === 'zh' ? '使用右侧控制面板调整参数' : 'Use the right control panel to adjust parameters'}</li>
                <li>{language === 'zh' ? '观察中央3D可视化的实时变化' : 'Observe real-time changes in the central 3D visualization'}</li>
                <li>{language === 'zh' ? '阅读左侧概念卡片理解理论' : 'Read concept cards on the left to understand theory'}</li>
                <li>{language === 'zh' ? '完成底部的概念检查测试理解' : 'Complete concept checks at the bottom to test understanding'}</li>
              </ol>
            </section>

            <div className="mt-8 flex justify-center gap-4">
              <Link to="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  {language === 'zh' ? '返回首页' : 'Back to Home'}
                </motion.button>
              </Link>
              <Link to="/modules">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                >
                  {language === 'zh' ? '浏览所有模块' : 'Browse All Modules'}
                </motion.button>
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;
