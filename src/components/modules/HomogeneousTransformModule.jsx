import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line, Text } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import {
  createHomogeneousTransform,
  invertHomogeneousTransform,
  eulerToRotationMatrix,
  deg2rad
} from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import * as THREE from 'three';

const TransformedFrame = ({ T, label, color = '#3b82f6' }) => {
  // 从齐次变换矩阵提取旋转和平移
  const position = [T[0][3], T[1][3], T[2][3]];
  const rotationMatrix = [
    [T[0][0], T[0][1], T[0][2]],
    [T[1][0], T[1][1], T[1][2]],
    [T[2][0], T[2][1], T[2][2]]
  ];

  const matrix = new THREE.Matrix4();
  matrix.set(
    T[0][0], T[0][1], T[0][2], T[0][3],
    T[1][0], T[1][1], T[1][2], T[1][3],
    T[2][0], T[2][1], T[2][2], T[2][3],
    0, 0, 0, 1
  );

  return (
    <group>
      {/* 从原点到新坐标系的连线 */}
      <Line
        points={[[0, 0, 0], position]}
        color={color}
        lineWidth={2}
        dashed
        dashScale={10}
      />

      {/* 变换后的坐标系 */}
      <group matrix={matrix} matrixAutoUpdate={false}>
        <CoordinateAxes scale={1.5} showLabels={true} />

        {/* 立方体显示方向 */}
        <mesh>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial
            color={color}
            transparent
            opacity={0.6}
          />
        </mesh>

        {/* 标签 */}
        {label && (
          <Text
            position={[0, 1, 0]}
            fontSize={0.3}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {label}
          </Text>
        )}
      </group>
    </group>
  );
};

const Scene3D = ({ T, showInverse, Tinv }) => {
  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />

      {/* 参考网格 */}
      <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, 0, 0]} />

      {/* 原始坐标系 */}
      <CoordinateAxes scale={2} showLabels={true} />
      <Text
        position={[0, 2.5, 0]}
        fontSize={0.3}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Origin {'{0}'}
      </Text>

      {/* 变换后的坐标系 */}
      <TransformedFrame T={T} label="{1}" color="#3b82f6" />

      {/* 显示逆变换 */}
      {showInverse && Tinv && (
        <TransformedFrame T={Tinv} label="{1}⁻¹" color="#8b5cf6" />
      )}

      <OrbitControls enableDamping dampingFactor={0.05} />
    </>
  );
};

