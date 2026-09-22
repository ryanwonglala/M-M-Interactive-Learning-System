import { useState, useMemo } from 'react';
import { Sphere, Line } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay, FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import SceneCanvas from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import { quizzes } from '../../data/quizzes';
import { axisAngleToRotationMatrix, deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import * as THREE from 'three';
import type { Vec3 } from '../../types';

const normalize = (axis: Vec3): Vec3 => {
  const [wx, wy, wz] = axis;
  const norm = Math.sqrt(wx * wx + wy * wy + wz * wz);
  return norm > 0.001 ? [wx / norm, wy / norm, wz / norm] : [0, 0, 1];
};

const AxisVisualization = ({ axis, angle }: { axis: Vec3; angle: number }) => {
  const normalizedAxis = useMemo(() => normalize(axis), [axis]);

  const matrix = useMemo(() => {
    const R = axisAngleToRotationMatrix(normalizedAxis, angle);
    return new THREE.Matrix4().set(
      R[0][0], R[0][1], R[0][2], 0,
      R[1][0], R[1][1], R[1][2], 0,
      R[2][0], R[2][1], R[2][2], 0,
      0, 0, 0, 1,
    );
  }, [normalizedAxis, angle]);

  return (
    <group>
      {/* 单位球面 */}
      <Sphere args={[2, 32, 32]}>
        <meshBasicMaterial color="#3b82f6" transparent opacity={0.1} wireframe />
      </Sphere>

      {/* 旋转轴（穿过球心的直线）*/}
      <Line
        points={[
          [normalizedAxis[0] * -3, normalizedAxis[1] * -3, normalizedAxis[2] * -3],
          [normalizedAxis[0] * 3, normalizedAxis[1] * 3, normalizedAxis[2] * 3],
        ]}
        color="#fbbf24"
        lineWidth={4}
      />

      {/* 轴上的箭头 */}
      <arrowHelper
        args={[
          new THREE.Vector3(...normalizedAxis),
          new THREE.Vector3(0, 0, 0),
          2.5,
          0xfbbf24,
          0.3,
          0.2,
        ]}
      />

      {/* 球面上的点显示轴方向 */}
      <mesh position={[normalizedAxis[0] * 2, normalizedAxis[1] * 2, normalizedAxis[2] * 2]}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color="#fbbf24" emissive="#fbbf24" emissiveIntensity={0.5} />
      </mesh>

      {/* 旋转的立方体 */}
      <group matrix={matrix} matrixAutoUpdate={false}>
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color="#8b5cf6" transparent opacity={0.8} />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1, 1, 1)]} />
          <lineBasicMaterial color="#a78bfa" />
        </lineSegments>
      </group>

      <CoordinateAxes scale={1.5} showLabels={true} />
    </group>
  );
};

