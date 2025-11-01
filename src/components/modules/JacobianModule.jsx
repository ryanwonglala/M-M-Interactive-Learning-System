import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line, Text } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import { jacobian2R, forwardKinematics2R, deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import * as THREE from 'three';

const RobotArm2R = ({ theta1, theta2, l1 = 2, l2 = 1.5 }) => {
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

      <Line points={[j1, j2]} color="#ef4444" lineWidth={5} />
      <mesh position={j2}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color="#dc2626" />
      </mesh>

      <Line points={[j2, ee]} color="#22c55e" lineWidth={5} />
      <mesh position={ee}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>
    </group>
  );
};

const VelocityVector = ({ position, velocity, scale = 1 }) => {
  const endPoint = [
    position[0] + velocity[0] * scale,
    position[1] + velocity[1] * scale,
    position[2]
  ];

  return (
    <group>
      <Line
        points={[position, endPoint]}
        color="#fbbf24"
        lineWidth={4}
      />
      <mesh position={endPoint}>
        <coneGeometry args={[0.1, 0.3, 16]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>
    </group>
  );
};

const Scene3D = ({ theta1, theta2, dtheta1, dtheta2, l1, l2, J }) => {
  const ee = [
    l1 * Math.cos(theta1) + l2 * Math.cos(theta1 + theta2),
    l1 * Math.sin(theta1) + l2 * Math.sin(theta1 + theta2),
    0
  ];

  const velocity = [
    J[0][0] * dtheta1 + J[0][1] * dtheta2,
    J[1][0] * dtheta1 + J[1][1] * dtheta2,
    0
  ];

  const det = J[0][0] * J[1][1] - J[0][1] * J[1][0];
  const isSingular = Math.abs(det) < 0.01;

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

      <RobotArm2R theta1={theta1} theta2={theta2} l1={l1} l2={l2} />

      {!isSingular && (
        <VelocityVector position={ee} velocity={velocity} scale={0.5} />
      )}

      {isSingular && (
        <Text
          position={[ee[0], ee[1] + 0.8, 0]}
          fontSize={0.3}
          color="#ef4444"
          anchorX="center"
          anchorY="middle"
        >
          SINGULAR!
        </Text>
      )}

      <OrbitControls enableDamping dampingFactor={0.05} target={[1.5, 1, 0]} />
    </>
  );
};

