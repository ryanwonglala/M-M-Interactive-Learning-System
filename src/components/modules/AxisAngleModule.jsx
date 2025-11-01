import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Sphere, Line } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay, FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import { axisAngleToRotationMatrix, deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import * as THREE from 'three';

const AxisVisualization = ({ axis, angle }) => {
  const [wx, wy, wz] = axis;
  const norm = Math.sqrt(wx * wx + wy * wy + wz * wz);
  const normalizedAxis = norm > 0.001 ? [wx / norm, wy / norm, wz / norm] : [0, 0, 1];

  // 创建旋转后的立方体
  const rotationMatrix = useMemo(
    () => axisAngleToRotationMatrix(normalizedAxis, angle),
    [normalizedAxis, angle]
  );

  const matrix = new THREE.Matrix4();
  matrix.set(
    rotationMatrix[0][0], rotationMatrix[0][1], rotationMatrix[0][2], 0,
    rotationMatrix[1][0], rotationMatrix[1][1], rotationMatrix[1][2], 0,
    rotationMatrix[2][0], rotationMatrix[2][1], rotationMatrix[2][2], 0,
    0, 0, 0, 1
  );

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
          [normalizedAxis[0] * 3, normalizedAxis[1] * 3, normalizedAxis[2] * 3]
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
          0.2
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

      {/* 参考坐标轴 */}
      <CoordinateAxes scale={1.5} showLabels={true} />
    </group>
  );
};

const Scene3D = ({ axis, angle }) => {
  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />

      <AxisVisualization axis={axis} angle={angle} />

      <OrbitControls enableDamping dampingFactor={0.05} />
    </>
  );
};