const HomogeneousTransformModule = () => {
  const { language } = useLanguage();

  // 旋转参数
  const [thetaX, setThetaX] = useState(0);
  const [thetaY, setThetaY] = useState(0);
  const [thetaZ, setThetaZ] = useState(0);

  // 平移参数
  const [tx, setTx] = useState(2);
  const [ty, setTy] = useState(1);
  const [tz, setTz] = useState(0.5);

  const [showInverse, setShowInverse] = useState(false);

  // 计算齐次变换矩阵
  const T = useMemo(() => {
    const R = eulerToRotationMatrix(
      deg2rad(thetaZ),
      deg2rad(thetaY),
      deg2rad(thetaX)
    );
    const p = [tx, ty, tz];
    return createHomogeneousTransform(R, p);
  }, [thetaX, thetaY, thetaZ, tx, ty, tz]);

  // 计算逆变换
  const Tinv = useMemo(() => {
    return invertHomogeneousTransform(T);
  }, [T]);

  const resetTransform = () => {
    setThetaX(0);
    setThetaY(0);
    setThetaZ(0);
    setTx(2);
    setTy(1);
    setTz(0.5);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={language === 'zh' ? '齐次变换矩阵' : 'Homogeneous Transformation'} type="info">
        {language === 'zh' ? (
          <>
            齐次变换矩阵<strong>T</strong>将旋转和平移组合到一个4×4矩阵中：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-sm font-mono">
              T = [R | p]<br />
              &nbsp;&nbsp;&nbsp;&nbsp;[0 | 1]
            </div>
            其中 R 是 3×3 旋转矩阵，p 是 3×1 平移向量。
          </>
        ) : (
          <>
            A homogeneous transformation matrix <strong>T</strong> combines rotation and translation in a single 4×4 matrix:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-sm font-mono">
              T = [R | p]<br />
              &nbsp;&nbsp;&nbsp;&nbsp;[0 | 1]
            </div>
            where R is a 3×3 rotation matrix and p is a 3×1 translation vector.
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '关键优势' : 'Key Advantages'} type="success">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>统一表示旋转和平移</li>
            <li>易于链式组合：T₃ = T₁ × T₂</li>
            <li>简化多坐标系变换</li>
            <li>机器人运动学的标准表示</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li>Unified rotation + translation</li>
            <li>Easy to chain: T₃ = T₁ × T₂</li>
            <li>Simplifies multi-frame transforms</li>
            <li>Standard for robot kinematics</li>
          </ul>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '逆变换' : 'Inverse Transform'} type="info">
        {language === 'zh' ? (
          <>
            逆变换 T⁻¹ 将坐标系变回原点：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-sm font-mono">
              T⁻¹ = [Rᵀ | -Rᵀp]<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0  |  1  ]
            </div>
            勾选"显示逆变换"查看紫色坐标系。
          </>
        ) : (
          <>
            The inverse transform T⁻¹ transforms back to origin:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-sm font-mono">
              T⁻¹ = [Rᵀ | -Rᵀp]<br />
              &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0  |  1  ]
            </div>
            Check "Show Inverse" to see the purple frame.
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '可视化说明' : 'Visualization Guide'} type="success">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-white">白色</span>：原始坐标系 {'{0}'}</li>
            <li><span className="text-blue-400">蓝色</span>：变换后坐标系 {'{1}'}</li>
            <li><span className="text-purple-400">紫色</span>：逆变换坐标系 {'{1}⁻¹'}</li>
            <li>虚线显示平移向量</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-white">White</span>: Original frame {'{0}'}</li>
            <li><span className="text-blue-400">Blue</span>: Transformed frame {'{1}'}</li>
            <li><span className="text-purple-400">Purple</span>: Inverse frame {'{1}⁻¹'}</li>
            <li>Dashed line shows translation vector</li>
          </ul>
        )}
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full relative">
      <Canvas camera={{ position: [6, 4, 6], fov: 50 }}>
        <Scene3D T={T} showInverse={showInverse} Tinv={Tinv} />
      </Canvas>

      <div className="absolute top-4 right-4 bg-gray-900/80 rounded-lg p-3 backdrop-blur-sm">
        <div className="text-white text-sm space-y-2">
          <div className="flex items-center justify-between">
            <span>{language === 'zh' ? '显示逆变换' : 'Show Inverse'}</span>
            <input
              type="checkbox"
              checked={showInverse}
              onChange={(e) => setShowInverse(e.target.checked)}
              className="ml-2"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-blue-400">
        {language === 'zh' ? '旋转 (R)' : 'Rotation (R)'}
      </h3>
      <div className="space-y-3">
        <Slider
          label={`θx ${language === 'zh' ? '(滚转)' : '(Roll)'}`}
          value={thetaX}
          onChange={setThetaX}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />
        <Slider
          label={`θy ${language === 'zh' ? '(俯仰)' : '(Pitch)'}`}
          value={thetaY}
          onChange={setThetaY}
          min={-180}
          max={180}
          unit="°"
          color="green"
        />
        <Slider
          label={`θz ${language === 'zh' ? '(偏航)' : '(Yaw)'}`}
          value={thetaZ}
          onChange={setThetaZ}
          min={-180}
          max={180}
          unit="°"
          color="blue"
        />
      </div>

      <h3 className="text-sm font-semibold text-green-400 mt-4">
        {language === 'zh' ? '平移 (p)' : 'Translation (p)'}
      </h3>
      <div className="space-y-3">
        <Slider
          label="X"
          value={tx}
          onChange={setTx}
          min={-5}
          max={5}
          step={0.1}
          unit="m"
          color="red"
        />
        <Slider
          label="Y"
          value={ty}
          onChange={setTy}
          min={-5}
          max={5}
          step={0.1}
          unit="m"
          color="green"
        />
        <Slider
          label="Z"
          value={tz}
          onChange={setTz}
          min={-5}
          max={5}
          step={0.1}
          unit="m"
          color="blue"
        />

        <Button onClick={resetTransform} variant="outline" size="sm" fullWidth>
          {language === 'zh' ? '重置' : 'Reset'}
        </Button>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <MatrixDisplay matrix={T} label="T" decimals={2} />

        {showInverse && (
          <div className="mt-4">
            <MatrixDisplay matrix={Tinv} label="T⁻¹" decimals={2} />
          </div>
        )}

        <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700 mt-4">
          <p className="text-xs text-gray-400 mb-2">
            {language === 'zh' ? '平移向量' : 'Translation Vector'}:
          </p>
          <p className="text-sm font-mono text-white">
            p = [{tx.toFixed(2)}, {ty.toFixed(2)}, {tz.toFixed(2)}]ᵀ
          </p>
          <p className="text-xs text-gray-400 mt-2">
            {language === 'zh' ? '距离' : 'Distance'}: {Math.sqrt(tx*tx + ty*ty + tz*tz).toFixed(2)}m
          </p>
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
          '为什么要使用4×4矩阵而不是分开存储旋转和平移？' :
          'Why use a 4×4 matrix instead of storing rotation and translation separately?'}
      </p>
      <p className="text-xs text-gray-500">
        {language === 'zh' ?
          '答案：齐次变换矩阵可以用一次矩阵乘法同时执行旋转和平移，并且可以方便地链式组合多个变换（T₃ = T₁ × T₂）。这在机器人学中处理多个连杆的坐标变换时特别有用。' :
          'Answer: Homogeneous transformation matrices allow rotation and translation to be performed in a single matrix multiplication, and can be easily chained (T₃ = T₁ × T₂). This is especially useful in robotics when dealing with coordinate transforms across multiple links.'}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={language === 'zh' ? '齐次变换矩阵' : 'Homogeneous Transformation Matrix'}
      description={language === 'zh' ?
        '在单个4×4矩阵中组合旋转和平移' :
        'Combine rotation and translation in a single 4×4 matrix representation'}
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={bottomBar}
      linkedModules={[
        { id: 'rotation-matrix', title: language === 'zh' ? '旋转矩阵' : 'Rotation Matrix' },
        { id: 'dh-parameters', title: language === 'zh' ? 'DH参数' : 'DH Parameters' }
      ]}
    />
  );
};

export default HomogeneousTransformModule;