const JacobianModule = () => {
  const { language } = useLanguage();

  const [theta1, setTheta1] = useState(30);
  const [theta2, setTheta2] = useState(45);
  const [dtheta1, setDtheta1] = useState(1);
  const [dtheta2, setDtheta2] = useState(0.5);

  const l1 = 2;
  const l2 = 1.5;

  const J = useMemo(
    () => jacobian2R(deg2rad(theta1), deg2rad(theta2), l1, l2),
    [theta1, theta2]
  );

  const det = J[0][0] * J[1][1] - J[0][1] * J[1][0];
  const isSingular = Math.abs(det) < 0.01;

  const velocity = [
    J[0][0] * dtheta1 + J[0][1] * dtheta2,
    J[1][0] * dtheta1 + J[1][1] * dtheta2
  ];

  const resetConfiguration = () => {
    setTheta1(30);
    setTheta2(45);
    setDtheta1(1);
    setDtheta2(0.5);
  };

  const demonstrateSingularity = () => {
    setTheta1(0);
    setTheta2(0);
    setDtheta1(1);
    setDtheta2(0);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={language === 'zh' ? '雅可比矩阵' : 'Jacobian Matrix'} type="info">
        {language === 'zh' ? (
          <>
            雅可比矩阵<strong>J</strong>将关节速度映射到末端速度：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              v = J · θ̇
            </div>
            其中 v 是末端速度，θ̇ 是关节速度。
          </>
        ) : (
          <>
            The Jacobian matrix <strong>J</strong> maps joint velocities to end-effector velocity:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              v = J · θ̇
            </div>
            where v is end-effector velocity and θ̇ is joint velocity.
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '奇异性' : 'Singularities'} type="warning">
        {language === 'zh' ? (
          <>
            当 det(J) ≈ 0 时发生<strong>奇异性</strong>：
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>某些方向无法运动</li>
              <li>需要无限大的关节速度</li>
              <li>失去一个或多个自由度</li>
            </ul>
            点击"演示奇异性"观察现象。
          </>
        ) : (
          <>
            <strong>Singularity</strong> occurs when det(J) ≈ 0:
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>Cannot move in certain directions</li>
              <li>Requires infinite joint velocities</li>
              <li>Loss of one or more DOF</li>
            </ul>
            Click "Demo Singularity" to observe.
          </>
        )}
      </ConceptCard>

      {isSingular && (
        <ConceptCard title={language === 'zh' ? '⚠️ 奇异位形' : '⚠️ Singular Configuration'} type="error">
          {language === 'zh' ? (
            <>
              <strong>检测到奇异性！</strong>
              <p className="text-sm mt-2">
                当前 det(J) = {det.toFixed(4)} ≈ 0<br />
                机械臂完全伸直或弯曲时会发生奇异性。
              </p>
            </>
          ) : (
            <>
              <strong>Singularity Detected!</strong>
              <p className="text-sm mt-2">
                Current det(J) = {det.toFixed(4)} ≈ 0<br />
                Singularity occurs when arm is fully extended or folded.
              </p>
            </>
          )}
        </ConceptCard>
      )}

      <ConceptCard title={language === 'zh' ? '可视化说明' : 'Visualization Guide'} type="success">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-red-400">红色</span>：连杆1</li>
            <li><span className="text-green-400">绿色</span>：连杆2</li>
            <li><span className="text-blue-400">蓝色球</span>：末端执行器</li>
            <li><span className="text-yellow-400">黄色箭头</span>：末端速度</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-red-400">Red</span>: Link 1</li>
            <li><span className="text-green-400">Green</span>: Link 2</li>
            <li><span className="text-blue-400">Blue sphere</span>: End-effector</li>
            <li><span className="text-yellow-400">Yellow arrow</span>: End velocity</li>
          </ul>
        )}
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full">
      <Canvas camera={{ position: [0, 4, 6], fov: 50 }}>
        <Scene3D
          theta1={deg2rad(theta1)}
          theta2={deg2rad(theta2)}
          dtheta1={dtheta1}
          dtheta2={dtheta2}
          l1={l1}
          l2={l2}
          J={J}
        />
      </Canvas>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-blue-400 mb-3">
        {language === 'zh' ? '关节位置' : 'Joint Positions'}
      </h3>
      <div className="space-y-3">
        <Slider
          label="θ₁"
          value={theta1}
          onChange={setTheta1}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />
        <Slider
          label="θ₂"
          value={theta2}
          onChange={setTheta2}
          min={-180}
          max={180}
          unit="°"
          color="green"
        />
      </div>

      <h3 className="text-sm font-semibold text-yellow-400 mt-4 mb-3">
        {language === 'zh' ? '关节速度' : 'Joint Velocities'}
      </h3>
      <div className="space-y-3">
        <Slider
          label="θ̇₁"
          value={dtheta1}
          onChange={setDtheta1}
          min={-5}
          max={5}
          step={0.1}
          unit="rad/s"
          color="red"
        />
        <Slider
          label="θ̇₂"
          value={dtheta2}
          onChange={setDtheta2}
          min={-5}
          max={5}
          step={0.1}
          unit="rad/s"
          color="green"
        />
      </div>

      <div className="grid grid-cols-2 gap-2 pt-2">
        <Button onClick={resetConfiguration} variant="outline" size="sm">
          {language === 'zh' ? '重置' : 'Reset'}
        </Button>
        <Button onClick={demonstrateSingularity} variant="primary" size="sm">
          {language === 'zh' ? '演示奇异性' : 'Demo Singular'}
        </Button>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <MatrixDisplay matrix={J} label="J" decimals={3} />

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 mt-4 space-y-2">
          <h4 className="text-xs font-semibold text-yellow-400 mb-2">
            {language === 'zh' ? '末端速度' : 'End Velocity'}
          </h4>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">vₓ:</span>
            <span className="font-mono text-white">{velocity[0].toFixed(3)} m/s</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">vᵧ:</span>
            <span className="font-mono text-white">{velocity[1].toFixed(3)} m/s</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-gray-700">
            <span className="text-gray-400">det(J):</span>
            <span className={`font-mono ${isSingular ? 'text-red-400' : 'text-green-400'}`}>
              {det.toFixed(4)}
            </span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{language === 'zh' ? '状态' : 'Status'}:</span>
            <span className={`font-semibold ${isSingular ? 'text-red-400' : 'text-green-400'}`}>
              {isSingular ?
                (language === 'zh' ? '奇异' : 'Singular') :
                (language === 'zh' ? '正常' : 'Normal')}
            </span>
          </div>
        </div>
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
          '为什么奇异性在机器人控制中很重要？' :
          'Why are singularities important in robot control?'}
      </p>
      <p className="text-xs text-gray-500">
        {language === 'zh' ?
          '答案：在奇异位形下，雅可比矩阵不可逆，某些方向的运动变得不可能或需要无限大的关节速度。这会导致控制失败或机械损伤，因此必须避免或小心处理奇异性。' :
          'Answer: At singular configurations, the Jacobian becomes non-invertible, making motion in certain directions impossible or requiring infinite joint velocities. This can cause control failure or mechanical damage, so singularities must be avoided or handled carefully.'}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={language === 'zh' ? '雅可比矩阵与奇异性' : 'Jacobian Matrix & Singularities'}
      description={language === 'zh' ?
        '探索速度映射和奇异位形' :
        'Explore velocity mapping and singular configurations'}
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={bottomBar}
      linkedModules={[
        { id: 'forward-kinematics', title: language === 'zh' ? '正向运动学' : 'Forward Kinematics' },
        { id: 'inverse-kinematics', title: language === 'zh' ? '逆向运动学' : 'Inverse Kinematics' }
      ]}
    />
  );
};

export default JacobianModule;
