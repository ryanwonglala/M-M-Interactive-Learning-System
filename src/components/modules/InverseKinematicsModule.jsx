import React, { useState, useMemo, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import { inverseKinematics2R, forwardKinematics2R, deg2rad, rad2deg } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import * as THREE from 'three';

const RobotArm2R = ({ theta1, theta2, l1 = 2, l2 = 1.5, highlight = false }) => {
  const j1 = [0, 0, 0];
  const j2 = [
    l1 * Math.cos(theta1),
    l1 * Math.sin(theta1),
    0
  ];
  const ee = [
    l1 * Math.cos(theta1) + l2 * Math.cos(theta1 + theta2),
    l1 * Math.sin(theta1) + l2 * Math.sin(theta1 + theta2),
    0
  ];

  return (
    <group>
      <mesh position={j1}>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 16]} />
        <meshStandardMaterial color="#4b5563" />
      </mesh>

      <Line
        points={[j1, j2]}
        color={highlight ? "#fbbf24" : "#ef4444"}
        lineWidth={highlight ? 8 : 5}
      />
      <mesh position={j2}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color={highlight ? "#fbbf24" : "#dc2626"} />
      </mesh>

      <Line
        points={[j2, ee]}
        color={highlight ? "#fbbf24" : "#22c55e"}
        lineWidth={highlight ? 8 : 5}
      />
      <mesh position={ee}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={highlight ? "#fbbf24" : "#3b82f6"} />
      </mesh>
    </group>
  );
};

const Scene3D = ({ targetX, targetY, solution, showBoth, l1, l2 }) => {
  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[5, 5, 5]} intensity={0.8} />

      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1a2332" opacity={0.5} transparent />
      </mesh>

      <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -0.2, 0]} />

      {/* 目标点 */}
      <mesh position={[targetX, targetY, 0]}>
        <sphereGeometry args={[0.2, 16, 16]} />
        <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={0.5} />
      </mesh>

      {/* 显示两个解 */}
      {solution && showBoth && (
        <>
          <RobotArm2R
            theta1={solution.elbowDown.theta1}
            theta2={solution.elbowDown.theta2}
            l1={l1}
            l2={l2}
            highlight={false}
          />
          <RobotArm2R
            theta1={solution.elbowUp.theta1}
            theta2={solution.elbowUp.theta2}
            l1={l1}
            l2={l2}
            highlight={true}
          />
        </>
      )}

      {/* 只显示选中的解 */}
      {solution && !showBoth && (
        <RobotArm2R
          theta1={solution.elbowDown.theta1}
          theta2={solution.elbowDown.theta2}
          l1={l1}
          l2={l2}
          highlight={false}
        />
      )}

      {/* 工作空间边界 */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
        <ringGeometry args={[Math.abs(l1 - l2), l1 + l2, 64]} />
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.1} side={THREE.DoubleSide} />
      </mesh>

      <OrbitControls enableDamping dampingFactor={0.05} target={[1.5, 1, 0]} />
    </>
  );
};

