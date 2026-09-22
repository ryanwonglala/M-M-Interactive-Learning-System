import { useState, useMemo, useEffect } from 'react';
import { Line } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import SceneCanvas from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import { quizzes } from '../../data/quizzes';
import { deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import * as THREE from 'three';
import type { Vec3 } from '../../types';

const SimplePendulum = ({ theta, length = 2 }: { theta: number; length?: number }) => {
  const bob: Vec3 = [length * Math.sin(theta), -length * Math.cos(theta), 0];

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

const DynamicsModule = () => {
  const { L } = useLanguage();
  const { markQuizPassed } = useProgress();

  const [isSimulating, setIsSimulating] = useState(false);
  const [theta, setTheta] = useState(45);
  const [omega, setOmega] = useState(0);
  const [g, setG] = useState(9.81);
  const [pendulumLength, setPendulumLength] = useState(2);
  const [damping, setDamping] = useState(0.1);

  useEffect(() => {
    if (!isSimulating) return;

    const dt = 0.016;
    const interval = setInterval(() => {
      setTheta((prev) => {
        const thetaRad = deg2rad(prev);
        const alpha = (-g / pendulumLength) * Math.sin(thetaRad) - damping * omega;

        const newOmega = omega + alpha * dt;
        setOmega(newOmega);

        return prev + newOmega * dt * (180 / Math.PI);
      });
    }, 16);

    return () => clearInterval(interval);
  }, [isSimulating, omega, g, pendulumLength, damping]);

  const resetSimulation = () => {
    setIsSimulating(false);
    setTheta(45);
    setOmega(0);
  };

  const energy = useMemo(() => {
    const m = 1;
    const thetaRad = deg2rad(theta);
    const v = omega * pendulumLength;
    const kinetic = 0.5 * m * v * v;
    const potential = m * g * pendulumLength * (1 - Math.cos(thetaRad));
    return { kinetic, potential, total: kinetic + potential };
  }, [theta, omega, g, pendulumLength]);

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={L('Dynamic Equations', '动力学方程')} type="info">
        {L(
          'Dynamics describes the relationship between forces/torques and motion:',
          '动力学描述力/力矩与运动的关系：',
        )}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
          τ = M(q)q̈ + C(q,q̇)q̇ + G(q)
        </div>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>M(q): {L('Inertia matrix', '惯性矩阵')}</li>
          <li>C(q,q̇): {L('Coriolis and centrifugal', '科氏力和离心力')}</li>
          <li>G(q): {L('Gravity term', '重力项')}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={L('Simple Pendulum Example', '简单摆示例')} type="success">
        {L('Equation of motion for simple pendulum:', '单摆的运动方程：')}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
          θ̈ = -(g/L)sin(θ) - bθ̇
        </div>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>g: {L('Gravitational acceleration', '重力加速度')}</li>
          <li>L: {L('Pendulum length', '摆长')}</li>
          <li>b: {L('Damping coefficient', '阻尼系数')}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={L('Energy Conservation', '能量守恒')} type="info">
        {L('Total energy is conserved without damping:', '无阻尼时总能量守恒：')}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">E = K + U = constant</div>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>K = ½mv²: {L('Kinetic energy', '动能')}</li>
          <li>U = mgL(1-cosθ): {L('Potential energy', '势能')}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={L('Visualization Guide', '可视化说明')} type="success">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <span className="text-purple-400">{L('Purple line', '紫色线')}</span>
            {L(': Rod', '：摆杆')}
          </li>
          <li>
            <span className="text-blue-400">{L('Blue sphere', '蓝色球')}</span>
            {L(': Bob (mass)', '：摆锤（质量）')}
          </li>
          <li>
            <span className="text-yellow-400">{L('Yellow ring', '黄色环')}</span>
            {L(': Velocity indicator', '：速度指示')}
          </li>
          <li>
            <span className="text-red-400">{L('Red dashed', '红色虚线')}</span>
            {L(': Gravity direction', '：重力方向')}
          </li>
        </ul>
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <SceneCanvas cameraPosition={[5, 0, 5]} orbitTarget={[0, -1, 0]}>
      <mesh position={[0, 0, -0.5]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1a2332" opacity={0.3} transparent />
      </mesh>
      <gridHelper
        args={[10, 20, '#3b82f6', '#4b5563']}
        position={[0, -3, 0]}
        rotation={[0, 0, Math.PI / 2]}
      />
      <Line points={[[-4, 0, 0], [4, 0, 0]]} color="#ffffff" lineWidth={5} />
      <SimplePendulum theta={deg2rad(theta)} length={pendulumLength} />
      <Line
        points={[
          [0, 0, 0],
          [0, -3, 0],
        ]}
        color="#ef4444"
        lineWidth={2}
        dashed
        dashScale={10}
      />
    </SceneCanvas>
  );

  const rightPanel = (
    <div className="space-y-4">
      <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700">
        <h3 className="text-sm font-semibold text-blue-400 mb-3">
          {L('Simulation Control', '仿真控制')}
        </h3>
        <div className="grid grid-cols-2 gap-2">
          <Button
            onClick={() => setIsSimulating(!isSimulating)}
            variant={isSimulating ? 'primary' : 'outline'}
            size="sm"
          >
            {isSimulating ? L('Pause', '暂停') : L('Start', '开始')}
          </Button>
          <Button onClick={resetSimulation} variant="outline" size="sm">
            {L('Reset', '重置')}
          </Button>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-green-400 mb-3">
        {L('Physical Parameters', '物理参数')}
      </h3>
      <div className="space-y-3">
        <Slider
          label={L('Initial Angle θ₀', '初始角度 θ₀')}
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
          label={L('Gravity g', '重力 g')}
          value={g}
          onChange={setG}
          min={0}
          max={20}
          step={0.1}
          unit="m/s²"
          color="red"
        />
        <Slider
          label={L('Length L', '摆长 L')}
          value={pendulumLength}
          onChange={setPendulumLength}
          min={0.5}
          max={4}
          step={0.1}
          unit="m"
          color="purple"
        />
        <Slider
          label={L('Damping b', '阻尼 b')}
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
            {L('Current State', '当前状态')}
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
            {L('Energy Analysis', '能量分析')}
          </h4>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{L('Kinetic', '动能')}:</span>
            <span className="font-mono text-white">{energy.kinetic.toFixed(2)} J</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{L('Potential', '势能')}:</span>
            <span className="font-mono text-white">{energy.potential.toFixed(2)} J</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-gray-700">
            <span className="text-gray-400">{L('Total', '总能量')}:</span>
            <span className="font-mono text-green-400">{energy.total.toFixed(2)} J</span>
          </div>
        </div>

        <FormulaDisplay
          formula="\\ddot{\\theta} = -\\frac{g}{L}\\sin\\theta - b\\dot{\\theta}"
          label={L('Equation of Motion', '运动方程')}
        />
      </div>
    </div>
  );

  return (
    <ModuleLayout
      moduleId="dynamics"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard questions={quizzes['dynamics']} onPass={() => markQuizPassed('dynamics')} />
      }
    />
  );
};

export default DynamicsModule;
