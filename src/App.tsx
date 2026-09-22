import { Suspense } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { ProgressProvider } from './contexts/ProgressContext';
import Navigation from './components/layout/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import AllModules from './pages/AllModules';
import { modules } from './data/modules';
import './index.css';

const PageLoader = () => (
  <div className="min-h-screen bg-gradient-to-br from-engineering-dark to-engineering-blue flex items-center justify-center">
    <div className="text-gray-400 text-sm animate-pulse">Loading…</div>
  </div>
);

const ModuleNotFound = () => {
  const { L } = useLanguage();
  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark to-engineering-blue flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          {L('Module Not Found', '模块不存在')}
        </h1>
        <p className="text-gray-400 mb-8">
          {L('This module does not exist yet.', '该模块还不存在。')}
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-block"
        >
          {L('Back to Home', '返回首页')}
        </Link>
      </div>
    </div>
  );
};

function App() {
  return (
    <LanguageProvider>
      <ProgressProvider>
        <Router>
          <div className="min-h-screen bg-engineering-dark">
            <Navigation />
            <Suspense fallback={<PageLoader />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/modules" element={<AllModules />} />
                {modules.map((m) => (
                  <Route key={m.id} path={`/module/${m.id}`} element={<m.Component />} />
                ))}
                <Route path="/module/:moduleId" element={<ModuleNotFound />} />
              </Routes>
            </Suspense>
          </div>
        </Router>
      </ProgressProvider>
    </LanguageProvider>
  );
}

export default App;
