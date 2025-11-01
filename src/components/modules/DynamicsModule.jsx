import React, { useState, useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line, Text } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import { deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import * as THREE from 'three';

const SimplePendulum = ({ theta, length = 2 }) => {
  const bob = [
    length * Math.sin(theta),
    -length * Math.cos(theta),
    0
  ];

  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[0.1, 16, 16]} />
        <meshStandardMaterial color="#4b5563" />
      </mesh>

      <Line points={[[0, 0, 0], bob]} color="#8b5cf6" lineWidth={3} />

      <mesh position={bob}>
        <sphereGeometry args={[0.3, 16, 16]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>

      <mesh position={bob}>
        <ringGeometry args={[0.31, 0.35, 32]} />
        <meshBasicMaterial color="#fbbf24" side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
};

const Scene3D = ({ theta }) => {
  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.8} />

      <mesh rotation={[0, 0, 0]} position={[0, 0, -0.5]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1a2332" opacity={0.3} transparent />
      </mesh>

      <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -3, 0]} rotation={[0, 0, Math.PI / 2]} />

      <Line
        points={[[-4, 0, 0], [4, 0, 0]]}
        color="#ffffff"
        lineWidth={5}
      />

      <SimplePendulum theta={theta} length={2} />

      <Line
        points={[[0, 0, 0], [0, -3, 0]]}
        color="#ef4444"
        lineWidth={2}
        dashed
        dashScale={10}
      />

      <OrbitControls enableDamping dampingFactor={0.05} target={[0, -1, 0]} />
    </>
  );
};