const AxisAngleModule = () => {
  const { L } = useLanguage();
  const { markQuizPassed } = useProgress();

  const [wx, setWx] = useState(0);
  const [wy, setWy] = useState(0);
  const [wz, setWz] = useState(1);
  const [theta, setTheta] = useState(45);

  const axis = useMemo<Vec3>(() => [wx, wy, wz], [wx, wy, wz]);
  const norm = Math.sqrt(wx * wx + wy * wy + wz * wz);
  const normalizedAxis = useMemo(() => normalize(axis), [axis]);

  const rotationMatrix = useMemo(
    () => axisAngleToRotationMatrix(normalizedAxis, deg2rad(theta)),
    [normalizedAxis, theta],
  );

  // 反对称矩阵 [ω]×
  const skewSymmetric = useMemo(
    () => [
      [0, -normalizedAxis[2], normalizedAxis[1]],
      [normalizedAxis[2], 0, -normalizedAxis[0]],
      [-normalizedAxis[1], normalizedAxis[0], 0],
    ],
    [normalizedAxis],
  );

  const resetAxis = () => {
    setWx(0);
    setWy(0);
    setWz(1);
    setTheta(45);
  };

  const setAxis = (x: number, y: number, z: number) => {
    setWx(x);
    setWy(y);
    setWz(z);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={L('Axis-Angle Representation', '轴角表示')} type="info">
        {L(
          'Any rotation can be represented as rotating by angle θ around some axis ω̂. This is more intuitive than Euler angles and avoids gimbal lock.',
          '任何旋转都可以表示为绕某个轴 ω̂ 旋转角度 θ。这比欧拉角更直观，且没有万向节死锁问题。',
        )}
      </ConceptCard>

      <ConceptCard title={L("Rodrigues' Formula", '罗德里格斯公式')} type="success">
        {L(
          "Converting axis-angle to rotation matrix uses Rodrigues' formula:",
          '将轴角转换为旋转矩阵使用罗德里格斯公式：',
        )}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
          R = I + sin(θ)[ω]× + (1-cos(θ))[ω]×²
        </div>
        {L('where [ω]× is the skew-symmetric matrix.', '其中 [ω]× 是反对称矩阵。')}
      </ConceptCard>

      <ConceptCard title={L('Visualization Guide', '可视化说明')} type="info">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <span className="text-blue-400">{L('Blue sphere', '蓝色球面')}</span>
            {L(': Unit sphere', '：单位球')}
          </li>
          <li>
            <span className="text-yellow-400">{L('Yellow line/arrow', '黄色线/箭头')}</span>
            {L(': Rotation axis ω̂', '：旋转轴 ω̂')}
          </li>
          <li>
            <span className="text-purple-400">{L('Purple cube', '紫色立方体')}</span>
            {L(': Rotating object', '：旋转的物体')}
          </li>
          <li>{L('Cube rotates θ degrees around yellow axis', '立方体绕黄色轴旋转 θ 角度')}</li>
        </ul>
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <SceneCanvas cameraPosition={[5, 3, 5]}>
      <AxisVisualization axis={axis} angle={deg2rad(theta)} />
    </SceneCanvas>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-yellow-400 mb-3">
        {L('Rotation Axis ω', '旋转轴 ω')}
      </h3>
      <div className="space-y-3">
        <Slider label="ωx" value={wx} onChange={setWx} min={-1} max={1} step={0.01} color="red" />
        <Slider label="ωy" value={wy} onChange={setWy} min={-1} max={1} step={0.01} color="green" />
        <Slider label="ωz" value={wz} onChange={setWz} min={-1} max={1} step={0.01} color="blue" />

        <div className="grid grid-cols-4 gap-1 pt-2">
          <Button onClick={() => setAxis(1, 0, 0)} variant="outline" size="sm">
            X
          </Button>
          <Button onClick={() => setAxis(0, 1, 0)} variant="outline" size="sm">
            Y
          </Button>
          <Button onClick={() => setAxis(0, 0, 1)} variant="outline" size="sm">
            Z
          </Button>
          <Button onClick={resetAxis} variant="outline" size="sm">
            {L('Reset', '重置')}
          </Button>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-blue-400 mt-4">
        {L('Rotation Angle θ', '旋转角度 θ')}
      </h3>
      <Slider label="θ" value={theta} onChange={setTheta} min={-180} max={180} unit="°" color="blue" />

      <div className="border-t border-gray-700 pt-4">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <h4 className="text-xs font-semibold text-gray-400 mb-2">
            {L('Normalized Axis ω̂', '归一化轴 ω̂')}
          </h4>
          <p className="text-sm font-mono text-white">
            [{normalizedAxis[0].toFixed(3)}, {normalizedAxis[1].toFixed(3)},{' '}
            {normalizedAxis[2].toFixed(3)}]
          </p>
          <p className="text-xs text-gray-400 mt-2">
            {L('Magnitude', '模长')}: {norm.toFixed(3)}
          </p>
        </div>

        <MatrixDisplay matrix={skewSymmetric} label="[ω]×" decimals={3} />
        <MatrixDisplay matrix={rotationMatrix} label="R" decimals={3} />

        <FormulaDisplay
          formula="R = I + \sin\theta [\omega]_\times + (1-\cos\theta) [\omega]_\times^2"
          label={L("Rodrigues' Formula", '罗德里格斯公式')}
        />
      </div>
    </div>
  );

  return (
    <ModuleLayout
      moduleId="axis-angle"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard questions={quizzes['axis-angle']} onPass={() => markQuizPassed('axis-angle')} />
      }
    />
  );
};

export default AxisAngleModule;
