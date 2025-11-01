import React, { useState, useMemo, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Line, Text } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay, FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import { forwardKinematics2R, deg2rad, rad2deg } from '../../utils/mathUtils';
import * as THREE from 'three';
import { useLanguage } from '../../contexts/LanguageContext';
import { moduleTranslations } from '../../translations/modules';

const RobotArm2R = ({ theta1, theta2, l1 = 2, l2 = 1.5, showTrace = false, tracePoints = [] }) => {
  // Joint 1 position (base)
  const j1 = [0, 0, 0];

  // Joint 2 position (elbow)
  const j2 = [
    l1 * Math.cos(theta1),
    l1 * Math.sin(theta1),
    0
  ];

  // End-effector position
  const ee = [
    l1 * Math.cos(theta1) + l2 * Math.cos(theta1 + theta2),
    l1 * Math.sin(theta1) + l2 * Math.sin(theta1 + theta2),
    0
  ];

  return (
    <group>
      {/* Base */}
      <mesh position={j1}>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 16]} />
        <meshStandardMaterial color="#4b5563" />
      </mesh>

      {/* Link 1 */}
      <Line
        points={[j1, j2]}
        color="#ef4444"
        lineWidth={5}
      />
      <mesh position={j2}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>

      {/* Link 2 */}
      <Line
        points={[j2, ee]}
        color="#22c55e"
        lineWidth={5}
      />
      <mesh position={ee}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#16a34a" />
      </mesh>

      {/* End-effector marker */}
      <mesh position={ee}>
        <coneGeometry args={[0.08, 0.2, 16]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>

      {/* Coordinate frame at base */}
      <arrowHelper
        args={[
          new THREE.Vector3(1, 0, 0),
          new THREE.Vector3(...j1),
          0.5,
          0xff0000
        ]}
      />
      <arrowHelper
        args={[
          new THREE.Vector3(0, 1, 0),
          new THREE.Vector3(...j1),
          0.5,
          0x00ff00
        ]}
      />

      {/* Trace path */}
      {showTrace && tracePoints.length > 1 && (
        <Line
          points={tracePoints}
          color="#3b82f6"
          lineWidth={2}
          opacity={0.6}
          transparent
        />
      )}

      {/* Labels */}
      <Text
        position={[j2[0] / 2, j2[1] / 2 + 0.3, 0]}
        fontSize={0.15}
        color="#ef4444"
      >
        L1
      </Text>
      <Text
        position={[(j2[0] + ee[0]) / 2, (j2[1] + ee[1]) / 2 + 0.3, 0]}
        fontSize={0.15}
        color="#22c55e"
      >
        L2
      </Text>
    </group>
  );
};

const Scene3D = ({ theta1, theta2, showTrace, tracePoints }) => {
  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.8} />

      {/* Ground plane */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1a2332" opacity={0.5} transparent />
      </mesh>

      {/* Grid */}
      <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -0.2, 0]} />

      <RobotArm2R
        theta1={theta1}
        theta2={theta2}
        l1={2}
        l2={1.5}
        showTrace={showTrace}
        tracePoints={tracePoints}
      />

      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        target={[1.5, 1, 0]}
      />
    </>
  );
};

