import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import Navigation from './components/layout/Navigation';
import Home from './pages/Home';
import About from './pages/About';
import AllModules from './pages/AllModules';
import RotationMatrixModule from './components/modules/RotationMatrixModule';
import ForwardKinematicsModule from './components/modules/ForwardKinematicsModule';
import EulerAnglesModule from './components/modules/EulerAnglesModule';
import InverseKinematicsModule from './components/modules/InverseKinematicsModule';
import HomogeneousTransformModule from './components/modules/HomogeneousTransformModule';
import AxisAngleModule from './components/modules/AxisAngleModule';
import QuaternionModule from './components/modules/QuaternionModule';
import DHParametersModule from './components/modules/DHParametersModule';
import JacobianModule from './components/modules/JacobianModule';
import DynamicsModule from './components/modules/DynamicsModule';
import './index.css';

function App() {
  return (
    <LanguageProvider>
      <Router>
        <div className="min-h-screen bg-engineering-dark">
          <Navigation />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/modules" element={<AllModules />} />
            <Route path="/module/rotation-matrix" element={<RotationMatrixModule />} />
            <Route path="/module/euler-angles" element={<EulerAnglesModule />} />
            <Route path="/module/axis-angle" element={<AxisAngleModule />} />
            <Route path="/module/quaternion" element={<QuaternionModule />} />
            <Route path="/module/homogeneous-transform" element={<HomogeneousTransformModule />} />
            <Route path="/module/dh-parameters" element={<DHParametersModule />} />
            <Route path="/module/forward-kinematics" element={<ForwardKinematicsModule />} />
            <Route path="/module/inverse-kinematics" element={<InverseKinematicsModule />} />
            <Route path="/module/jacobian" element={<JacobianModule />} />
            <Route path="/module/dynamics" element={<DynamicsModule />} />
            {/* Placeholder routes for other modules */}
            <Route path="/module/:moduleId" element={<ModulePlaceholder />} />
          </Routes>
        </div>
      </Router>
    </LanguageProvider>
  );
}

// Placeholder component for modules not yet implemented
const ModulePlaceholder = () => {
  const { t } = useLanguage();
  const translations = require('./translations').default;

  return (
    <div className="min-h-screen bg-gradient-to-br from-engineering-dark to-engineering-blue flex items-center justify-center p-8">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-white mb-4">
          {t(translations.module.comingSoon)}
        </h1>
        <p className="text-gray-400 mb-8">
          {t(translations.module.comingSoonDesc)}
        </p>
        <a
          href="/"
          className="px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors inline-block"
        >
          {t(translations.module.backHome)}
        </a>
      </div>
    </div>
  );
};

export default App;
