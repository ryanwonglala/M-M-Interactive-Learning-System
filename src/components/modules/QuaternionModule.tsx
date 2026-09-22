import { useState, useMemo } from 'react';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import SceneCanvas, { SceneOverlay } from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import { quizzes } from '../../data/quizzes';
import {
  axisAngleToQuaternion,
  quaternionToRotationMatrix,
  quaternionSlerp,
  deg2rad,
} from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import * as THREE from 'three';
import type { Quaternion, Vec3 } from '../../types';

const RotatedCube = ({
  quaternion,
  color,
  position = [0, 0, 0],
}: {
  quaternion: Quaternion;
  color: string;
  position?: Vec3;
}) => {
  const matrix = useMemo(() => {
    const R = quaternionToRotationMatrix(quaternion);
    return new THREE.Matrix4().set(
      R[0][0], R[0][1], R[0][2], position[0],
      R[1][0], R[1][1], R[1][2], position[1],
      R[2][0], R[2][1], R[2][2], position[2],
      0, 0, 0, 1,
    );
  }, [quaternion, position]);

  return (
    <group matrix={matrix} matrixAutoUpdate={false}>
      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color={color} transparent opacity={0.8} />
      </mesh>
      <lineSegments>
        <edgesGeometry args={[new THREE.BoxGeometry(1, 1, 1)]} />
        <lineBasicMaterial color="#ffffff" />
      </lineSegments>
    </group>
  );
};

