import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay, FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import {
  quaternionFromAxisAngle,
  quaternionToRotationMatrix,
  quaternionSlerp,
  quaternionMultiply,
  deg2rad
} from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import * as THREE from 'three';

const RotatedCube = ({ quaternion, color, label, position = [0, 0, 0] }) => {
  const matrix = useMemo(() => {
    const R = quaternionToRotationMatrix(quaternion);
    const m = new THREE.Matrix4();
    m.set(
      R[0][0], R[0][1], R[0][2], position[0],
      R[1][0], R[1][1], R[1][2], position[1],
      R[2][0], R[2][1], R[2][2], position[2],
      0, 0, 0, 1
    );
    return m;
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

const Scene3D = ({ q1, q2, t, showBoth }) => {
  const qInterp = useMemo(() => quaternionSlerp(q1, q2, t), [q1, q2, t]);

  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />

      <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -1, 0]} />

      <CoordinateAxes scale={2} showLabels={true} />

      {showBoth ? (
        <>
          <RotatedCube quaternion={q1} color="#ef4444" position={[-2, 0, 0]} />
          <RotatedCube quaternion={q2} color="#22c55e" position={[2, 0, 0]} />
          <RotatedCube quaternion={qInterp} color="#8b5cf6" position={[0, 0, 0]} />
        </>
      ) : (
        <RotatedCube quaternion={qInterp} color="#3b82f6" position={[0, 0, 0]} />
      )}

      <OrbitControls enableDamping dampingFactor={0.05} />
    </>
  );
};