const AxisAngleModule = () => {
  const { language } = useLanguage();

  // 轴向量分量
  const [wx, setWx] = useState(0);
  const [wy, setWy] = useState(0);
  const [wz, setWz] = useState(1);

  // 旋转角度
  const [theta, setTheta] = useState(45);

  const axis = [wx, wy, wz];
  const norm = Math.sqrt(wx * wx + wy * wy + wz * wz);
  const normalizedAxis = norm > 0.001 ? [wx / norm, wy / norm, wz / norm] : [0, 0, 1];

  const rotationMatrix = useMemo(
    () => axisAngleToRotationMatrix(normalizedAxis, deg2rad(theta)),
    [normalizedAxis, theta]
  );

  // 反对称矩阵 [ω]×
  const skewSymmetric = [
    [0, -normalizedAxis[2], normalizedAxis[1]],
    [normalizedAxis[2], 0, -normalizedAxis[0]],
    [-normalizedAxis[1], normalizedAxis[0], 0]
  ];

  const resetAxis = () => {
    setWx(0);
    setWy(0);
    setWz(1);
    setTheta(45);
  };

  const setXAxis = () => {
    setWx(1); setWy(0); setWz(0);
  };

  const setYAxis = () => {
    setWx(0); setWy(1); setWz(0);
  };

  const setZAxis = () => {
    setWx(0); setWy(0); setWz(1);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={language === 'zh' ? '轴角表示' : 'Axis-Angle Representation'} type="info">
        {language === 'zh' ? (
          <>
            任何旋转都可以表示为绕<strong>某个轴 ω̂</strong>旋转<strong>角度 θ</strong>。
            这比欧拉角更直观，且没有万向节死锁问题。
          </>
        ) : (
          <>
            Any rotation can be represented as rotating by <strong>angle θ</strong> around <strong>some axis ω̂</strong>.
            This is more intuitive than Euler angles and avoids gimbal lock.
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '罗德里格斯公式' : "Rodrigues' Formula"} type="success">
        {language === 'zh' ? (
          <>
            将轴角转换为旋转矩阵使用罗德里格斯公式：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              R = I + sin(θ)[ω]× + (1-cos(θ))[ω]×²
            </div>
            其中 [ω]× 是反对称矩阵。
          </>
        ) : (
          <>
            Converting axis-angle to rotation matrix uses Rodrigues' formula:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              R = I + sin(θ)[ω]× + (1-cos(θ))[ω]×²
            </div>
            where [ω]× is the skew-symmetric matrix.
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '可视化说明' : 'Visualization Guide'} type="info">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-blue-400">蓝色球面</span>：单位球</li>
            <li><span className="text-yellow-400">黄色线/箭头</span>：旋转轴 ω̂</li>
            <li><span className="text-purple-400">紫色立方体</span>：旋转的物体</li>
            <li>立方体绕黄色轴旋转 θ 角度</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-blue-400">Blue sphere</span>: Unit sphere</li>
            <li><span className="text-yellow-400">Yellow line/arrow</span>: Rotation axis ω̂</li>
            <li><span className="text-purple-400">Purple cube</span>: Rotating object</li>
            <li>Cube rotates θ degrees around yellow axis</li>
          </ul>
        )}
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full">
      <Canvas camera={{ position: [5, 3, 5], fov: 50 }}>
        <Scene3D axis={axis} angle={deg2rad(theta)} />
      </Canvas>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-yellow-400 mb-3">
        {language === 'zh' ? '旋转轴 ω' : 'Rotation Axis ω'}
      </h3>
      <div className="space-y-3">
        <Slider
          label="ωx"
          value={wx}
          onChange={setWx}
          min={-1}
          max={1}
          step={0.01}
          color="red"
        />
        <Slider
          label="ωy"
          value={wy}
          onChange={setWy}
          min={-1}
          max={1}
          step={0.01}
          color="green"
        />
        <Slider
          label="ωz"
          value={wz}
          onChange={setWz}
          min={-1}
          max={1}
          step={0.01}
          color="blue"
        />

        <div className="grid grid-cols-4 gap-1 pt-2">
          <Button onClick={setXAxis} variant="outline" size="sm">X</Button>
          <Button onClick={setYAxis} variant="outline" size="sm">Y</Button>
          <Button onClick={setZAxis} variant="outline" size="sm">Z</Button>
          <Button onClick={resetAxis} variant="outline" size="sm">
            {language === 'zh' ? '重置' : 'Reset'}
          </Button>
        </div>
      </div>

      <h3 className="text-sm font-semibold text-blue-400 mt-4">
        {language === 'zh' ? '旋转角度 θ' : 'Rotation Angle θ'}
      </h3>
      <Slider
        label="θ"
        value={theta}
        onChange={setTheta}
        min={-180}
        max={180}
        unit="°"
        color="blue"
      />

      <div className="border-t border-gray-700 pt-4">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <h4 className="text-xs font-semibold text-gray-400 mb-2">
            {language === 'zh' ? '归一化轴 ω̂' : 'Normalized Axis ω̂'}
          </h4>
          <p className="text-sm font-mono text-white">
            [{normalizedAxis[0].toFixed(3)}, {normalizedAxis[1].toFixed(3)}, {normalizedAxis[2].toFixed(3)}]
          </p>
          <p className="text-xs text-gray-400 mt-2">
            {language === 'zh' ? '模长' : 'Magnitude'}: {norm.toFixed(3)}
          </p>
        </div>

        <MatrixDisplay matrix={skewSymmetric} label="[ω]×" decimals={3} />
        <MatrixDisplay matrix={rotationMatrix} label="R" decimals={3} />

        <FormulaDisplay
          formula="R = I + \sin\theta [\omega]_\times + (1-\cos\theta) [\omega]_\times^2"
          label={language === 'zh' ? '罗德里格斯公式' : "Rodrigues' Formula"}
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
          '如果旋转角度 θ = 0，旋转矩阵是什么？' :
          'If rotation angle θ = 0, what is the rotation matrix?'}
      </p>
      <p className="text-xs text-gray-500">
        {language === 'zh' ?
          '答案：当 θ = 0 时，sin(0) = 0 且 1-cos(0) = 0，所以 R = I（单位矩阵），即没有旋转。' :
          'Answer: When θ = 0, sin(0) = 0 and 1-cos(0) = 0, so R = I (identity matrix), meaning no rotation.'}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={language === 'zh' ? '轴角表示' : 'Axis-Angle Representation'}
      description={language === 'zh' ?
        '使用罗德里格斯公式理解绕任意轴的旋转' :
        'Understand rotation as angle around an arbitrary axis using Rodrigues\' formula'}
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={bottomBar}
      linkedModules={[
        { id: 'rotation-matrix', title: language === 'zh' ? '旋转矩阵' : 'Rotation Matrix' },
        { id: 'quaternion', title: language === 'zh' ? '四元数' : 'Quaternion' }
      ]}
    />
  );
};

export default AxisAngleModule;
