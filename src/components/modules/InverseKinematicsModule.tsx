import { useState, useMemo } from 'react';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import SceneCanvas, { SceneOverlay } from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import RobotArm2R from '../shared/RobotArm2R';
import { quizzes } from '../../data/quizzes';
import { inverseKinematics2R, rad2deg } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import * as THREE from 'three';

const InverseKinematicsModule = () => {
  const { L } = useLanguage();
  const { markQuizPassed } = useProgress();
  const [targetX, setTargetX] = useState(2.5);
  const [targetY, setTargetY] = useState(1.5);
  const [showBothSolutions, setShowBothSolutions] = useState(false);

  const l1 = 2;
  const l2 = 1.5;

  const solution = useMemo(() => inverseKinematics2R(targetX, targetY, l1, l2), [targetX, targetY]);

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
      <ConceptCard title={L('Inverse Kinematics', '逆向运动学')} type="info">
        {L(
          'Inverse kinematics (IK) calculates the required joint angles given the desired end-effector position. This is the inverse of forward kinematics.',
          '逆向运动学（IK）根据期望的末端执行器位置计算需要的关节角度。这是正向运动学的逆问题。',
        )}
      </ConceptCard>

      <ConceptCard title={L('Multiple Solutions', '多解问题')} type="success">
        {L(
          'For a 2R robot, most reachable positions have two solutions:',
          '对于2R机械臂，大多数可达位置有两个解：',
        )}
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>
            <span className="text-red-400">{L('Elbow down', '肘向下')}</span>
            {L(' configuration (red-green)', '配置（红绿）')}
          </li>
          <li>
            <span className="text-yellow-400">{L('Elbow up', '肘向上')}</span>
            {L(' configuration (yellow)', '配置（黄色）')}
          </li>
        </ul>
      </ConceptCard>

      <ConceptCard title={L('Workspace', '工作空间')} type="info">
        {L('The reachable workspace is an annular region:', '可达工作空间是一个环形区域：')}
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>
            {L('Outer radius', '外半径')}: L₁ + L₂ = {maxReach.toFixed(2)}m
          </li>
          <li>
            {L('Inner radius', '内半径')}: |L₁ - L₂| = {minReach.toFixed(2)}m
          </li>
          <li>{L('Blue transparent ring shows boundary', '蓝色透明环显示边界')}</li>
        </ul>
      </ConceptCard>

      {!isReachable && (
        <ConceptCard title={L('Unreachable', '无法到达')} type="error">
          {L('Target position is outside workspace!', '目标位置超出工作空间！')}
          <p className="text-sm mt-2">
            {L('Current distance', '当前距离')}: {currentDistance.toFixed(2)}m<br />
            {L('Valid range', '有效范围')}: {minReach.toFixed(2)}m - {maxReach.toFixed(2)}m
          </p>
        </ConceptCard>
      )}
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full relative">
      <SceneCanvas cameraPosition={[0, 4, 6]} orbitTarget={[1.5, 1, 0]}>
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

        {solution && (
          <>
            <RobotArm2R
              theta1={solution.elbowDown.theta1}
              theta2={solution.elbowDown.theta2}
              l1={l1}
              l2={l2}
            />
            {showBothSolutions && (
              <RobotArm2R
                theta1={solution.elbowUp.theta1}
                theta2={solution.elbowUp.theta2}
                l1={l1}
                l2={l2}
                highlight
              />
            )}
          </>
        )}

        {/* 工作空间边界 */}
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 0, 0]}>
          <ringGeometry args={[minReach, maxReach, 64]} />
          <meshBasicMaterial color="#3b82f6" transparent opacity={0.1} side={THREE.DoubleSide} />
        </mesh>
      </SceneCanvas>

      <SceneOverlay>
        <div className="text-white text-sm">
          <div className="flex items-center justify-between gap-2">
            <span>{L('Show Both Solutions', '显示两个解')}</span>
            <input
              type="checkbox"
              checked={showBothSolutions}
              onChange={(e) => setShowBothSolutions(e.target.checked)}
              disabled={!isReachable}
            />
          </div>
        </div>
      </SceneOverlay>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <div className="space-y-3">
        <Slider
          label={L('Target X Position', '目标 X 位置')}
          value={targetX}
          onChange={setTargetX}
          min={-4}
          max={4}
          step={0.1}
          unit="m"
          color="blue"
        />
        <Slider
          label={L('Target Y Position', '目标 Y 位置')}
          value={targetY}
          onChange={setTargetY}
          min={-4}
          max={4}
          step={0.1}
          unit="m"
          color="green"
        />

        <Button onClick={resetPosition} variant="outline" size="sm" fullWidth>
          {L('Reset Position', '重置位置')}
        </Button>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <h3 className="text-sm font-semibold text-blue-400 mb-3">
          {L('Target Position', '目标位置')}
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
            <span className="text-gray-400">{L('Distance', '距离')}:</span>
            <span className="font-mono text-white">{currentDistance.toFixed(2)} m</span>
          </div>
          <div className="flex justify-between text-sm pt-2 border-t border-gray-700">
            <span className="text-gray-400">{L('Status', '状态')}:</span>
            <span className={`font-semibold ${isReachable ? 'text-green-400' : 'text-red-400'}`}>
              {isReachable ? L('Reachable', '可达') : L('Unreachable', '不可达')}
            </span>
          </div>
        </div>

        {isReachable && (
          <>
            <h3 className="text-sm font-semibold text-blue-400 mb-3 mt-4">
              {L('Elbow Down Solution', '肘向下解')}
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
              {L('Elbow Up Solution', '肘向上解')}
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

  return (
    <ModuleLayout
      moduleId="inverse-kinematics"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard
          questions={quizzes['inverse-kinematics']}
          onPass={() => markQuizPassed('inverse-kinematics')}
        />
      }
    />
  );
};

export default InverseKinematicsModule;
