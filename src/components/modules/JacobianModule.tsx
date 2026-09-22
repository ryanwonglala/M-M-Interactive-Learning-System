import { useState, useMemo } from 'react';
import { Line, Text } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import SceneCanvas from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import RobotArm2R from '../shared/RobotArm2R';
import { quizzes } from '../../data/quizzes';
import { jacobian2R, deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import type { Vec3 } from '../../types';

const VelocityVector = ({
  position,
  velocity,
  scale = 1,
}: {
  position: Vec3;
  velocity: Vec3;
  scale?: number;
}) => {
  const endPoint: Vec3 = [
    position[0] + velocity[0] * scale,
    position[1] + velocity[1] * scale,
    position[2],
  ];

  return (
    <group>
      <Line points={[position, endPoint]} color="#fbbf24" lineWidth={4} />
      <mesh position={endPoint}>
        <coneGeometry args={[0.1, 0.3, 16]} />
        <meshStandardMaterial color="#fbbf24" />
      </mesh>
    </group>
  );
};

const JacobianModule = () => {
  const { L } = useLanguage();
  const { markQuizPassed } = useProgress();

  const [theta1, setTheta1] = useState(30);
  const [theta2, setTheta2] = useState(45);
  const [dtheta1, setDtheta1] = useState(1);
  const [dtheta2, setDtheta2] = useState(0.5);

  const l1 = 2;
  const l2 = 1.5;

  const J = useMemo(
    () => jacobian2R(deg2rad(theta1), deg2rad(theta2), l1, l2),
    [theta1, theta2],
  );

  const det = J[0][0] * J[1][1] - J[0][1] * J[1][0];
  const isSingular = Math.abs(det) < 0.01;

  const velocity: [number, number] = [
    J[0][0] * dtheta1 + J[0][1] * dtheta2,
    J[1][0] * dtheta1 + J[1][1] * dtheta2,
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

  const t1 = deg2rad(theta1);
  const t2 = deg2rad(theta2);
  const ee: Vec3 = [
    l1 * Math.cos(t1) + l2 * Math.cos(t1 + t2),
    l1 * Math.sin(t1) + l2 * Math.sin(t1 + t2),
    0,
  ];

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={L('Jacobian Matrix', '雅可比矩阵')} type="info">
        {L(
          'The Jacobian matrix J maps joint velocities to end-effector velocity:',
          '雅可比矩阵 J 将关节速度映射到末端速度：',
        )}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">v = J · θ̇</div>
        {L(
          'where v is end-effector velocity and θ̇ is joint velocity.',
          '其中 v 是末端速度，θ̇ 是关节速度。',
        )}
      </ConceptCard>

      <ConceptCard title={L('Singularities', '奇异性')} type="warning">
        {L('Singularity occurs when det(J) ≈ 0:', '当 det(J) ≈ 0 时发生奇异性：')}
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>{L('Cannot move in certain directions', '某些方向无法运动')}</li>
          <li>{L('Requires infinite joint velocities', '需要无限大的关节速度')}</li>
          <li>{L('Loss of one or more DOF', '失去一个或多个自由度')}</li>
        </ul>
        {L('Click "Demo Singularity" to observe.', '点击"演示奇异性"观察现象。')}
      </ConceptCard>

      {isSingular && (
        <ConceptCard title={L('Singular Configuration', '奇异位形')} type="error">
          <strong>{L('Singularity Detected!', '检测到奇异性！')}</strong>
          <p className="text-sm mt-2">
            {L('Current', '当前')} det(J) = {det.toFixed(4)} ≈ 0<br />
            {L(
              'Singularity occurs when arm is fully extended or folded.',
              '机械臂完全伸直或弯曲时会发生奇异性。',
            )}
          </p>
        </ConceptCard>
      )}

      <ConceptCard title={L('Visualization Guide', '可视化说明')} type="success">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <span className="text-red-400">{L('Red', '红色')}</span>
            {L(': Link 1', '：连杆1')}
          </li>
          <li>
            <span className="text-green-400">{L('Green', '绿色')}</span>
            {L(': Link 2', '：连杆2')}
          </li>
          <li>
            <span className="text-blue-400">{L('Blue sphere', '蓝色球')}</span>
            {L(': End-effector', '：末端执行器')}
          </li>
          <li>
            <span className="text-yellow-400">{L('Yellow arrow', '黄色箭头')}</span>
            {L(': End velocity', '：末端速度')}
          </li>
        </ul>
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <SceneCanvas cameraPosition={[0, 4, 6]} orbitTarget={[1.5, 1, 0]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
        <planeGeometry args={[10, 10]} />
        <meshStandardMaterial color="#1a2332" opacity={0.5} transparent />
      </mesh>
      <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -0.2, 0]} />

      <RobotArm2R theta1={t1} theta2={t2} l1={l1} l2={l2} />

      {!isSingular && (
        <VelocityVector position={ee} velocity={[velocity[0], velocity[1], 0]} scale={0.5} />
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
    </SceneCanvas>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-blue-400 mb-3">
        {L('Joint Positions', '关节位置')}
      </h3>
      <div className="space-y-3">
        <Slider label="θ₁" value={theta1} onChange={setTheta1} min={-180} max={180} unit="°" color="red" />
        <Slider label="θ₂" value={theta2} onChange={setTheta2} min={-180} max={180} unit="°" color="green" />
      </div>

      <h3 className="text-sm font-semibold text-yellow-400 mt-4 mb-3">
        {L('Joint Velocities', '关节速度')}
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
          {L('Reset', '重置')}
        </Button>
        <Button onClick={demonstrateSingularity} variant="primary" size="sm">
          {L('Demo Singular', '演示奇异性')}
        </Button>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <MatrixDisplay matrix={J} label="J" decimals={3} />

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 mt-4 space-y-2">
          <h4 className="text-xs font-semibold text-yellow-400 mb-2">
            {L('End Velocity', '末端速度')}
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
            <span className="text-gray-400">{L('Status', '状态')}:</span>
            <span className={`font-semibold ${isSingular ? 'text-red-400' : 'text-green-400'}`}>
              {isSingular ? L('Singular', '奇异') : L('Normal', '正常')}
            </span>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ModuleLayout
      moduleId="jacobian"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard questions={quizzes['jacobian']} onPass={() => markQuizPassed('jacobian')} />
      }
    />
  );
};

export default JacobianModule;
