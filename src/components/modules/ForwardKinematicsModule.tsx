import { useState, useMemo, useEffect } from 'react';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import SceneCanvas, { SceneOverlay } from '../shared/SceneCanvas';
import QuizCard from '../shared/QuizCard';
import { quizzes } from '../../data/quizzes';
import { forwardKinematics2R, deg2rad, rad2deg } from '../../utils/mathUtils';
import { useLanguage } from '../../contexts/LanguageContext';
import { useProgress } from '../../contexts/ProgressContext';
import { moduleTranslations } from '../../translations/modules';
import type { Vec3 } from '../../types';
import RobotArm2R from '../shared/RobotArm2R';

const ForwardKinematicsModule = () => {
  const { t } = useLanguage();
  const { markQuizPassed } = useProgress();
  const trans = moduleTranslations.forwardKinematics;

  const [theta1, setTheta1] = useState(45);
  const [theta2, setTheta2] = useState(30);
  const [showTrace, setShowTrace] = useState(false);
  const [tracePoints, setTracePoints] = useState<Vec3[]>([]);
  const [isAnimating, setIsAnimating] = useState(false);

  const l1 = 2;
  const l2 = 1.5;

  const fk = useMemo(
    () => forwardKinematics2R(deg2rad(theta1), deg2rad(theta2), l1, l2),
    [theta1, theta2],
  );

  useEffect(() => {
    if (showTrace) {
      setTracePoints((prev) => [...prev, [fk.x, fk.y, 0] as Vec3].slice(-100));
    }
  }, [fk.x, fk.y, showTrace]);

  const clearTrace = () => setTracePoints([]);

  const animateCircle = () => {
    setIsAnimating(true);
    setShowTrace(true);
    clearTrace();

    let angle = 0;
    const interval = setInterval(() => {
      angle += 2;
      setTheta1(45 + 30 * Math.sin(deg2rad(angle)));
      setTheta2(30 + 30 * Math.cos(deg2rad(angle)));

      if (angle >= 360) {
        clearInterval(interval);
        setIsAnimating(false);
      }
    }, 30);
  };

  const resetPose = () => {
    setTheta1(45);
    setTheta2(30);
    clearTrace();
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={t(trans.whatIsFK)} type="info">
        {t(trans.fkDesc)}
      </ConceptCard>

      <ConceptCard title={t(trans.planarRobot)} type="success">
        <ul className="list-disc list-inside space-y-1 text-sm">
          <li>
            <span className="text-red-400">{t(trans.link1)}</span>: {t(trans.length)} L₁ = {l1}m
          </li>
          <li>
            <span className="text-green-400">{t(trans.link2)}</span>: {t(trans.length)} L₂ = {l2}m
          </li>
          <li>{t(trans.twoRevoluteJoints)}</li>
          <li>{t(trans.planarMotion)}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={t(trans.equations)} type="info">
        <div className="text-xs font-mono space-y-1">
          <p>x = L₁cos(θ₁) + L₂cos(θ₁+θ₂)</p>
          <p>y = L₁sin(θ₁) + L₂sin(θ₁+θ₂)</p>
          <p>φ = θ₁ + θ₂</p>
        </div>
      </ConceptCard>

      <ConceptCard title={t(trans.workspace)} type="warning">
        {t(trans.workspaceDesc)}
        <ul className="list-disc list-inside text-sm mt-2">
          <li>
            {t(trans.maxReach)}: L₁ + L₂ = {l1 + l2}m
          </li>
          <li>
            {t(trans.minReach)}: |L₁ - L₂| = {Math.abs(l1 - l2)}m
          </li>
        </ul>
      </ConceptCard>
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full relative">
      <SceneCanvas cameraPosition={[0, 4, 6]} orbitTarget={[1.5, 1, 0]}>
        <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]}>
          <planeGeometry args={[10, 10]} />
          <meshStandardMaterial color="#1a2332" opacity={0.5} transparent />
        </mesh>
        <gridHelper args={[10, 20, '#3b82f6', '#4b5563']} position={[0, -0.2, 0]} />
        <RobotArm2R
          theta1={deg2rad(theta1)}
          theta2={deg2rad(theta2)}
          l1={l1}
          l2={l2}
          showTrace={showTrace}
          tracePoints={tracePoints}
        />
      </SceneCanvas>

      <SceneOverlay>
        <div className="text-white text-sm">
          <div className="flex items-center justify-between gap-2">
            <span>{t(trans.showTrace)}</span>
            <input
              type="checkbox"
              checked={showTrace}
              onChange={(e) => {
                setShowTrace(e.target.checked);
                if (!e.target.checked) clearTrace();
              }}
            />
          </div>
        </div>
      </SceneOverlay>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <div className="space-y-3">
        <Slider
          label={`θ₁ (${t(trans.joint1)})`}
          value={theta1}
          onChange={setTheta1}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />
        <Slider
          label={`θ₂ (${t(trans.joint2)})`}
          value={theta2}
          onChange={setTheta2}
          min={-180}
          max={180}
          unit="°"
          color="green"
        />

        <div className="grid grid-cols-2 gap-2">
          <Button onClick={resetPose} variant="outline" size="sm">
            {t(trans.resetPose)}
          </Button>
          <Button onClick={clearTrace} variant="secondary" size="sm">
            {t(trans.clearTrace)}
          </Button>
        </div>

        <Button onClick={animateCircle} variant="primary" size="sm" fullWidth disabled={isAnimating}>
          {isAnimating ? t(trans.animating) : t(trans.animatePath)}
        </Button>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <h3 className="text-sm font-semibold text-blue-400 mb-3">{t(trans.endEffectorPose)}</h3>

        <div className="bg-gray-800/50 rounded-lg p-4 border border-gray-700 space-y-2">
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{t(trans.positionX)}:</span>
            <span className="font-mono text-white">{fk.x.toFixed(3)} m</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{t(trans.positionY)}:</span>
            <span className="font-mono text-white">{fk.y.toFixed(3)} m</span>
          </div>
          <div className="flex justify-between text-sm">
            <span className="text-gray-400">{t(trans.orientation)}:</span>
            <span className="font-mono text-white">{rad2deg(fk.phi).toFixed(2)}°</span>
          </div>
        </div>

        <FormulaDisplay
          formula={`\\begin{bmatrix} x \\\\ y \\end{bmatrix} = \\begin{bmatrix} ${fk.x.toFixed(2)} \\\\ ${fk.y.toFixed(2)} \\end{bmatrix}`}
          label={t(trans.positionVector)}
        />

        <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
          <p className="text-xs text-gray-400">{t(trans.distanceFromOrigin)}:</p>
          <p className="text-sm font-mono text-white mt-1">
            {Math.sqrt(fk.x * fk.x + fk.y * fk.y).toFixed(3)} m
          </p>
        </div>
      </div>
    </div>
  );

  return (
    <ModuleLayout
      moduleId="forward-kinematics"
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={
        <QuizCard
          questions={quizzes['forward-kinematics']}
          onPass={() => markQuizPassed('forward-kinematics')}
        />
      }
    />
  );
};

export default ForwardKinematicsModule;
