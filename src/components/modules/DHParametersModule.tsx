import { useState, useMemo } from 'react';
import { Line, Text } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import SceneCanvas from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import { quizzes } from '../../data/quizzes';
import { dhTransform, multiplyTransforms, deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import * as THREE from 'three';
import type { Matrix4x4, Vec3 } from '../../types';

interface DHParams {
  theta: number; // degrees
  d: number;
  a: number;
  alpha: number; // degrees
}

const DEFAULT_LINKS: DHParams[] = [
  { theta: 0, d: 1, a: 1, alpha: 0 },
  { theta: 45, d: 0, a: 1.5, alpha: 0 },
  { theta: 30, d: 0, a: 1, alpha: 0 },
];

const LINK_COLORS = ['#ef4444', '#22c55e', '#3b82f6'];

const DHLink = ({
  T,
  label,
  color = '#3b82f6',
  startPosition = [0, 0, 0],
}: {
  T: Matrix4x4;
  label?: string;
  color?: string;
  startPosition?: Vec3;
}) => {
  const position: Vec3 = [T[0][3], T[1][3], T[2][3]];

  const matrix = useMemo(
    () =>
      new THREE.Matrix4().set(
        T[0][0], T[0][1], T[0][2], T[0][3],
        T[1][0], T[1][1], T[1][2], T[1][3],
        T[2][0], T[2][1], T[2][2], T[2][3],
        0, 0, 0, 1,
      ),
    [T],
  );

  return (
    <group>
      <Line points={[startPosition, position]} color={color} lineWidth={5} />

      <mesh position={position}>
        <sphereGeometry args={[0.15, 16, 16]} />
        <meshStandardMaterial color={color} />
      </mesh>

      <group matrix={matrix} matrixAutoUpdate={false}>
        <CoordinateAxes scale={1} showLabels={true} />

        {label && (
          <Text position={[0, 0.8, 0]} fontSize={0.25} color="#ffffff" anchorX="center" anchorY="middle">
            {label}
          </Text>
        )}
      </group>
    </group>
  );
};

const DHParametersModule = () => {
  const { L } = useLanguage();
  const { markQuizPassed } = useProgress();

  const [links, setLinks] = useState<DHParams[]>(DEFAULT_LINKS);

  const setLink = (index: number, patch: Partial<DHParams>) => {
    setLinks((prev) => prev.map((l, i) => (i === index ? { ...l, ...patch } : l)));
  };

  // Cumulative transforms T_0i for each link
  const transforms = useMemo<Matrix4x4[]>(() => {
    const acc: Matrix4x4[] = [];
    let current: Matrix4x4 = [
      [1, 0, 0, 0],
      [0, 1, 0, 0],
      [0, 0, 1, 0],
      [0, 0, 0, 1],
    ];
    for (const link of links) {
      current = multiplyTransforms(
        current,
        dhTransform(deg2rad(link.theta), link.d, link.a, deg2rad(link.alpha)),
      );
      acc.push(current);
    }
    return acc;
  }, [links]);

  const endTransform = transforms[transforms.length - 1];

  const resetParameters = () => setLinks(DEFAULT_LINKS);

  const linkLabels = [L('Link 1 Parameters', '连杆 1 参数'), L('Link 2 Parameters', '连杆 2 参数'), L('Link 3 Parameters', '连杆 3 参数')];
  const paramLabels: (keyof DHParams)[] = ['theta', 'd', 'a', 'alpha'];
  const paramSymbols = ['θ', 'd', 'a', 'α'];
  const subscripts = ['₁', '₂', '₃'];

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={L('DH Parameters', 'DH参数')} type="info">
        {L(
          'Denavit-Hartenberg (DH) parameters describe links with 4 parameters:',
          'Denavit-Hartenberg（DH）参数用 4 个参数描述连杆：',
        )}
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li><strong>θ</strong>: {L('Joint angle (about z)', '关节角（绕 z 轴）')}</li>
          <li><strong>d</strong>: {L('Link offset (along z)', '连杆偏移（沿 z 轴）')}</li>
          <li><strong>a</strong>: {L('Link length (along x)', '连杆长度（沿 x 轴）')}</li>
          <li><strong>α</strong>: {L('Link twist (about x)', '连杆扭转（绕 x 轴）')}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={L('DH Transform Matrix', 'DH变换矩阵')} type="success">
        {L('Standard DH convention transform matrix:', '标准DH约定的变换矩阵：')}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-xs font-mono">
          T = Rz(θ) · Tz(d) · Tx(a) · Rx(α)
        </div>
        {L(
          'This provides a systematic way to establish coordinate frames.',
          '这提供了系统化的坐标系建立方法。',
        )}
      </ConceptCard>

      <ConceptCard title={L('Joint Types', '关节类型')} type="info">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <strong>{L('Revolute joint', '旋转关节')}</strong>
            {L(': θ varies, d fixed', '：θ 可变，d 固定')}
          </li>
          <li>
            <strong>{L('Prismatic joint', '移动关节')}</strong>
            {L(': d varies, θ fixed', '：d 可变，θ 固定')}
          </li>
          <li>{L('Adjust parameters to observe effects', '调整参数观察效果')}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={L('Visualization Guide', '可视化说明')} type="success">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <span className="text-red-400">{L('Red', '红色')}</span>
            {L(': Link 1', '：连杆 1')}
          </li>
          <li>
            <span className="text-green-400">{L('Green', '绿色')}</span>
            {L(': Link 2', '：连杆 2')}
          </li>
          <li>
            <span className="text-blue-400">{L('Blue', '蓝色')}</span>
            {L(': Link 3', '：连杆 3')}
          </li>
          <li>{L('Each link shows local coordinate frame', '每个连杆显示局部坐标系')}</li>
        </ul>
      </ConceptCard>
    </div>
  );

  const linkPositions: Vec3[] = transforms.map((T) => [T[0][3], T[1][3], T[2][3]]);

  const centerCanvas = (
    <SceneCanvas cameraPosition={[5, 4, 5]}>
      <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -0.5, 0]} />
      <CoordinateAxes scale={1.5} showLabels={true} />
      <Text position={[0, 1.8, 0]} fontSize={0.25} color="#ffffff" anchorX="center" anchorY="middle">
        Base
      </Text>

      {transforms.map((T, i) => (
        <DHLink
          key={i}
          T={T}
          label={`Link ${i + 1}`}
          color={LINK_COLORS[i]}
          startPosition={i === 0 ? [0, 0, 0] : linkPositions[i - 1]}
        />
      ))}
    </SceneCanvas>
  );

  const rightPanel = (
    <div className="space-y-4">
      {links.map((link, i) => (
        <div key={i}>
          <h3
            className="text-sm font-semibold mb-3"
            style={{ color: LINK_COLORS[i] }}
          >
            {linkLabels[i]}
          </h3>
          <div className="space-y-2">
            {paramLabels.map((param, p) => (
              <Slider
                key={param}
                label={`${paramSymbols[p]}${subscripts[i]}`}
                value={link[param]}
                onChange={(v) => setLink(i, { [param]: v })}
                min={param === 'theta' || param === 'alpha' ? -180 : 0}
                max={param === 'theta' || param === 'alpha' ? 180 : 3}
                step={param === 'theta' || param === 'alpha' ? 1 : 0.1}
                unit={param === 'theta' || param === 'alpha' ? '°' : 'm'}
                color={i === 0 ? 'red' : i === 1 ? 'green' : 'blue'}
              />
            ))}
          </div>
        </div>
      ))}

      <Button onClick={resetParameters} variant="outline" size="sm" fullWidth>
        {L('Reset', '重置')}
      </Button>

      <div className="border-t border-gray-700 pt-4">
        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <h4 className="text-xs font-semibold text-blue-400 mb-2">
            {L('End Effector Position', '末端位置')}
          </h4>
          <p className="text-sm font-mono text-white">
            X: {endTransform[0][3].toFixed(2)} m<br />
            Y: {endTransform[1][3].toFixed(2)} m<br />
            Z: {endTransform[2][3].toFixed(2)} m
          </p>
        </div>

        <MatrixDisplay matrix={endTransform} label="T₀₃" decimals={2} />
      </div>
    </div>
  );

  return (
    <ModuleLayout
      moduleId="dh-parameters"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard
          questions={quizzes['dh-parameters']}
          onPass={() => markQuizPassed('dh-parameters')}
        />
      }
    />
  );
};

export default DHParametersModule;
