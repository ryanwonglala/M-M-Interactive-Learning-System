import { useState, useMemo } from 'react';
import { Line, Text } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import SceneCanvas, { SceneOverlay } from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import { quizzes } from '../../data/quizzes';
import {
  createHomogeneousTransform,
  invertHomogeneousTransform,
  eulerToRotationMatrix,
  deg2rad,
} from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import * as THREE from 'three';
import type { Matrix4x4, Vec3 } from '../../types';

const TransformedFrame = ({
  T,
  label,
  color = '#3b82f6',
}: {
  T: Matrix4x4;
  label?: string;
  color?: string;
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
      {/* 从原点到新坐标系的连线 */}
      <Line points={[[0, 0, 0], position]} color={color} lineWidth={2} dashed dashScale={10} />

      {/* 变换后的坐标系 */}
      <group matrix={matrix} matrixAutoUpdate={false}>
        <CoordinateAxes scale={1.5} showLabels={true} />

        {/* 立方体显示方向 */}
        <mesh>
          <boxGeometry args={[0.5, 0.5, 0.5]} />
          <meshStandardMaterial color={color} transparent opacity={0.6} />
        </mesh>

        {label && (
          <Text position={[0, 1, 0]} fontSize={0.3} color="#ffffff" anchorX="center" anchorY="middle">
            {label}
          </Text>
        )}
      </group>
    </group>
  );
};

const HomogeneousTransformModule = () => {
  const { L } = useLanguage();
  const { markQuizPassed } = useProgress();

  const [thetaX, setThetaX] = useState(0);
  const [thetaY, setThetaY] = useState(0);
  const [thetaZ, setThetaZ] = useState(0);
  const [tx, setTx] = useState(2);
  const [ty, setTy] = useState(1);
  const [tz, setTz] = useState(0.5);
  const [showInverse, setShowInverse] = useState(false);

  const T = useMemo<Matrix4x4>(() => {
    const R = eulerToRotationMatrix(deg2rad(thetaZ), deg2rad(thetaY), deg2rad(thetaX));
    return createHomogeneousTransform(R, [tx, ty, tz]);
  }, [thetaX, thetaY, thetaZ, tx, ty, tz]);

  const Tinv = useMemo(() => invertHomogeneousTransform(T), [T]);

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
      <ConceptCard title={L('Homogeneous Transformation', '齐次变换矩阵')} type="info">
        {L(
          'A homogeneous transformation matrix T combines rotation and translation in a single 4×4 matrix:',
          '齐次变换矩阵 T 将旋转和平移组合到一个4×4矩阵中：',
        )}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-sm font-mono">
          T = [R | p]
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;[0 | 1]
        </div>
        {L(
          'where R is a 3×3 rotation matrix and p is a 3×1 translation vector.',
          '其中 R 是 3×3 旋转矩阵，p 是 3×1 平移向量。',
        )}
      </ConceptCard>

      <ConceptCard title={L('Key Advantages', '关键优势')} type="success">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>{L('Unified rotation + translation', '统一表示旋转和平移')}</li>
          <li>{L('Easy to chain: T₃ = T₁ × T₂', '易于链式组合：T₃ = T₁ × T₂')}</li>
          <li>{L('Simplifies multi-frame transforms', '简化多坐标系变换')}</li>
          <li>{L('Standard for robot kinematics', '机器人运动学的标准表示')}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={L('Inverse Transform', '逆变换')} type="info">
        {L('The inverse transform T⁻¹ transforms back to origin:', '逆变换 T⁻¹ 将坐标系变回原点：')}
        <div className="mt-2 p-2 bg-gray-900/50 rounded text-sm font-mono">
          T⁻¹ = [Rᵀ | -Rᵀp]
          <br />
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;[0 | 1]
        </div>
        {L('Check "Show Inverse" to see the purple frame.', '勾选"显示逆变换"查看紫色坐标系。')}
      </ConceptCard>

      <ConceptCard title={L('Visualization Guide', '可视化说明')} type="success">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <span className="text-white">{L('White', '白色')}</span>
            {L(': Original frame {0}', '：原始坐标系 {0}')}
          </li>
          <li>
            <span className="text-blue-400">{L('Blue', '蓝色')}</span>
            {L(': Transformed frame {1}', '：变换后坐标系 {1}')}
          </li>
          <li>
            <span className="text-purple-400">{L('Purple', '紫色')}</span>
            {L(': Inverse frame {1}⁻¹', '：逆变换坐标系 {1}⁻¹')}
          </li>
          <li>{L('Dashed line shows translation vector', '虚线显示平移向量')}</li>
        </ul>
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full relative">
      <SceneCanvas cameraPosition={[6, 4, 6]}>
        <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, 0, 0]} />
        <CoordinateAxes scale={2} showLabels={true} />
        <Text position={[0, 2.5, 0]} fontSize={0.3} color="#ffffff" anchorX="center" anchorY="middle">
          Origin {'{0}'}
        </Text>
        <TransformedFrame T={T} label="{1}" color="#3b82f6" />
        {showInverse && <TransformedFrame T={Tinv} label="{1}⁻¹" color="#8b5cf6" />}
      </SceneCanvas>

      <SceneOverlay>
        <div className="text-white text-sm">
          <div className="flex items-center justify-between gap-2">
            <span>{L('Show Inverse', '显示逆变换')}</span>
            <input
              type="checkbox"
              checked={showInverse}
              onChange={(e) => setShowInverse(e.target.checked)}
            />
          </div>
        </div>
      </SceneOverlay>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold text-blue-400">{L('Rotation (R)', '旋转 (R)')}</h3>
      <div className="space-y-3">
        <Slider
          label={`θx ${L('(Roll)', '(滚转)')}`}
          value={thetaX}
          onChange={setThetaX}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />
        <Slider
          label={`θy ${L('(Pitch)', '(俯仰)')}`}
          value={thetaY}
          onChange={setThetaY}
          min={-180}
          max={180}
          unit="°"
          color="green"
        />
        <Slider
          label={`θz ${L('(Yaw)', '(偏航)')}`}
          value={thetaZ}
          onChange={setThetaZ}
          min={-180}
          max={180}
          unit="°"
          color="blue"
        />
      </div>

      <h3 className="text-sm font-semibold text-green-400 mt-4">
        {L('Translation (p)', '平移 (p)')}
      </h3>
      <div className="space-y-3">
        <Slider label="X" value={tx} onChange={setTx} min={-5} max={5} step={0.1} unit="m" color="red" />
        <Slider label="Y" value={ty} onChange={setTy} min={-5} max={5} step={0.1} unit="m" color="green" />
        <Slider label="Z" value={tz} onChange={setTz} min={-5} max={5} step={0.1} unit="m" color="blue" />

        <Button onClick={resetTransform} variant="outline" size="sm" fullWidth>
          {L('Reset', '重置')}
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
          <p className="text-xs text-gray-400 mb-2">{L('Translation Vector', '平移向量')}:</p>
          <p className="text-sm font-mono text-white">
            p = [{tx.toFixed(2)}, {ty.toFixed(2)}, {tz.toFixed(2)}]ᵀ
          </p>
          <p className="text-xs text-gray-400 mt-2">
            {L('Distance', '距离')}: {Math.sqrt(tx * tx + ty * ty + tz * tz).toFixed(2)}m
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <ModuleLayout
      moduleId="homogeneous-transform"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard
          questions={quizzes['homogeneous-transform']}
          onPass={() => markQuizPassed('homogeneous-transform')}
        />
      }
    />
  );
};

export default HomogeneousTransformModule;