const InverseKinematicsModule = () => {
  const { language } = useLanguage();
  const [targetX, setTargetX] = useState(2.5);
  const [targetY, setTargetY] = useState(1.5);
  const [showBothSolutions, setShowBothSolutions] = useState(false);

  const l1 = 2;
  const l2 = 1.5;

  const solution = useMemo(() => {
    return inverseKinematics2R(targetX, targetY, l1, l2);
  }, [targetX, targetY]);

  const isReachable = solution !== null;
  const maxReach = l1 + l2;
  const minReach = Math.abs(l1 - l2);
  const currentDistance = Math.sqrt(targetX * targetX + targetY * targetY);

  const resetPosition = () => {
    setTargetX(2.5);
    setTargetY(1.5);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={language === 'zh' ? '逆向运动学' : 'Inverse Kinematics'} type="info">
        {language === 'zh' ? (
          <>
            逆向运动学（IK）根据<strong>期望的末端执行器位置</strong>计算需要的关节角度。
            这是正向运动学的逆问题。
          </>
        ) : (
          <>
            Inverse kinematics (IK) calculates the required <strong>joint angles</strong> given
            the desired end-effector position. This is the inverse of forward kinematics.
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '多解问题' : 'Multiple Solutions'} type="success">
        {language === 'zh' ? (
          <>
            对于2R机械臂，大多数可达位置有<strong>两个解</strong>：
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li><span className="text-red-400">肘向下</span>配置（红绿）</li>
              <li><span className="text-yellow-400">肘向上</span>配置（黄色）</li>
            </ul>
          </>
        ) : (
          <>
            For a 2R robot, most reachable positions have <strong>two solutions</strong>:
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li><span className="text-red-400">Elbow down</span> configuration (red-green)</li>
              <li><span className="text-yellow-400">Elbow up</span> configuration (yellow)</li>
            </ul>
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '工作空间' : 'Workspace'} type="info">
        {language === 'zh' ? (
          <>
            可达工作空间是一个环形区域：
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>外半径：L₁ + L₂ = {maxReach.toFixed(2)}m</li>
              <li>内半径：|L₁ - L₂| = {minReach.toFixed(2)}m</li>
              <li>蓝色透明环显示边界</li>
            </ul>
          </>
        ) : (
          <>
            The reachable workspace is an annular region:
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>Outer radius: L₁ + L₂ = {maxReach.toFixed(2)}m</li>
              <li>Inner radius: |L₁ - L₂| = {minReach.toFixed(2)}m</li>
              <li>Blue transparent ring shows boundary</li>
            </ul>
          </>
        )}
      </ConceptCard>

      {!isReachable && (
        <ConceptCard title={language === 'zh' ? '❌ 无法到达' : '❌ Unreachable'} type="error">
          {language === 'zh' ? (
            <>
              目标位置超出工作空间！
              <p className="text-sm mt-2">
                当前距离：{currentDistance.toFixed(2)}m<br />
                有效范围：{minReach.toFixed(2)}m - {maxReach.toFixed(2)}m
              </p>
            </>
          ) : (
            <>
              Target position is outside workspace!
              <p className="text-sm mt-2">
                Current distance: {currentDistance.toFixed(2)}m<br />
                Valid range: {minReach.toFixed(2)}m - {maxReach.toFixed(2)}m
              </p>
            </>
          )}
        </ConceptCard>
      )}
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [0, 4, 6], fov: 50 }}>
        <Scene3D
          targetX={targetX}
          targetY={targetY}
          solution={solution}
          showBoth={showBothSolutions}
          l1={l1}
          l2={l2}
        />
      </Canvas>

      <div className="absolute top-4 right-4 bg-gray-900/80 rounded-lg p-3 backdrop-blur-sm">
        <div className="text-white text-sm space-y-2">
          <div className="flex items-center justify-between">
            <span>{language === 'zh' ? '显示两个解' : 'Show Both Solutions'}</span>
            <input
              type="checkbox"
              checked={showBothSolutions}
              onChange={(e) => setShowBothSolutions(e.target.checked)}
              className="ml-2"
              disabled={!isReachable}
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
          label={language === 'zh' ? '目标 X 位置' : 'Target X Position'}
          value={targetX}
          onChange={setTargetX}
          min={-4}
          max={4}
          step={0.1}
          unit="m"
          color="blue"
        />
        <Slider
          label={language === 'zh' ? '目标 Y 位置' : 'Target Y Position'}
          value={targetY}
          onChange={setTargetY}
          min={-4}
          max={4}
          step={0.1}
          unit="m"
          color="green"
        />

        <Button onClick={resetPosition} variant="outline" size="sm" fullWidth>
          {language === 'zh' ? '重置位置' : 'Reset Position'}
        </Button>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <h3 className="text-sm font-semibold text-blue-400 mb-3">
          {language === 'zh' ? '目标位置' : 'Target Position'}
        </h3>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">X:</span>
            <span className="font-mono text-white">{targetX.toFixed(2)} m</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">Y:</span>
            <span className="font-mono text-white">{targetY.toFixed(2)} m</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{language === 'zh' ? '距离' : 'Distance'}:</span>
            <span className="font-mono text-white">{currentDistance.toFixed(2)} m</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-gray-700">
            <span className="text-gray-400">{language === 'zh' ? '状态' : 'Status'}:</span>
            <span className={`font-semibold ${isReachable ? 'text-green-400' : 'text-red-400'}`}>
              {isReachable ?
                (language === 'zh' ? '可达' : 'Reachable') :
                (language === 'zh' ? '不可达' : 'Unreachable')}
            </span>
          </div>
        </div>

        {isReachable && (
          <>
            <h3 className="text-sm font-semibold text-blue-400 mb-3 mt-4">
              {language === 'zh' ? '肘向下解' : 'Elbow Down Solution'}
            </h3>
            <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">θ₁:</span>
                <span className="font-mono text-white">
                  {rad2deg(solution.elbowDown.theta1).toFixed(2)}°
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">θ₂:</span>
                <span className="font-mono text-white">
                  {rad2deg(solution.elbowDown.theta2).toFixed(2)}°
                </span>
              </div>
            </div>

            <h3 className="text-sm font-semibold text-yellow-400 mb-3 mt-4">
              {language === 'zh' ? '肘向上解' : 'Elbow Up Solution'}
            </h3>
            <div className="bg-gray-800/50 rounded-lg p-4 border border-yellow-700/30 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">θ₁:</span>
                <span className="font-mono text-white">
                  {rad2deg(solution.elbowUp.theta1).toFixed(2)}°
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-400">θ₂:</span>
                <span className="font-mono text-white">
                  {rad2deg(solution.elbowUp.theta2).toFixed(2)}°
                </span>
              </div>
            </div>
          </>
        )}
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
          '为什么有些位置有两个解？' :
          'Why do some positions have two solutions?'}
      </p>
      <p className="text-xs text-gray-500">
        {language === 'zh' ?
          '答案：对于2R机械臂，除了完全伸直或弯曲的情况，肘关节可以向上或向下弯曲来到达同一个点。这就像你的手臂可以用不同的姿势触摸同一个位置。' :
          'Answer: For a 2R robot arm, except when fully extended or bent, the elbow can bend up or down to reach the same point. This is like how your arm can touch the same location with different postures.'}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={language === 'zh' ? '逆向运动学实验室' : 'Inverse Kinematics Lab'}
      description={language === 'zh' ?
        '根据期望的末端执行器位置求解关节角度' :
        'Solve for joint angles given desired end-effector position'}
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

export default InverseKinematicsModule;
