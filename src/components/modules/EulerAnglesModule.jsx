import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import { eulerToRotationMatrix, deg2rad } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import * as THREE from 'three';

// 万向节环可视化组件
const GimbalRings = ({ alpha, beta, gamma }) => {
  return (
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
              <meshStandardMaterial
                color="#8b5cf6"
                transparent
                opacity={0.7}
              />
            </mesh>
          </group>
        </group>
      </group>

      {/* 坐标轴 */}
      <CoordinateAxes scale={1.5} showLabels={true} />
    </group>
  );
};

const Scene3D = ({ alpha, beta, gamma }) => {
  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />

      <GimbalRings alpha={alpha} beta={beta} gamma={gamma} />

      <OrbitControls enableDamping dampingFactor={0.05} />
    </>
  );
};

const EulerAnglesModule = () => {
  const { t, language } = useLanguage();
  const [alpha, setAlpha] = useState(0);  // Z轴旋转 (Yaw)
  const [beta, setBeta] = useState(0);    // Y轴旋转 (Pitch)
  const [gamma, setGamma] = useState(0);  // X轴旋转 (Roll)

  // 检测万向节死锁
  const isGimbalLock = Math.abs(beta) > 85 && Math.abs(beta) < 95;
  const isNearGimbalLock = Math.abs(beta) > 70 && Math.abs(beta) < 110;

  const rotationMatrix = useMemo(
    () => eulerToRotationMatrix(deg2rad(alpha), deg2rad(beta), deg2rad(gamma)),
    [alpha, beta, gamma]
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
      <ConceptCard title={language === 'zh' ? '什么是欧拉角？' : 'What are Euler Angles?'} type="info">
        {language === 'zh' ? (
          <>
            欧拉角使用三个连续的旋转来描述物体的方向。Z-Y-X 顺序意味着：
            <ol className="list-decimal list-inside mt-2 space-y-1 text-sm">
              <li>首先绕 Z 轴旋转 α（偏航）</li>
              <li>然后绕 Y 轴旋转 β（俯仰）</li>
              <li>最后绕 X 轴旋转 γ（滚转）</li>
            </ol>
          </>
        ) : (
          <>
            Euler angles describe orientation using three sequential rotations. The Z-Y-X sequence means:
            <ol className="list-decimal list-inside mt-2 space-y-1 text-sm">
              <li>First rotate α about Z-axis (Yaw)</li>
              <li>Then rotate β about Y-axis (Pitch)</li>
              <li>Finally rotate γ about X-axis (Roll)</li>
            </ol>
          </>
        )}
      </ConceptCard>

      <ConceptCard title={language === 'zh' ? '万向节死锁现象' : 'Gimbal Lock Phenomenon'} type="warning">
        {language === 'zh' ? (
          <>
            当 β = ±90° 时发生<strong>万向节死锁</strong>：
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>第一和第三旋转轴重合</li>
              <li>失去一个自由度</li>
              <li>无法表示某些方向</li>
              <li>会导致不连续的运动</li>
            </ul>
          </>
        ) : (
          <>
            <strong>Gimbal Lock</strong> occurs when β = ±90°:
            <ul className="list-disc list-inside mt-2 space-y-1 text-sm">
              <li>First and third rotation axes align</li>
              <li>Loss of one degree of freedom</li>
              <li>Cannot represent certain orientations</li>
              <li>Causes discontinuous motion</li>
            </ul>
          </>
        )}
      </ConceptCard>

      {isGimbalLock && (
        <ConceptCard title={language === 'zh' ? '⚠️ 万向节死锁！' : '⚠️ Gimbal Lock!'} type="error">
          {language === 'zh' ? (
            <>
              <strong>检测到万向节死锁！</strong>
              <p className="text-sm mt-2">
                当前 β = {beta.toFixed(1)}°，第一和第三旋转轴已重合。
                尝试改变 α 和 γ，观察它们产生相同的效果。
              </p>
            </>
          ) : (
            <>
              <strong>Gimbal Lock Detected!</strong>
              <p className="text-sm mt-2">
                Current β = {beta.toFixed(1)}°, first and third axes are aligned.
                Try changing α and γ to see they produce the same effect.
              </p>
            </>
          )}
        </ConceptCard>
      )}

      {isNearGimbalLock && !isGimbalLock && (
        <ConceptCard title={language === 'zh' ? '⚠️ 接近死锁' : '⚠️ Approaching Lock'} type="warning">
          {language === 'zh' ? (
            <p className="text-sm">
              β = {beta.toFixed(1)}°，正在接近万向节死锁区域。
              继续调整观察现象。
            </p>
          ) : (
            <p className="text-sm">
              β = {beta.toFixed(1)}°, approaching gimbal lock region.
              Continue adjusting to observe the phenomenon.
            </p>
          )}
        </ConceptCard>
      )}

      <ConceptCard title={language === 'zh' ? '可视化说明' : 'Visualization Guide'} type="success">
        {language === 'zh' ? (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-blue-400">蓝色环</span>：外环（Z轴）</li>
            <li><span className="text-green-400">绿色环</span>：中环（Y轴）</li>
            <li><span className="text-red-400">红色环</span>：内环（X轴）</li>
            <li><span className="text-purple-400">紫色立方体</span>：物体</li>
          </ul>
        ) : (
          <ul className="list-disc list-inside text-sm space-y-1">
            <li><span className="text-blue-400">Blue ring</span>: Outer (Z-axis)</li>
            <li><span className="text-green-400">Green ring</span>: Middle (Y-axis)</li>
            <li><span className="text-red-400">Red ring</span>: Inner (X-axis)</li>
            <li><span className="text-purple-400">Purple cube</span>: Object</li>
          </ul>
        )}
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full">
      <Canvas camera={{ position: [6, 4, 6], fov: 50 }}>
        <Scene3D
          alpha={deg2rad(alpha)}
          beta={deg2rad(beta)}
          gamma={deg2rad(gamma)}
        />
      </Canvas>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <div className="space-y-3">
        <Slider
          label={`α ${language === 'zh' ? '(偏航)' : '(Yaw)'}`}
          value={alpha}
          onChange={setAlpha}
          min={-180}
          max={180}
          unit="°"
          color="blue"
        />
        <Slider
          label={`β ${language === 'zh' ? '(俯仰)' : '(Pitch)'}`}
          value={beta}
          onChange={setBeta}
          min={-180}
          max={180}
          unit="°"
          color="green"
        />
        <Slider
          label={`γ ${language === 'zh' ? '(滚转)' : '(Roll)'}`}
          value={gamma}
          onChange={setGamma}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />

        <div className="grid grid-cols-2 gap-2 pt-2">
          <Button onClick={resetAngles} variant="outline" size="sm">
            {language === 'zh' ? '重置' : 'Reset'}
          </Button>
          <Button onClick={demonstrateGimbalLock} variant="primary" size="sm">
            {language === 'zh' ? '演示死锁' : 'Demo Lock'}
          </Button>
        </div>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <MatrixDisplay matrix={rotationMatrix} label="R" decimals={3} />

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 mt-4">
          <h3 className="text-sm font-semibold text-blue-400 mb-2">
            {language === 'zh' ? '当前状态' : 'Current State'}
          </h3>
          <div className="space-y-1 text-sm text-gray-300">
            <p>α (Z): {alpha.toFixed(1)}°</p>
            <p>β (Y): {beta.toFixed(1)}°</p>
            <p>γ (X): {gamma.toFixed(1)}°</p>
          </div>
          <div className="mt-3 pt-3 border-t border-gray-700">
            <p className="text-xs text-gray-400">
              {language === 'zh' ? '状态' : 'Status'}:
            </p>
            <p className={`text-sm font-semibold ${
              isGimbalLock ? 'text-red-400' :
              isNearGimbalLock ? 'text-yellow-400' :
              'text-green-400'
            }`}>
              {isGimbalLock ?
                (language === 'zh' ? '万向节死锁' : 'Gimbal Lock') :
                isNearGimbalLock ?
                (language === 'zh' ? '接近死锁' : 'Approaching Lock') :
                (language === 'zh' ? '正常' : 'Normal')
              }
            </p>
          </div>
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
          '什么时候会发生万向节死锁？' :
          'When does gimbal lock occur?'}
      </p>
      <p className="text-xs text-gray-500">
        {language === 'zh' ?
          '答案：当俯仰角 β = ±90° 时，第一个旋转轴（Z轴）和第三个旋转轴（X轴）会重合，导致失去一个自由度。这就是为什么需要使用四元数来避免这个问题。' :
          'Answer: When pitch angle β = ±90°, the first rotation axis (Z) and third rotation axis (X) align, causing loss of one degree of freedom. This is why quaternions are needed to avoid this issue.'}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={language === 'zh' ? '欧拉角与万向节死锁' : 'Euler Angles & Gimbal Lock'}
      description={language === 'zh' ?
        '探索欧拉角旋转序列并体验万向节死锁奇异性现象' :
        'Explore Euler angle sequences and experience the gimbal lock singularity phenomenon'}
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

export default EulerAnglesModule;