const ForwardKinematicsModule = () => {
  const { t } = useLanguage();
  const trans = moduleTranslations.forwardKinematics;

  const [theta1, setTheta1] = useState(45);
  const [theta2, setTheta2] = useState(30);
  const [showTrace, setShowTrace] = useState(false);
  const [tracePoints, setTracePoints] = useState([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const l1 = 2;
  const l2 = 1.5;

  const fk = useMemo(
    () => forwardKinematics2R(deg2rad(theta1), deg2rad(theta2), l1, l2),
    [theta1, theta2]
  );

  // Update trace when showTrace is enabled
  useEffect(() => {
    if (showTrace) {
      setTracePoints(prev => {
        const newPoints = [...prev, [fk.x, fk.y, 0]];
        // Keep only last 100 points
        return newPoints.slice(-100);
      });
    }
  }, [fk.x, fk.y, showTrace]);

  const clearTrace = () => {
    setTracePoints([]);
  };

  const animateCircle = () => {
    setIsAnimating(true);
    setShowTrace(true);
    clearTrace();

    let angle = 0;
    const interval = setInterval(() => {
      angle += 2;
      setTheta1(45 + 30 * Math.sin(deg2rad(angle)));
      setTheta2(30 + 30 * Math.cos(deg2rad(angle)));

      if (angle >= 360) {
        clearInterval(interval);
        setIsAnimating(false);
      }
    }, 30);
  };

  const resetPose = () => {
    setTheta1(45);
    setTheta2(30);
    clearTrace();
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={t(trans.whatIsFK)} type="info">
        {t(trans.fkDesc)}
      </ConceptCard>

      <ConceptCard title={t(trans.planarRobot)} type="success">
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li><span className="text-red-400">{t(trans.link1)}</span>: {t(trans.length)} L₁ = {l1}m</li>
          <li><span className="text-green-400">{t(trans.link2)}</span>: {t(trans.length)} L₂ = {l2}m</li>
          <li>{t(trans.twoRevoluteJoints)}</li>
          <li>{t(trans.planarMotion)}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={t(trans.equations)} type="info">
        <div className="text-xs font-mono space-y-1">
          <p>x = L₁cos(θ₁) + L₂cos(θ₁+θ₂)</p>
          <p>y = L₁sin(θ₁) + L₂sin(θ₁+θ₂)</p>
          <p>φ = θ₁ + θ₂</p>
        </div>
      </ConceptCard>

      <ConceptCard title={t(trans.workspace)} type="warning">
        {t(trans.workspaceDesc)}
        <ul className="list-disc list-inside text-sm mt-2">
          <li>{t(trans.maxReach)}: L₁ + L₂ = {l1 + l2}m</li>
          <li>{t(trans.minReach)}: |L₁ - L₂| = {Math.abs(l1 - l2)}m</li>
        </ul>
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 4, 6], fov: 50 }}>
        <Scene3D
          theta1={deg2rad(theta1)}
          theta2={deg2rad(theta2)}
          showTrace={showTrace}
          tracePoints={tracePoints}
        />
      </Canvas>

      {/* Overlay controls */}
      <div className="absolute top-4 right-4 bg-gray-900/80 rounded-lg p-3 backdrop-blur-sm">
        <div className="text-white text-sm space-y-2">
          <div className="flex items-center justify-between">
            <span>{t(trans.showTrace)}</span>
            <input
              type="checkbox"
              checked={showTrace}
              onChange={(e) => {
                setShowTrace(e.target.checked);
                if (!e.target.checked) clearTrace();
              }}
              className="ml-2"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <div className="space-y-3">
        <Slider
          label={`θ₁ (${t(trans.joint1)})`}
          value={theta1}
          onChange={setTheta1}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />
        <Slider
          label={`θ₂ (${t(trans.joint2)})`}
          value={theta2}
          onChange={setTheta2}
          min={-180}
          max={180}
          unit="°"
          color="green"
        />

        <div className="grid grid-cols-2 gap-2">
          <Button onClick={resetPose} variant="outline" size="sm">
            {t(trans.resetPose)}
          </Button>
          <Button onClick={clearTrace} variant="secondary" size="sm">
            {t(trans.clearTrace)}
          </Button>
        </div>

        <Button
          onClick={animateCircle}
          variant="primary"
          size="sm"
          fullWidth
          disabled={isAnimating}
        >
          {isAnimating ? t(trans.animating) : t(trans.animatePath)}
        </Button>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <h3 className="text-sm font-semibold text-blue-400 mb-3">
          {t(trans.endEffectorPose)}
        </h3>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{t(trans.positionX)}:</span>
            <span className="font-mono text-white">{fk.x.toFixed(3)} m</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{t(trans.positionY)}:</span>
            <span className="font-mono text-white">{fk.y.toFixed(3)} m</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{t(trans.orientation)}:</span>
            <span className="font-mono text-white">{rad2deg(fk.phi).toFixed(2)}°</span>
          </div>
        </div>

        <FormulaDisplay
          formula={`\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} ${fk.x.toFixed(2)} \\\\ ${fk.y.toFixed(2)} \\end{bmatrix}`}
          label={t(trans.positionVector)}
        />

        <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
          <p className="text-xs text-gray-400">
            {t(trans.distanceFromOrigin)}:
          </p>
          <p className="text-sm font-mono text-white mt-1">
            {Math.sqrt(fk.x * fk.x + fk.y * fk.y).toFixed(3)} m
          </p>
        </div>
      </div>
    </div>
  );

  const bottomBar = (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 mb-3">
        {t(trans.quickConceptCheck)}
      </h3>
      <p className="text-sm text-gray-300 mb-2">
        {t(trans.fkQuestion)}
      </p>
      <p className="text-xs text-gray-500">
        {t(trans.answer)}: L₁ + L₂ = {l1 + l2} {t(trans.fkAnswer)}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={t(trans.title)}
      description={t(trans.description)}
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={bottomBar}
      linkedModules={[
        { id: 'dh-parameters', title: 'DH Parameters' },
        { id: 'inverse-kinematics', title: 'Inverse Kinematics' },
        { id: 'jacobian', title: 'Jacobian' }
      ]}
    />
  );
};

export default ForwardKinematicsModule;
