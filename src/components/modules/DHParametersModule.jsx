import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Line, Text } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import { dhTransform, deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import * as THREE from 'three';

const DHLink = ({ T, label, color = '#3b82f6', startPosition = [0, 0, 0] }) => {
  const position = [T[0][3], T[1][3], T[2][3]];

  const matrix = new THREE.Matrix4();
  matrix.set(
    T[0][0], T[0][1], T[0][2], T[0][3],
    T[1][0], T[1][1], T[1][2], T[1][3],
    T[2][0], T[2][1], T[2][2], T[2][3],
    0, 0, 0, 1
  );

  return (
    <group>
      <Line
        points={[startPosition, position]}
        color={color}
        lineWidth={5}
      />

      <mesh position={position}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <group matrix={matrix} matrixAutoUpdate={false}>
        <CoordinateAxes scale={1} showLabels={true} />

        {label && (
          <Text
            position={[0, 0.8, 0]}
            fontSize={0.25}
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

const Scene3D = ({ T1, T2, T3 }) => {
  // 提取T1 (Link 1) 的末端位置
  const pos1 = [T1[0][3], T1[1][3], T1[2][3]];
  // 提取T2 (Link 2) 的末端位置
  const pos2 = [T2[0][3], T2[1][3], T2[2][3]];

  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />

      <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -0.5, 0]} />

      <CoordinateAxes scale={1.5} showLabels={true} />
      <Text
        position={[0, 1.8, 0]}
        fontSize={0.25}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
      >
        Base
      </Text>

      <DHLink T={T1} label="Link 1" color="#ef4444" startPosition={[0, 0, 0]} />
      <DHLink T={T2} label="Link 2" color="#22c55e" startPosition={pos1} />
      <DHLink T={T3} label="Link 3" color="#3b82f6" startPosition={pos2} />

      <OrbitControls enableDamping dampingFactor={0.05} />
    </>
  );
};

const DHParametersModule = () => {
  const { language } = useLanguage();

  // Link 1 DH parameters
  const [theta1, setTheta1] = useState(0);
  const [d1, setD1] = useState(1);
  const [a1, setA1] = useState(1);
  const [alpha1, setAlpha1] = useState(0);

  // Link 2 DH parameters
  const [theta2, setTheta2] = useState(45);
  const [d2, setD2] = useState(0);
  const [a2, setA2] = useState(1.5);
  const [alpha2, setAlpha2] = useState(0);

  // Link 3 DH parameters
  const [theta3, setTheta3] = useState(30);
  const [d3, setD3] = useState(0);
  const [a3, setA3] = useState(1);
  const [alpha3, setAlpha3] = useState(0);

  const T1 = useMemo(() => dhTransform(
    deg2rad(theta1), d1, a1, deg2rad(alpha1)
  ), [theta1, d1, a1, alpha1]);

  const T2 = useMemo(() => {
    const T_01 = T1;
    const T_12 = dhTransform(deg2rad(theta2), d2, a2, deg2rad(alpha2));

    const result = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 1]
    ];

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 4; j++) {
        result[i][j] = 0; // 确保每次计算前清零
        for (let k = 0; k < 4; k++) {
          result[i][j] += T_01[i][k] * T_12[k][j];
        }
      }
    }
    // 手动设置 T[3][3]
    result[3][0] = 0;
    result[3][1] = 0;
    result[3][2] = 0;
    result[3][3] = 1;

    return result;
  }, [T1, theta2, d2, a2, alpha2]);

  const T3 = useMemo(() => {
    const T_02 = T2;
    const T_23 = dhTransform(deg2rad(theta3), d3, a3, deg2rad(alpha3));

    const result = [
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 0],
      [0, 0, 0, 1]
    ];

    for (let i = 0; i < 3; i++) {
      for (let j = 0; j < 4; j++) {
        result[i][j] = 0; // 确保每次计算前清零
        for (let k = 0; k < 4; k++) {
          result[i][j] += T_02[i][k] * T_23[k][j];
        }
      }
    }
    // 手动设置 T[3][3]
    result[3][0] = 0;
    result[3][1] = 0;
    result[3][2] = 0;
    result[3][3] = 1;
    
    return result;
  }, [T2, theta3, d3, a3, alpha3]);

  const resetParameters = () => {
    setTheta1(0); setD1(1); setA1(1); setAlpha1(0);
    setTheta2(45); setD2(0); setA2(1.5); setAlpha2(0);
    setTheta3(30); setD3(0); setA3(1); setAlpha3(0);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={language === 'zh' ? 'DH参数' : 'DH Parameters'} type="info">
        {language === 'zh' ? (
          <>
            Denavit-Hartenberg（DH）参数用<strong>4个参数</strong>描述连杆：
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li><strong>θ</strong>：关节角（绕 z 轴）</li>
              <li><strong>d</strong>：连杆偏移（沿 z 轴）</li>
              <li><strong>a</strong>：连杆长度（沿 x 轴）</li>
              <li><strong>α</strong>：连杆扭转（绕 x 轴）</li>
            </ul>
          </>
        ) : (
          <>
            Denavit-Hartenberg (DH) parameters describe links with <strong>4 parameters</strong>:
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li><strong>θ</strong>: Joint angle (about z)</li>
              <li><strong>d</strong>: Link offset (along z)</li>
              <li><strong>a</strong>: Link length (along x)</li>
              <li><strong>α</strong>: Link twist (about x)</li>
            </ul>
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? 'DH变换矩阵' : 'DH Transform Matrix'} type="success">
        {language === 'zh' ? (
          <>
            标准DH约定的变换矩阵：
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              T = Rz(θ) · Tz(d) · Tx(a) · Rx(α)
            </div>
            这提供了系统化的坐标系建立方法。
          </>
        ) : (
          <>
            Standard DH convention transform matrix:
            <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
              T = Rz(θ) · Tz(d) · Tx(a) · Rx(α)
            </div>
            This provides a systematic way to establish coordinate frames.
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '关节类型' : 'Joint Types'} type="info">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><strong>旋转关节</strong>：θ 可变，d 固定</li>
            <li><strong>移动关节</strong>：d 可变，θ 固定</li>
            <li>调整参数观察效果</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><strong>Revolute joint</strong>: θ varies, d fixed</li>
            <li><strong>Prismatic joint</strong>: d varies, θ fixed</li>
            <li>Adjust parameters to observe effects</li>
          </ul>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '可视化说明' : 'Visualization Guide'} type="success">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-red-400">红色</span>：连杆 1</li>
            <li><span className="text-green-400">绿色</span>：连杆 2</li>
            <li><span className="text-blue-400">蓝色</span>：连杆 3</li>
            <li>每个连杆显示局部坐标系</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-red-400">Red</span>: Link 1</li>
            <li><span className="text-green-400">Green</span>: Link 2</li>
            <li><span className="text-blue-400">Blue</span>: Link 3</li>
            <li>Each link shows local coordinate frame</li>
          </ul>
        )}
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full">
      <Canvas camera={{ position: [5, 4, 5], fov: 50 }}>
        <Scene3D T1={T1} T2={T2} T3={T3} />
      </Canvas>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-red-400 mb-3">
        {language === 'zh' ? '连杆 1 参数' : 'Link 1 Parameters'}
      </h3>
      <div className="space-y-2">
        <Slider label="θ₁" value={theta1} onChange={setTheta1} min={-180} max={180} unit="°" color="red" />
        <Slider label="d₁" value={d1} onChange={setD1} min={0} max={3} step={0.1} unit="m" color="red" />
        <Slider label="a₁" value={a1} onChange={setA1} min={0} max={3} step={0.1} unit="m" color="red" />
        <Slider label="α₁" value={alpha1} onChange={setAlpha1} min={-180} max={180} unit="°" color="red" />
      </div>

      <h3 className="text-sm font-semibold text-green-400 mt-4 mb-3">
        {language === 'zh' ? '连杆 2 参数' : 'Link 2 Parameters'}
      </h3>
      <div className="space-y-2">
        <Slider label="θ₂" value={theta2} onChange={setTheta2} min={-180} max={180} unit="°" color="green" />
        <Slider label="d₂" value={d2} onChange={setD2} min={0} max={3} step={0.1} unit="m" color="green" />
        <Slider label="a₂" value={a2} onChange={setA2} min={0} max={3} step={0.1} unit="m" color="green" />
        <Slider label="α₂" value={alpha2} onChange={setAlpha2} min={-180} max={180} unit="°" color="green" />
      </div>

      <h3 className="text-sm font-semibold text-blue-400 mt-4 mb-3">
        {language === 'zh' ? '连杆 3 参数' : 'Link 3 Parameters'}
      </h3>
      <div className="space-y-2">
        <Slider label="θ₃" value={theta3} onChange={setTheta3} min={-180} max={180} unit="°" color="blue" />
        <Slider label="d₃" value={d3} onChange={setD3} min={0} max={3} step={0.1} unit="m" color="blue" />
        <Slider label="a₃" value={a3} onChange={setA3} min={0} max={3} step={0.1} unit="m" color="blue" />
        <Slider label="α₃" value={alpha3} onChange={setAlpha3} min={-180} max={180} unit="°" color="blue" />
      </div>

      <Button onClick={resetParameters} variant="outline" size="sm" fullWidth>
        {language === 'zh' ? '重置' : 'Reset'}
      </Button>

      <div className="border-t border-gray-700 pt-4">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <h4 className="text-xs font-semibold text-blue-400 mb-2">
            {language === 'zh' ? '末端位置' : 'End Effector Position'}
          </h4>
          <p className="text-sm font-mono text-white">
            X: {T3[0][3].toFixed(2)} m<br />
            Y: {T3[1][3].toFixed(2)} m<br />
            Z: {T3[2][3].toFixed(2)} m
          </p>
        </div>

        <MatrixDisplay matrix={T3} label="T₀₃" decimals={2} />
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
          'DH参数的主要优势是什么？' :
          'What is the main advantage of DH parameters?'}
      </p>
      <p className="text-xs text-gray-500">
        {language === 'zh' ?
          '答案：DH参数提供了系统化的方法，仅用4个参数就能唯一确定相邻连杆间的空间关系。这种标准化使得机器人运动学建模变得简单且统一。' :
          'Answer: DH parameters provide a systematic method that uniquely defines the spatial relationship between adjacent links using only 4 parameters. This standardization makes robot kinematics modeling simple and unified.'}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={language === 'zh' ? 'DH参数' : 'DH Parameters'}
      description={language === 'zh' ?
        '使用Denavit-Hartenberg约定建立机器人运动学模型' :
        'Build robot kinematic models using Denavit-Hartenberg convention'}
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={bottomBar}
      linkedModules={[
        { id: 'homogeneous-transform', title: language === 'zh' ? '齐次变换' : 'Homogeneous Transform' },
        { id: 'forward-kinematics', title: language === 'zh' ? '正向运动学' : 'Forward Kinematics' }
      ]}
    />
  );
};

export default DHParametersModule;