const DynamicsModule = () => {
  const { language } = useLanguage();

  const [isSimulating, setIsSimulating] = useState(false);
  const [theta, setTheta] = useState(45);
  const [omega, setOmega] = useState(0);
  const [g, setG] = useState(9.81);
  const [L, setL] = useState(2);
  const [damping, setDamping] = useState(0.1);

  useEffect(() => {
    if (!isSimulating) return;

    const dt = 0.016;
    const interval = setInterval(() => {
      setTheta(prev => {
        const thetaRad = deg2rad(prev);
        const alpha = (-g / L) * Math.sin(thetaRad) - damping * omega;

        const newOmega = omega + alpha * dt;
        setOmega(newOmega);

        return prev + newOmega * dt * (180 / Math.PI);
      });
    }, 16);

    return () => clearInterval(interval);
  }, [isSimulating, omega, g, L, damping]);

  const resetSimulation = () => {
    setIsSimulating(false);
    setTheta(45);
    setOmega(0);
  };

  const toggleSimulation = () => {
    setIsSimulating(!isSimulating);
  };

  const energy = useMemo(() => {
    const m = 1;
    const thetaRad = deg2rad(theta);
    const v = omega * L;

    const kinetic = 0.5 * m * v * v;
    const potential = m * g * L * (1 - Math.cos(thetaRad));
    const total = kinetic + potential;

    return { kinetic, potential, total };
  }, [theta, omega, g, L]);

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={language === 'zh' ? '动力学方程' : 'Dynamic Equations'} type="info">
        {language === 'zh' ? (
          <>
            动力学描述<strong>力/力矩</strong>与<strong>运动</strong>的关系：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              τ = M(q)q̈ + C(q,q̇)q̇ + G(q)
            </div>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>M(q)：惯性矩阵</li>
              <li>C(q,q̇)：科氏力和离心力</li>
              <li>G(q)：重力项</li>
            </ul>
          </>
        ) : (
          <>
            Dynamics describes the relationship between <strong>forces/torques</strong> and <strong>motion</strong>:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              τ = M(q)q̈ + C(q,q̇)q̇ + G(q)
            </div>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>M(q): Inertia matrix</li>
              <li>C(q,q̇): Coriolis and centrifugal</li>
              <li>G(q): Gravity term</li>
            </ul>
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '简单摆示例' : 'Simple Pendulum Example'} type="success">
        {language === 'zh' ? (
          <>
            单摆的运动方程：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              θ̈ = -(g/L)sin(θ) - bθ̇
            </div>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>g：重力加速度</li>
              <li>L：摆长</li>
              <li>b：阻尼系数</li>
            </ul>
          </>
        ) : (
          <>
            Equation of motion for simple pendulum:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              θ̈ = -(g/L)sin(θ) - bθ̇
            </div>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>g: Gravitational acceleration</li>
              <li>L: Pendulum length</li>
              <li>b: Damping coefficient</li>
            </ul>
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '能量守恒' : 'Energy Conservation'} type="info">
        {language === 'zh' ? (
          <>
            无阻尼时总能量守恒：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              E = K + U = 常数
            </div>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>K = ½mv²：动能</li>
              <li>U = mgL(1-cosθ)：势能</li>
            </ul>
          </>
        ) : (
          <>
            Total energy is conserved without damping:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              E = K + U = constant
            </div>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>K = ½mv²: Kinetic energy</li>
              <li>U = mgL(1-cosθ): Potential energy</li>
            </ul>
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '可视化说明' : 'Visualization Guide'} type="success">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-purple-400">紫色线</span>：摆杆</li>
            <li><span className="text-blue-400">蓝色球</span>：摆锤（质量）</li>
            <li><span className="text-yellow-400">黄色环</span>：速度指示</li>
            <li><span className="text-red-400">红色虚线</span>：重力方向</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-purple-400">Purple line</span>: Rod</li>
            <li><span className="text-blue-400">Blue sphere</span>: Bob (mass)</li>
            <li><span className="text-yellow-400">Yellow ring</span>: Velocity indicator</li>
            <li><span className="text-red-400">Red dashed</span>: Gravity direction</li>
          </ul>
        )}
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full">
      <Canvas camera={{ position: [5, 0, 5], fov: 50 }}>
        <Scene3D theta={deg2rad(theta)} />
      </Canvas>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
        <h3 className="text-sm font-semibold text-blue-400 mb-3">
          {language === 'zh' ? '仿真控制' : 'Simulation Control'}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={toggleSimulation}
            variant={isSimulating ? 'primary' : 'outline'}
            size="sm"
          >
            {isSimulating ?
              (language === 'zh' ? '暂停' : 'Pause') :
              (language === 'zh' ? '开始' : 'Start')}
          </Button>
          <Button onClick={resetSimulation} variant="outline" size="sm">
            {language === 'zh' ? '重置' : 'Reset'}
          </Button>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-green-400 mb-3">
        {language === 'zh' ? '物理参数' : 'Physical Parameters'}
      </h3>
      <div className="space-y-3">
        <Slider
          label={language === 'zh' ? '初始角度 θ₀' : 'Initial Angle θ₀'}
          value={theta}
          onChange={(val) => {
            setTheta(val);
            setOmega(0);
          }}
          min={-180}
          max={180}
          unit="°"
          color="blue"
          disabled={isSimulating}
        />
        <Slider
          label={language === 'zh' ? '重力 g' : 'Gravity g'}
          value={g}
          onChange={setG}
          min={0}
          max={20}
          step={0.1}
          unit="m/s²"
          color="red"
        />
        <Slider
          label={language === 'zh' ? '摆长 L' : 'Length L'}
          value={L}
          onChange={setL}
          min={0.5}
          max={4}
          step={0.1}
          unit="m"
          color="purple"
        />
        <Slider
          label={language === 'zh' ? '阻尼 b' : 'Damping b'}
          value={damping}
          onChange={setDamping}
          min={0}
          max={1}
          step={0.01}
          color="gray"
        />
      </div>

      <div className="border-t border-gray-700 pt-4">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <h4 className="text-xs font-semibold text-blue-400 mb-2">
            {language === 'zh' ? '当前状态' : 'Current State'}
          </h4>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">θ:</span>
            <span className="font-mono text-white">{theta.toFixed(2)}°</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">ω:</span>
            <span className="font-mono text-white">{omega.toFixed(3)} rad/s</span>
          </div>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2 mt-3">
          <h4 className="text-xs font-semibold text-yellow-400 mb-2">
            {language === 'zh' ? '能量分析' : 'Energy Analysis'}
          </h4>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{language === 'zh' ? '动能' : 'Kinetic'}:</span>
            <span className="font-mono text-white">{energy.kinetic.toFixed(2)} J</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{language === 'zh' ? '势能' : 'Potential'}:</span>
            <span className="font-mono text-white">{energy.potential.toFixed(2)} J</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-gray-700">
            <span className="text-gray-400">{language === 'zh' ? '总能量' : 'Total'}:</span>
            <span className="font-mono text-green-400">{energy.total.toFixed(2)} J</span>
          </div>
        </div>

        <FormulaDisplay
          formula="\\ddot{\\theta} = -\\frac{g}{L}\\sin\\theta - b\\dot{\\theta}"
          label={language === 'zh' ? '运动方程' : 'Equation of Motion'}
        />
      </div>
    </div>
  );

  const bottomBar = (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 mb-3">
        {language === 'zh' ? '快速概念检查' : 'Quick Concept Check'}
      </h3>
      <p className="text-sm text-gray-300 mb-2">
        {language === 'zh' ?
          '为什么需要研究机器人动力学？' :
          'Why do we need to study robot dynamics?'}
      </p>
      <p className="text-xs text-gray-500">
        {language === 'zh' ?
          '答案：动力学让我们能够计算产生期望运动所需的力和力矩。这对于高速运动、高精度控制和力控制应用至关重要。运动学只告诉我们"如何移动"，而动力学告诉我们"需要多大的力"。' :
          'Answer: Dynamics allows us to calculate the forces and torques needed to produce desired motion. This is crucial for high-speed motion, high-precision control, and force control applications. Kinematics only tells us "how to move," while dynamics tells us "how much force is needed."'}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={language === 'zh' ? '动力学基础' : 'Dynamics Fundamentals'}
      description={language === 'zh' ?
        '理解力、力矩与运动的关系' :
        'Understand the relationship between forces, torques, and motion'}
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={bottomBar}
      linkedModules={[
        { id: 'forward-kinematics', title: language === 'zh' ? '正向运动学' : 'Forward Kinematics' },
        { id: 'jacobian', title: language === 'zh' ? '雅可比矩阵' : 'Jacobian' }
      ]}
    />
  );
};

export default DynamicsModule;
