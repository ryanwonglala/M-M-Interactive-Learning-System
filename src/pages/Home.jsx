import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import modulesData from '../data/modules.json';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../translations';

const Home = () => {
  const { t } = useLanguage();
  const [hoveredModule, setHoveredModule] = useState(null);

  const categories = {
    kinematics: { label: t(translations.categories.kinematics), color: 'blue' },
    dynamics: { label: t(translations.categories.dynamics), color: 'purple' }
  };

  const modulesByCategory = modulesData.modules.reduce((acc, module) => {
    if (!acc[module.category]) {
      acc[module.category] = [];
    }
    acc[module.category].push(module);
    return acc;
  }, {});

  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark via-engineering-blue to-engineering-dark p-8">
      {/* Hero Section */}
      <motion.div
        className="max-w-6xl mx-auto text-center mb-16"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
          {t(translations.home.title)}
        </h1>
        <p className="text-xl text-gray-400 mb-2">
          {t(translations.home.subtitle)}
        </p>
        <p className="text-md text-gray-500">
          {t(translations.home.description)}
        </p>

        <div className="mt-8 flex justify-center gap-4">
          <Link to="/module/rotation-matrix">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold cursor-pointer hover:bg-blue-700 transition-colors"
            >
              {t(translations.home.startLearning)}
            </motion.div>
          </Link>
        </div>
      </motion.div>

      {/* Knowledge Flow Map */}
      <motion.div
        className="max-w-6xl mx-auto"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <h2 className="text-3xl font-bold text-white mb-8 text-center">
          {t(translations.home.knowledgeFlowMap)}
        </h2>

        {Object.entries(modulesByCategory).map(([category, modules]) => (
          <div key={category} className="mb-12">
            <motion.h3
              className={`text-2xl font-semibold mb-6 text-${categories[category].color}-400 flex items-center`}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <span className="mr-3">
                {category === 'kinematics' ? '🔄' : '⚡'}
              </span>
              {categories[category].label}
            </motion.h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {modules.map((module, index) => (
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
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    whileHover={{ y: -5 }}
                  >
                    {/* Level Badge */}
                    <div className="absolute top-4 right-4">
                      <span className="px-2 py-1 text-xs font-semibold bg-blue-600/30 text-blue-300 rounded-full">
                        {t(translations.home.level)} {module.level}
                      </span>
                    </div>

                    <h4 className="text-xl font-bold text-white mb-3 pr-16">
                      {t(translations.moduleCards[module.id].shortTitle)}
                    </h4>

                    <p className="text-sm text-gray-400 mb-4 line-clamp-2">
                      {t(translations.moduleCards[module.id].description)}
                    </p>

                    {/* Key Concepts */}
                    <div className="space-y-2">
                      {module.concepts.slice(0, 2).map((concept, i) => (
                        <div
                          key={i}
                          className="text-xs text-gray-500 flex items-start"
                        >
                          <span className="mr-2 text-blue-400">•</span>
                          <span className="line-clamp-1">{concept}</span>
                        </div>
                      ))}
                    </div>

                    {/* Linked Modules Indicator */}
                    {module.linkedModules.length > 0 && (
                      <div className="mt-4 pt-4 border-t border-gray-700">
                        <p className="text-xs text-gray-600">
                          {t(translations.home.linksTo)} {module.linkedModules.length} {module.linkedModules.length > 1 ? t(translations.home.otherConceptsPlural) : t(translations.home.otherConcepts)}
                        </p>
                      </div>
                    )}
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        ))}
      </motion.div>

      {/* Learning Path Visualization */}
      <motion.div
        className="max-w-6xl mx-auto mt-16 p-8 bg-gray-900/50 rounded-xl border border-gray-700"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
      >
        <h3 className="text-2xl font-bold text-white mb-4 text-center">
          {t(translations.home.suggestedPath)}
        </h3>
        <p className="text-gray-400 text-center mb-6">
          {t(translations.home.pathDescription)}
        </p>

        <div className="flex flex-wrap justify-center gap-3 items-center">
          {modulesData.modules.slice(0, 7).map((module, index) => (
            <React.Fragment key={module.id}>
              <Link to={`/module/${module.id}`}>
                <motion.div
                  className="px-4 py-2 bg-blue-600/20 text-blue-300 rounded-lg border border-blue-600/50 hover:bg-blue-600/30 transition-colors text-sm font-medium"
                  whileHover={{ scale: 1.05 }}
                >
                  {t(translations.moduleCards[module.id].shortTitle)}
                </motion.div>
              </Link>
              {index < 6 && (
                <span className="text-gray-600 text-2xl">→</span>
              )}
            </React.Fragment>
          ))}
        </div>
      </motion.div>
    </div>
  );
};

export default Home;
