import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { learningPath } from '../data/modules';

const About = () => {
  const { t, L } = useLanguage();

  const techStack = [
    { name: 'React 19 + TS', desc: L('Frontend Framework', '前端框架'), color: 'text-blue-400' },
    { name: 'Three.js', desc: L('3D Rendering', '3D渲染'), color: 'text-green-400' },
    { name: 'Framer Motion', desc: L('Animation', '动画'), color: 'text-purple-400' },
    { name: 'KaTeX', desc: L('Math Rendering', '数学渲染'), color: 'text-yellow-400' },
    { name: 'Tailwind CSS', desc: L('Styling', '样式'), color: 'text-cyan-400' },
    { name: 'Vite', desc: L('Build Tool', '构建工具'), color: 'text-red-400' },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark via-engineering-blue to-engineering-dark p-4 sm:p-8">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="bg-gray-900/70 backdrop-blur-sm rounded-xl p-4 sm:p-8 border-2 border-gray-700"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            {L('About This Project', '关于本项目')}
          </h1>

          <div className="space-y-6 text-gray-300">
            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {L('Project Overview', '项目简介')}
              </h2>
              <p className="leading-relaxed">
                {L(
                  '"Mechanics & Mechanisms Interactive Visualization System" is an interactive educational platform focused on robotics and mechanical systems. Through 3D visualization and real-time interaction, it helps students and engineers understand complex mechanical and kinematic concepts more intuitively.',
                  '《Mechanics & Mechanisms 可视化交互教学网页系统》是一个专注于机器人学和机械系统的交互式教育平台。通过3D可视化和实时交互，帮助学生和工程师更直观地理解复杂的机械和运动学概念。',
                )}
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {L('Core Features', '核心功能')}
              </h2>
              <ul className="list-disc list-inside space-y-2">
                <li>
                  {L(
                    '10 interactive modules covering from basic rotation to advanced dynamics',
                    '10个交互式模块，涵盖从基础旋转到高级动力学',
                  )}
                </li>
                <li>{L('Real-time 3D visualization using Three.js', '实时3D可视化，使用Three.js渲染')}</li>
                <li>{L('Complete bilingual support (Chinese/English)', '完整的中英文双语支持')}</li>
                <li>{L('Mathematical formula display using KaTeX', '数学公式展示，使用KaTeX渲染')}</li>
                <li>{L('Interactive quizzes and progress tracking', '交互式测验与学习进度追踪')}</li>
                <li>{L('Responsive design supporting multiple devices', '响应式设计，支持多种设备')}</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {L('Technology Stack', '技术栈')}
              </h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {techStack.map((tech) => (
                  <div key={tech.name} className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
                    <h3 className={`text-sm font-semibold ${tech.color}`}>{tech.name}</h3>
                    <p className="text-xs text-gray-400">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {L('Module List', '模块列表')}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {learningPath.map((module) => (
                  <Link
                    key={module.id}
                    to={`/module/${module.id}`}
                    className="bg-gray-800/30 rounded-lg p-3 border border-gray-700/50 hover:border-blue-600/50 transition-colors"
                  >
                    <span className="text-blue-400 font-mono text-sm">{module.order}.</span>
                    <span className="ml-2 text-gray-300">{t(module.shortTitle)}</span>
                  </Link>
                ))}
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-blue-400 mb-3">
                {L('Usage Guide', '使用说明')}
              </h2>
              <ol className="list-decimal list-inside space-y-2">
                <li>{L('Select a module of interest from the knowledge map', '从知识地图选择感兴趣的模块')}</li>
                <li>{L('Use the right control panel to adjust parameters', '使用右侧控制面板调整参数')}</li>
                <li>{L('Observe real-time changes in the central 3D visualization', '观察中央3D可视化的实时变化')}</li>
                <li>{L('Read concept cards on the left to understand theory', '阅读左侧概念卡片理解理论')}</li>
                <li>{L('Complete the quiz at the bottom to test understanding and track progress', '完成底部测验检验理解程度并记录进度')}</li>
              </ol>
            </section>

            <div className="mt-8 flex justify-center gap-4 flex-wrap">
              <Link to="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  {L('Back to Home', '返回首页')}
                </motion.button>
              </Link>
              <Link to="/modules">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-purple-600 text-white rounded-lg font-semibold hover:bg-purple-700 transition-colors"
                >
                  {L('Browse All Modules', '浏览所有模块')}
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