const QuaternionModule = () => {
  const { language } = useLanguage();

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

  const axis1 = [wx1, wy1, wz1];
  const axis2 = [wx2, wy2, wz2];

  const q1 = useMemo(
    () => quaternionFromAxisAngle(axis1, deg2rad(theta1)),
    [wx1, wy1, wz1, theta1]
  );

  const q2 = useMemo(
    () => quaternionFromAxisAngle(axis2, deg2rad(theta2)),
    [wx2, wy2, wz2, theta2]
  );

  const qInterp = useMemo(() => quaternionSlerp(q1, q2, t), [q1, q2, t]);

  const resetQuaternions = () => {
    setWx1(0); setWy1(0); setWz1(1); setTheta1(0);
    setWx2(1); setWy2(0); setWz2(0); setTheta2(90);
    setT(0.5);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={language === 'zh' ? '四元数' : 'Quaternions'} type="info">
        {language === 'zh' ? (
          <>
            四元数是一个4维数：<strong>q = (w, x, y, z)</strong>
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              q = cos(θ/2) + sin(θ/2)(xi + yj + zk)
            </div>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>避免万向节死锁</li>
              <li>平滑插值（SLERP）</li>
              <li>数值稳定性好</li>
            </ul>
          </>
        ) : (
          <>
            A quaternion is a 4D number: <strong>q = (w, x, y, z)</strong>
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              q = cos(θ/2) + sin(θ/2)(xi + yj + zk)
            </div>
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>Avoids gimbal lock</li>
              <li>Smooth interpolation (SLERP)</li>
              <li>Numerically stable</li>
            </ul>
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? 'SLERP 插值' : 'SLERP Interpolation'} type="success">
        {language === 'zh' ? (
          <>
            球面线性插值（SLERP）在四元数间平滑过渡：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              slerp(q₁, q₂, t) = q₁(q₁⁻¹q₂)ᵗ
            </div>
            参数 t ∈ [0, 1] 控制插值位置。
          </>
        ) : (
          <>
            Spherical Linear Interpolation (SLERP) smoothly transitions between quaternions:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              slerp(q₁, q₂, t) = q₁(q₁⁻¹q₂)ᵗ
            </div>
            Parameter t ∈ [0, 1] controls interpolation position.
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '可视化说明' : 'Visualization Guide'} type="info">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-red-400">红色立方体</span>：起始姿态 q₁</li>
            <li><span className="text-green-400">绿色立方体</span>：目标姿态 q₂</li>
            <li><span className="text-purple-400">紫色立方体</span>：插值结果</li>
            <li>调整 t 观察平滑过渡</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-red-400">Red cube</span>: Start pose q₁</li>
            <li><span className="text-green-400">Green cube</span>: End pose q₂</li>
            <li><span className="text-purple-400">Purple cube</span>: Interpolated result</li>
            <li>Adjust t to observe smooth transition</li>
          </ul>
        )}
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [5, 3, 5], fov: 50 }}>
        <Scene3D q1={q1} q2={q2} t={t} showBoth={showBothPoses} />
      </Canvas>

      <div className="absolute top-4 right-4 bg-gray-900/80 rounded-lg p-3 backdrop-blur-sm">
        <div className="text-white text-sm space-y-2">
          <div className="flex items-center justify-between">
            <span>{language === 'zh' ? '显示起止姿态' : 'Show Start/End'}</span>
            <input
              type="checkbox"
              checked={showBothPoses}
              onChange={(e) => setShowBothPoses(e.target.checked)}
              className="ml-2"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-red-400 mb-3">
        {language === 'zh' ? '起始四元数 q₁' : 'Start Quaternion q₁'}
      </h3>
      <div className="space-y-2">
        <Slider
          label="ω₁x"
          value={wx1}
          onChange={setWx1}
          min={-1}
          max={1}
          step={0.01}
          color="red"
        />
        <Slider
          label="ω₁y"
          value={wy1}
          onChange={setWy1}
          min={-1}
          max={1}
          step={0.01}
          color="green"
        />
        <Slider
          label="ω₁z"
          value={wz1}
          onChange={setWz1}
          min={-1}
          max={1}
          step={0.01}
          color="blue"
        />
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
        {language === 'zh' ? '目标四元数 q₂' : 'End Quaternion q₂'}
      </h3>
      <div className="space-y-2">
        <Slider
          label="ω₂x"
          value={wx2}
          onChange={setWx2}
          min={-1}
          max={1}
          step={0.01}
          color="red"
        />
        <Slider
          label="ω₂y"
          value={wy2}
          onChange={setWy2}
          min={-1}
          max={1}
          step={0.01}
          color="green"
        />
        <Slider
          label="ω₂z"
          value={wz2}
          onChange={setWz2}
          min={-1}
          max={1}
          step={0.01}
          color="blue"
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

      <h3 className="text-sm font-semibold text-purple-400 mt-4 mb-3">
        {language === 'zh' ? 'SLERP 插值参数' : 'SLERP Parameter'}
      </h3>
      <Slider
        label="t"
        value={t}
        onChange={setT}
        min={0}
        max={1}
        step={0.01}
        color="purple"
      />

      <Button onClick={resetQuaternions} variant="outline" size="sm" fullWidth>
        {language === 'zh' ? '重置' : 'Reset'}
      </Button>

      <div className="border-t border-gray-700 pt-4">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <h4 className="text-xs font-semibold text-red-400 mb-2">q₁</h4>
          <p className="text-sm font-mono text-white">
            ({q1[0].toFixed(3)}, {q1[1].toFixed(3)}, {q1[2].toFixed(3)}, {q1[3].toFixed(3)})
          </p>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2 mt-2">
          <h4 className="text-xs font-semibold text-green-400 mb-2">q₂</h4>
          <p className="text-sm font-mono text-white">
            ({q2[0].toFixed(3)}, {q2[1].toFixed(3)}, {q2[2].toFixed(3)}, {q2[3].toFixed(3)})
          </p>
        </div>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-purple-700/50 space-y-2 mt-2">
          <h4 className="text-xs font-semibold text-purple-400 mb-2">
            {language === 'zh' ? '插值结果' : 'Interpolated'}
          </h4>
          <p className="text-sm font-mono text-white">
            ({qInterp[0].toFixed(3)}, {qInterp[1].toFixed(3)}, {qInterp[2].toFixed(3)}, {qInterp[3].toFixed(3)})
          </p>
        </div>

        <FormulaDisplay
          formula="q_{slerp} = q_1 (q_1^{-1} q_2)^t"
          label="SLERP"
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
          '为什么四元数比欧拉角更适合插值？' :
          'Why are quaternions better than Euler angles for interpolation?'}
      </p>
      <p className="text-xs text-gray-500">
        {language === 'zh' ?
          '答案：四元数的 SLERP 插值在球面上进行，保证了恒定的角速度和最短路径旋转，而欧拉角插值会产生不自然的运动和万向节死锁问题。' :
          'Answer: Quaternion SLERP interpolation occurs on a sphere, guaranteeing constant angular velocity and shortest-path rotation, while Euler angle interpolation produces unnatural motion and gimbal lock issues.'}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={language === 'zh' ? '四元数与SLERP插值' : 'Quaternions & SLERP Interpolation'}
      description={language === 'zh' ?
        '探索四元数表示和球面线性插值' :
        'Explore quaternion representation and spherical linear interpolation'}
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={bottomBar}
      linkedModules={[
        { id: 'euler-angles', title: language === 'zh' ? '欧拉角' : 'Euler Angles' },
        { id: 'axis-angle', title: language === 'zh' ? '轴角表示' : 'Axis-Angle' }
      ]}
    />
  );
};

export default QuaternionModule;
