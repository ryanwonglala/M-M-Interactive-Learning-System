import { useState, useMemo } from 'react';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import SceneCanvas from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import { quizzes } from '../../data/quizzes';
import { eulerToRotationMatrix, deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import type { Matrix3x3 } from '../../types';

// 万向节环可视化组件
const GimbalRings = ({ alpha, beta, gamma }: { alpha: number; beta: number; gamma: number }) => (
  <group>
    {/* 外环 (Z轴 - 蓝色) */}
    <group rotation={[0, 0, alpha]}>
      <mesh>
        <torusGeometry args={[2, 0.05, 16, 32]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>

      {/* 中环 (Y轴 - 绿色) */}
      <group rotation={[0, beta, 0]}>
        <mesh>
          <torusGeometry args={[1.5, 0.05, 16, 32]} />
          <meshStandardMaterial color="#22c55e" />
        </mesh>

        {/* 内环 (X轴 - 红色) */}
        <group rotation={[gamma, 0, 0]}>
          <mesh>
            <torusGeometry args={[1, 0.05, 16, 32]} />
            <meshStandardMaterial color="#ef4444" />
          </mesh>

          {/* 中心立方体 */}
          <mesh>
            <boxGeometry args={[0.8, 0.8, 0.8]} />
            <meshStandardMaterial color="#8b5cf6" transparent opacity={0.7} />
          </mesh>
        </group>
      </group>
    </group>

    <CoordinateAxes scale={1.5} showLabels={true} />
  </group>
);

const EulerAnglesModule = () => {
  const { L } = useLanguage();
  const { markQuizPassed } = useProgress();
  const [alpha, setAlpha] = useState(0); // Z轴旋转 (Yaw)
  const [beta, setBeta] = useState(0); // Y轴旋转 (Pitch)
  const [gamma, setGamma] = useState(0); // X轴旋转 (Roll)

  // 检测万向节死锁
  const isGimbalLock = Math.abs(beta) > 85 && Math.abs(beta) < 95;
  const isNearGimbalLock = Math.abs(beta) > 70 && Math.abs(beta) < 110;

  const rotationMatrix: Matrix3x3 = useMemo(
    () => eulerToRotationMatrix(deg2rad(alpha), deg2rad(beta), deg2rad(gamma)),
    [alpha, beta, gamma],
  );

  const resetAngles = () => {
    setAlpha(0);
    setBeta(0);
    setGamma(0);
  };

  const demonstrateGimbalLock = () => {
    setAlpha(0);
    setBeta(90);
    setGamma(0);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={L('What are Euler Angles?', '什么是欧拉角？')} type="info">
        {L(
          'Euler angles describe orientation using three sequential rotations. The Z-Y-X sequence means:',
          '欧拉角使用三个连续的旋转来描述物体的方向。Z-Y-X 顺序意味着：',
        )}
        <ol className="list-decimal list-inside mt-2 space-y-1 text-sm">
          <li>{L('First rotate α about Z-axis (Yaw)', '首先绕 Z 轴旋转 α（偏航）')}</li>
          <li>{L('Then rotate β about Y-axis (Pitch)', '然后绕 Y 轴旋转 β（俯仰）')}</li>
          <li>{L('Finally rotate γ about X-axis (Roll)', '最后绕 X 轴旋转 γ（滚转）')}</li>
        </ol>
      </ConceptCard>

      <ConceptCard title={L('Gimbal Lock Phenomenon', '万向节死锁现象')} type="warning">
        <strong>{L('Gimbal Lock', '万向节死锁')}</strong>
        {L(' occurs when β = ±90°:', ' 当 β = ±90° 时发生：')}
        <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
          <li>{L('First and third rotation axes align', '第一和第三旋转轴重合')}</li>
          <li>{L('Loss of one degree of freedom', '失去一个自由度')}</li>
          <li>{L('Cannot represent certain orientations', '无法表示某些方向')}</li>
          <li>{L('Causes discontinuous motion', '会导致不连续的运动')}</li>
        </ul>
      </ConceptCard>

      {isGimbalLock && (
        <ConceptCard title={L('⚠️ Gimbal Lock!', '⚠️ 万向节死锁！')} type="error">
          <strong>{L('Gimbal Lock Detected!', '检测到万向节死锁！')}</strong>
          <p className="text-sm mt-2">
            {L(
              `Current β = ${beta.toFixed(1)}°, first and third axes are aligned. Try changing α and γ to see they produce the same effect.`,
              `当前 β = ${beta.toFixed(1)}°，第一和第三旋转轴已重合。尝试改变 α 和 γ，观察它们产生相同的效果。`,
            )}
          </p>
        </ConceptCard>
      )}

      {isNearGimbalLock && !isGimbalLock && (
        <ConceptCard title={L('⚠️ Approaching Lock', '⚠️ 接近死锁')} type="warning">
          <p className="text-sm">
            {L(
              `β = ${beta.toFixed(1)}°, approaching gimbal lock region. Continue adjusting to observe the phenomenon.`,
              `β = ${beta.toFixed(1)}°，正在接近万向节死锁区域。继续调整观察现象。`,
            )}
          </p>
        </ConceptCard>
      )}

      <ConceptCard title={L('Visualization Guide', '可视化说明')} type="success">
        <ul className="list-disc list-inside text-sm space-y-1">
          <li>
            <span className="text-blue-400">{L('Blue ring', '蓝色环')}</span>
            {L(': Outer (Z-axis)', '：外环（Z轴）')}
          </li>
          <li>
            <span className="text-green-400">{L('Green ring', '绿色环')}</span>
            {L(': Middle (Y-axis)', '：中环（Y轴）')}
          </li>
          <li>
            <span className="text-red-400">{L('Red ring', '红色环')}</span>
            {L(': Inner (X-axis)', '：内环（X轴）')}
          </li>
          <li>
            <span className="text-purple-400">{L('Purple cube', '紫色立方体')}</span>
            {L(': Object', '：物体')}
          </li>
        </ul>
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <SceneCanvas cameraPosition={[6, 4, 6]}>
      <GimbalRings alpha={deg2rad(alpha)} beta={deg2rad(beta)} gamma={deg2rad(gamma)} />
    </SceneCanvas>
  );

  const rightPanel = (
    <div className="space-y-4">
      <div className="space-y-3">
        <Slider
          label={`α ${L('(Yaw)', '(偏航)')}`}
          value={alpha}
          onChange={setAlpha}
          min={-180}
          max={180}
          unit="°"
          color="blue"
        />
        <Slider
          label={`β ${L('(Pitch)', '(俯仰)')}`}
          value={beta}
          onChange={setBeta}
          min={-180}
          max={180}
          unit="°"
          color="green"
        />
        <Slider
          label={`γ ${L('(Roll)', '(滚转)')}`}
          value={gamma}
          onChange={setGamma}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />

        <div className="grid grid-cols-2 gap-2 pt-2">
          <Button onClick={resetAngles} variant="outline" size="sm">
            {L('Reset', '重置')}
          </Button>
          <Button onClick={demonstrateGimbalLock} variant="primary" size="sm">
            {L('Demo Lock', '演示死锁')}
          </Button>
        </div>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <MatrixDisplay matrix={rotationMatrix} label="R" decimals={3} />

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 mt-4">
          <h3 className="text-sm font-semibold text-blue-400 mb-2">
            {L('Current State', '当前状态')}
          </h3>
          <div className="space-y-1 text-sm text-gray-300">
            <p>α (Z): {alpha.toFixed(1)}°</p>
            <p>β (Y): {beta.toFixed(1)}°</p>
            <p>γ (X): {gamma.toFixed(1)}°</p>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-700">
            <p className="text-xs text-gray-400">{L('Status', '状态')}:</p>
            <p
              className={`text-sm font-semibold ${
                isGimbalLock
                  ? 'text-red-400'
                  : isNearGimbalLock
                    ? 'text-yellow-400'
                    : 'text-green-400'
              }`}
            >
              {isGimbalLock
                ? L('Gimbal Lock', '万向节死锁')
                : isNearGimbalLock
                  ? L('Approaching Lock', '接近死锁')
                  : L('Normal', '正常')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <ModuleLayout
      moduleId="euler-angles"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard
          questions={quizzes['euler-angles']}
          onPass={() => markQuizPassed('euler-angles')}
        />
      }
    />
  );
};

export default EulerAnglesModule;
