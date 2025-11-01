import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import modulesData from '../data/modules.json';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const AllModules = () => {
  const { t, language } = useLanguage();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [hoveredModule, setHoveredModule] = useState(null);

  const categories = {
    all: { label: language === 'zh' ? '全部模块' : 'All Modules', color: 'gray' },
    kinematics: { label: t(translations.categories.kinematics), color: 'blue' },
    dynamics: { label: t(translations.categories.dynamics), color: 'purple' }
  };

  const filteredModules = selectedCategory === 'all'
    ? modulesData.modules
    : modulesData.modules.filter(m => m.category === selectedCategory);

  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark via-engineering-blue to-engineering-dark p-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            {language === 'zh' ? '所有模块' : 'All Modules'}
          </h1>
          <p className="text-xl text-gray-400">
            {language === 'zh' ? '探索完整的机械与机构学习路径' : 'Explore the complete Mechanics & Mechanisms learning path'}
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex justify-center gap-4 mb-12"
        >
          {Object.entries(categories).map(([key, category]) => (
            <motion.button
              key={key}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(key)}
              className={`px-6 py-3 rounded-lg font-semibold transition-all ${
                selectedCategory === key
                  ? `bg-${category.color}-600 text-white shadow-lg shadow-${category.color}-500/30`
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
          {filteredModules.map((module, index) => (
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
                  ${hoveredModule === module.id
                    ? 'border-blue-500 shadow-lg shadow-blue-500/20 scale-105'
                    : 'border-gray-700 hover:border-blue-600/50'
                  }
                `}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                whileHover={{ y: -5 }}
              >
                {/* Level Badge */}
                <div className="absolute top-4 right-4">
                  <div className={`
                    px-3 py-1 rounded-full text-xs font-semibold
                    ${module.level === 'beginner' ? 'bg-green-600/20 text-green-400 border border-green-600/50' :
                      module.level === 'intermediate' ? 'bg-yellow-600/20 text-yellow-400 border border-yellow-600/50' :
                      'bg-red-600/20 text-red-400 border border-red-600/50'}
                  `}>
                    {module.level === 'beginner' ? (language === 'zh' ? '基础' : 'Basic') :
                     module.level === 'intermediate' ? (language === 'zh' ? '中级' : 'Inter') :
                     (language === 'zh' ? '高级' : 'Adv')}
                  </div>
                </div>

                {/* Module Number */}
                <div className="flex items-center mb-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold text-xl">
                    {module.order}
                  </div>
                </div>

                {/* Module Title */}
                <h4 className="text-xl font-bold text-white mb-2">
                  {t(translations.moduleCards[module.id].shortTitle)}
                </h4>

                {/* Module Description */}
                <p className="text-sm text-gray-400 mb-4">
                  {t(translations.moduleCards[module.id].description)}
                </p>

                {/* Tags */}
                <div className="flex flex-wrap gap-2 mt-4">
                  {module.tags && module.tags.slice(0, 3).map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-1 bg-gray-800/50 text-gray-400 text-xs rounded border border-gray-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Progress Indicator (Placeholder) */}
                <div className="mt-4 pt-4 border-t border-gray-700">
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{language === 'zh' ? '预计时长' : 'Duration'}: {module.duration || '15-20min'}</span>
                    <motion.span
                      className="text-blue-400 font-semibold"
                      animate={hoveredModule === module.id ? { x: [0, 5, 0] } : {}}
                      transition={{ duration: 0.5, repeat: hoveredModule === module.id ? Infinity : 0 }}
                    >
                      {language === 'zh' ? '开始学习 →' : 'Start →'}
                    </motion.span>
                  </div>
                </div>
              </motion.div>
            </Link>
          ))}
        </motion.div>

        {/* Statistics */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="bg-gray-900/70 backdrop-blur-sm rounded-xl p-6 border-2 border-gray-700 text-center">
            <div className="text-4xl font-bold text-blue-400 mb-2">10</div>
            <div className="text-gray-400">{language === 'zh' ? '交互式模块' : 'Interactive Modules'}</div>
          </div>
          <div className="bg-gray-900/70 backdrop-blur-sm rounded-xl p-6 border-2 border-gray-700 text-center">
            <div className="text-4xl font-bold text-purple-400 mb-2">2</div>
            <div className="text-gray-400">{language === 'zh' ? '核心分类' : 'Core Categories'}</div>
          </div>
          <div className="bg-gray-900/70 backdrop-blur-sm rounded-xl p-6 border-2 border-gray-700 text-center">
            <div className="text-4xl font-bold text-green-400 mb-2">100%</div>
            <div className="text-gray-400">{language === 'zh' ? '完整覆盖' : 'Complete Coverage'}</div>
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
              ← {language === 'zh' ? '返回知识地图' : 'Back to Knowledge Map'}
            </motion.button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AllModules;
