import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { modules, difficultyForLevel, type ModuleDifficulty } from '../data/modules';
import { useLanguage } from '../contexts/LanguageContext';
import { useProgress } from '../contexts/ProgressContext';
import { translations } from '../translations';

type CategoryFilter = 'all' | 'kinematics' | 'dynamics';

const difficultyStyles: Record<ModuleDifficulty, string> = {
  beginner: 'bg-green-600/20 text-green-400 border-green-600/50',
  intermediate: 'bg-yellow-600/20 text-yellow-400 border-yellow-600/50',
  advanced: 'bg-red-600/20 text-red-400 border-red-600/50',
};

const AllModules = () => {
  const { t, L } = useLanguage();
  const { isCompleted, percentComplete, completed } = useProgress();
  const [selectedCategory, setSelectedCategory] = useState<CategoryFilter>('all');
  const [hoveredModule, setHoveredModule] = useState<string | null>(null);

  const categories: { key: CategoryFilter; label: string; activeClass: string }[] = [
    { key: 'all', label: L('All Modules', '全部模块'), activeClass: 'bg-gray-600 shadow-gray-500/30' },
    { key: 'kinematics', label: t(translations.categories.kinematics), activeClass: 'bg-blue-600 shadow-blue-500/30' },
    { key: 'dynamics', label: t(translations.categories.dynamics), activeClass: 'bg-purple-600 shadow-purple-500/30' },
  ];

  const difficultyLabel = (d: ModuleDifficulty) =>
    d === 'beginner' ? L('Basic', '基础') : d === 'intermediate' ? L('Intermediate', '中级') : L('Advanced', '高级');

  const filteredModules =
    selectedCategory === 'all' ? modules : modules.filter((m) => m.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark via-engineering-blue to-engineering-dark p-4 sm:p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            {L('All Modules', '所有模块')}
          </h1>
          <p className="text-xl text-gray-400">
            {L(
              'Explore the complete Mechanics & Mechanisms learning path',
              '探索完整的机械与机构学习路径',
            )}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12 flex-wrap"
        >
          {categories.map((category) => (
            <motion.button
              key={category.key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.key)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedCategory === category.key
                  ? `${category.activeClass} text-white shadow-lg`
                  : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
              }`}
            >
              {category.label}
            </motion.button>
          ))}
        </motion.div>

        {/* Modules Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
        >
          {filteredModules.map((module, index) => {
            const difficulty = difficultyForLevel(module.level);
            return (
              <Link
                key={module.id}
                to={`/module/${module.id}`}
                onMouseEnter={() => setHoveredModule(module.id)}
                onMouseLeave={() => setHoveredModule(null)}
              >
                <motion.div
                  className={`
                    relative bg-gray-900/70 backdrop-blur-sm rounded-xl p-6 h-full
                    border-2 transition-all duration-300 cursor-pointer
                    ${
                      hoveredModule === module.id
                        ? 'border-blue-500 shadow-lg shadow-blue-500/20 scale-105'
                        : 'border-gray-700 hover:border-blue-600/50'
                    }
                  `}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: index * 0.05 }}
                  whileHover={{ y: -5 }}
                >
                  {/* Difficulty Badge */}
                  <div className="absolute top-4 right-4 flex items-center gap-2">
                    {isCompleted(module.id) && (
                      <span className="px-2 py-1 rounded-full text-xs font-semibold bg-green-600/20 text-green-400 border border-green-600/50">
                        {L('✓ Done', '✓ 完成')}
                      </span>
                    )}
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${difficultyStyles[difficulty]}`}
                    >
                      {difficultyLabel(difficulty)}
                    </div>
                  </div>

                  {/* Module Number */}
                  <div className="flex items-center mb-4">
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                      {module.order}
                    </div>
                  </div>

                  {/* Module Title */}
                  <h4 className="text-xl font-bold text-white mb-2">{t(module.shortTitle)}</h4>

                  {/* Module Description */}
                  <p className="text-sm text-gray-400 mb-4">{t(module.description)}</p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-4">
                    {module.tags.slice(0, 3).map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 bg-gray-800/50 text-gray-400 text-xs rounded border border-gray-700"
                      >
                        {t(tag)}
                      </span>
                    ))}
                  </div>

                  {/* Duration + Start */}
                  <div className="mt-4 pt-4 border-t border-gray-700">
                    <div className="flex items-center justify-between text-xs text-gray-500">
                      <span>
                        {L('Duration', '预计时长')}: {module.durationMinutes}
                        {L(' min', ' 分钟')}
                      </span>
                      <motion.span
                        className="text-blue-400 font-semibold"
                        animate={hoveredModule === module.id ? { x: [0, 5, 0] } : {}}
                        transition={{
                          duration: 0.5,
                          repeat: hoveredModule === module.id ? Infinity : 0,
                        }}
                      >
                        {isCompleted(module.id)
                          ? L('Review →', '复习 →')
                          : L('Start →', '开始学习 →')}
                      </motion.span>
                    </div>
                  </div>
                </motion.div>
              </Link>
            );
          })}
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-gray-900/70 backdrop-blur-sm rounded-xl p-6 border-2 border-gray-700 text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">{modules.length}</div>
            <div className="text-gray-400">{L('Interactive Modules', '交互式模块')}</div>
          </div>
          <div className="bg-gray-900/70 backdrop-blur-sm rounded-xl p-6 border-2 border-gray-700 text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">2</div>
            <div className="text-gray-400">{L('Core Categories', '核心分类')}</div>
          </div>
          <div className="bg-gray-900/70 backdrop-blur-sm rounded-xl p-6 border-2 border-gray-700 text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">
              {completed.size}/{modules.length}
            </div>
            <div className="text-gray-400">{L('Completed', '已完成')} ({percentComplete}%)</div>
          </div>
        </motion.div>

        {/* Back Button */}
        <div className="mt-12 text-center">
          <Link to="/">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-8 py-3 bg-gray-800 text-white rounded-lg font-semibold hover:bg-gray-700 transition-colors border-2 border-gray-700"
            >
              ← {L('Back to Knowledge Map', '返回知识地图')}
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AllModules;