const QuaternionModule = () => {
  const { L } = useLanguage();
  const { markQuizPassed } = useProgress();

  // 第一个四元数参数
  const [wx1, setWx1] = useState(0);
  const [wy1, setWy1] = useState(0);
  const [wz1, setWz1] = useState(1);
  const [theta1, setTheta1] = useState(0);

  // 第二个四元数参数
  const [wx2, setWx2] = useState(1);
  const [wy2, setWy2] = useState(0);
  const [wz2, setWz2] = useState(0);
  const [theta2, setTheta2] = useState(90);

  // SLERP 插值参数
  const [t, setT] = useState(0.5);
  const [showBothPoses, setShowBothPoses] = useState(true);

  const q1 = useMemo(
    () => axisAngleToQuaternion([wx1, wy1, wz1], deg2rad(theta1)),
    [wx1, wy1, wz1, theta1],
  );

  const q2 = useMemo(
    () => axisAngleToQuaternion([wx2, wy2, wz2], deg2rad(theta2)),
    [wx2, wy2, wz2, theta2],
  );

  const qInterp = useMemo(() => quaternionSlerp(q1, q2, t), [q1, q2, t]);

  const resetQuaternions = () => {
    setWx1(0);
    setWy1(0);
    setWz1(1);
    setTheta1(0);
    setWx2(1);
    setWy2(0);
    setWz2(0);
    setTheta2(90);
    setT(0.5);
  };

  const fmt = (q: Quaternion) =>
    `(${q.w.toFixed(3)}, ${q.x.toFixed(3)}, ${q.y.toFixed(3)}, ${q.z.toFixed(3)})`;

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={L('Quaternions', '四元数')} type="info">
        {L('A quaternion is a 4D number: ', '四元数是一个4维数：')}
        <strong>q = (w, x, y, z)</strong>
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
          q = cos(θ/2) + sin(θ/2)(xi + yj + zk)
        </div>
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>{L('Avoids gimbal lock', '避免万向节死锁')}</li>
          <li>{L('Smooth interpolation (SLERP)', '平滑插值（SLERP）')}</li>
          <li>{L('Numerically stable', '数值稳定性好')}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={L('SLERP Interpolation', 'SLERP 插值')} type="success">
        {L(
          'Spherical Linear Interpolation (SLERP) smoothly transitions between quaternions:',
          '球面线性插值（SLERP）在四元数间平滑过渡：',
        )}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
          slerp(q₁, q₂, t) = q₁(q₁⁻¹q₂)ᵗ
        </div>
        {L('Parameter t ∈ [0, 1] controls interpolation position.', '参数 t ∈ [0, 1] 控制插值位置。')}
      </ConceptCard>

      <ConceptCard title={L('Visualization Guide', '可视化说明')} type="info">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <span className="text-red-400">{L('Red cube', '红色立方体')}</span>
            {L(': Start pose q₁', '：起始姿态 q₁')}
          </li>
          <li>
            <span className="text-green-400">{L('Green cube', '绿色立方体')}</span>
            {L(': End pose q₂', '：目标姿态 q₂')}
          </li>
          <li>
            <span className="text-purple-400">{L('Purple cube', '紫色立方体')}</span>
            {L(': Interpolated result', '：插值结果')}
          </li>
          <li>{L('Adjust t to observe smooth transition', '调整 t 观察平滑过渡')}</li>
        </ul>
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full relative">
      <SceneCanvas cameraPosition={[5, 3, 5]}>
        <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -1, 0]} />
        <CoordinateAxes scale={2} showLabels={true} />
        {showBothPoses ? (
          <>
            <RotatedCube quaternion={q1} color="#ef4444" position={[-2, 0, 0]} />
            <RotatedCube quaternion={q2} color="#22c55e" position={[2, 0, 0]} />
            <RotatedCube quaternion={qInterp} color="#8b5cf6" position={[0, 0, 0]} />
          </>
        ) : (
          <RotatedCube quaternion={qInterp} color="#3b82f6" position={[0, 0, 0]} />
        )}
      </SceneCanvas>

      <SceneOverlay>
        <div className="text-white text-sm">
          <div className="flex items-center justify-between gap-2">
            <span>{L('Show Start/End', '显示起止姿态')}</span>
            <input
              type="checkbox"
              checked={showBothPoses}
              onChange={(e) => setShowBothPoses(e.target.checked)}
            />
          </div>
        </div>
      </SceneOverlay>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-red-400 mb-3">
        {L('Start Quaternion q₁', '起始四元数 q₁')}
      </h3>
      <div className="space-y-2">
        <Slider label="ω₁x" value={wx1} onChange={setWx1} min={-1} max={1} step={0.01} color="red" />
        <Slider label="ω₁y" value={wy1} onChange={setWy1} min={-1} max={1} step={0.01} color="green" />
        <Slider label="ω₁z" value={wz1} onChange={setWz1} min={-1} max={1} step={0.01} color="blue" />
        <Slider
          label="θ₁"
          value={theta1}
          onChange={setTheta1}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />
      </div>

      <h3 className="text-sm font-semibold text-green-400 mt-4 mb-3">
        {L('End Quaternion q₂', '目标四元数 q₂')}
      </h3>
      <div className="space-y-2">
        <Slider label="ω₂x" value={wx2} onChange={setWx2} min={-1} max={1} step={0.01} color="red" />
        <Slider label="ω₂y" value={wy2} onChange={setWy2} min={-1} max={1} step={0.01} color="green" />
        <Slider label="ω₂z" value={wz2} onChange={setWz2} min={-1} max={1} step={0.01} color="blue" />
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

      <h3 className="text-sm font-semibold text-purple-400 mt-4 mb-3">
        {L('SLERP Parameter', 'SLERP 插值参数')}
      </h3>
      <Slider label="t" value={t} onChange={setT} min={0} max={1} step={0.01} color="purple" />

      <Button onClick={resetQuaternions} variant="outline" size="sm" fullWidth>
        {L('Reset', '重置')}
      </Button>

      <div className="border-t border-gray-700 pt-4">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <h4 className="text-xs font-semibold text-red-400 mb-2">q₁</h4>
          <p className="text-sm font-mono text-white">{fmt(q1)}</p>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2 mt-2">
          <h4 className="text-xs font-semibold text-green-400 mb-2">q₂</h4>
          <p className="text-sm font-mono text-white">{fmt(q2)}</p>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-purple-700/50 space-y-2 mt-2">
          <h4 className="text-xs font-semibold text-purple-400 mb-2">
            {L('Interpolated', '插值结果')}
          </h4>
          <p className="text-sm font-mono text-white">{fmt(qInterp)}</p>
        </div>

        <FormulaDisplay formula="q_{slerp} = q_1 (q_1^{-1} q_2)^t" label="SLERP" />
      </div>
    </div>
  );

  return (
    <ModuleLayout
      moduleId="quaternion"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard questions={quizzes['quaternion']} onPass={() => markQuizPassed('quaternion')} />
      }
    />
  );
};

export default QuaternionModule;
