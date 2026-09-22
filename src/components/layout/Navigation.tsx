import { useState } from 'react';
import { motion } from 'framer-motion';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import { translations } from '../../translations';

const Navigation = () => {
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { language, toggleLanguage, t, L } = useLanguage();
  const { percentComplete } = useProgress();

  const navItems = [
    { path: '/', label: t(translations.nav.knowledgeMap) },
    { path: '/modules', label: t(translations.nav.allModules) },
  ];

  return (
    <nav className="bg-engineering-blue border-b border-gray-700 sticky top-0 z-50 backdrop-blur-sm bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-3">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center"
              >
                <span className="text-white font-bold text-xl">M</span>
              </motion.div>
              <div>
                <h1 className="text-xl font-bold text-white">{t(translations.nav.title)}</h1>
                <p className="text-xs text-gray-400">{t(translations.nav.subtitle)}</p>
              </div>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="relative px-3 py-2 text-sm font-medium text-gray-300 hover:text-white transition-colors"
              >
                {item.label}
                {location.pathname === item.path && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-500"
                  />
                )}
              </Link>
            ))}
          </div>

          <div className="flex items-center space-x-3">
            {percentComplete > 0 && (
              <span className="hidden sm:inline px-3 py-1 text-xs font-semibold text-green-300 bg-green-600/20 rounded-full border border-green-600/40">
                {percentComplete}% {L('complete', '已完成')}
              </span>
            )}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={toggleLanguage}
              className="px-4 py-2 text-sm font-medium text-white bg-purple-600 rounded-lg hover:bg-purple-700 transition-colors"
              aria-label="Toggle language"
            >
              {language === 'en' ? '中文' : 'English'}
            </motion.button>
            <Link to="/about">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 transition-colors"
              >
                {t(translations.nav.about)}
              </motion.button>
            </Link>
            <button
              className="md:hidden text-gray-300 hover:text-white px-2"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Menu"
            >
              ☰
            </button>
          </div>
        </div>
        {mobileMenuOpen && (
          <div className="md:hidden pb-3 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                onClick={() => setMobileMenuOpen(false)}
                className="block px-3 py-2 text-sm font-medium text-gray-300 hover:text-white rounded-lg hover:bg-white/5"
              >
                {item.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
