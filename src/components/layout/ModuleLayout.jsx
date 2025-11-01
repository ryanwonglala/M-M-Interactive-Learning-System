import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const ModuleLayout = ({
  title,
  description,
  leftPanel,
  centerCanvas,
  rightPanel,
  bottomBar,
  linkedModules = []
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark to-engineering-blue">
      {/* Header */}
      <motion.div
        className="bg-gray-900/50 border-b border-gray-700 px-6 py-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        <div className="max-w-7xl mx-auto">
          <Link
            to="/"
            className="text-sm text-blue-400 hover:text-blue-300 mb-2 inline-block"
          >
            ← Back to Knowledge Map
          </Link>
          <h1 className="text-3xl font-bold text-white mb-2">{title}</h1>
          <p className="text-gray-400">{description}</p>
        </div>
      </motion.div>

      {/* Main Content Grid */}
      <div className="max-w-7xl mx-auto px-6 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-[calc(100vh-220px)]">
          {/* Left Panel - Concept Explanation */}
          <motion.div
            className="lg:col-span-3 bg-gray-900/50 rounded-lg p-6 overflow-y-auto border border-gray-700"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h2 className="text-lg font-semibold text-blue-400 mb-4 flex items-center">
              <span className="mr-2">📖</span>
              Concepts
            </h2>
            {leftPanel}
          </motion.div>

          {/* Center Canvas - Main Visualization */}
          <motion.div
            className="lg:col-span-6 bg-gray-900/30 rounded-lg overflow-hidden border border-gray-700 relative"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {centerCanvas}
          </motion.div>

          {/* Right Panel - Math Display */}
          <motion.div
            className="lg:col-span-3 bg-gray-900/50 rounded-lg p-6 overflow-y-auto border border-gray-700"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <h2 className="text-lg font-semibold text-blue-400 mb-4 flex items-center">
              <span className="mr-2">∑</span>
              Mathematics
            </h2>
            {rightPanel}
          </motion.div>
        </div>

        {/* Bottom Bar - Quiz/Links */}
        {(bottomBar || linkedModules.length > 0) && (
          <motion.div
            className="mt-6 bg-gray-900/50 rounded-lg p-6 border border-gray-700"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            {bottomBar}

            {linkedModules.length > 0 && (
              <div className="mt-4">
                <h3 className="text-sm font-semibold text-gray-400 mb-3">
                  Related Concepts:
                </h3>
                <div className="flex flex-wrap gap-2">
                  {linkedModules.map((module) => (
                    <Link
                      key={module.id}
                      to={`/module/${module.id}`}
                      className="px-3 py-1 text-sm bg-blue-600/20 text-blue-400 rounded-full hover:bg-blue-600/30 transition-colors border border-blue-600/50"
                    >
                      {module.title}
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ModuleLayout;
