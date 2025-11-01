import React, { useState, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid } from '@react-three/drei';
import ModuleLayout from '../layout/ModuleLayout';
import Slider from '../shared/Slider';
import { MatrixDisplay, FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';
import {
  eulerToRotationMatrix,
  verifyRotationMatrix,
  deg2rad,
  rad2deg,
  rotationMatrixToAxisAngle,
  axisAngleToQuaternion
} from '../../utils/mathUtils';
import * as THREE from 'three';
import { useLanguage } from '../../contexts/LanguageContext';
import { moduleTranslations } from '../../translations/modules';

const RotatedCoordinateFrame = ({ rotation }) => {
  const matrix = new THREE.Matrix4();
  matrix.set(
    rotation[0][0], rotation[0][1], rotation[0][2], 0,
    rotation[1][0], rotation[1][1], rotation[1][2], 0,
    rotation[2][0], rotation[2][1], rotation[2][2], 0,
    0, 0, 0, 1
  );

  return (
    <group matrix={matrix} matrixAutoUpdate={false}>
      <CoordinateAxes scale={2} showLabels={true} />
    </group>
  );
};

const Scene3D = ({ thetaX, thetaY, thetaZ }) => {
  const rotationMatrix = useMemo(
    () => eulerToRotationMatrix(thetaZ, thetaY, thetaX),
    [thetaX, thetaY, thetaZ]
  );

  return (
    <>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />

      {/* Ground Grid */}
      <Grid
        args={[10, 10]}
        cellSize={0.5}
        cellThickness={0.5}
        cellColor="#6b7280"
        sectionSize={2}
        sectionThickness={1}
        sectionColor="#3b82f6"
        fadeDistance={25}
        fadeStrength={1}
        followCamera={false}
        infiniteGrid={false}
        position={[0, -3, 0]}
      />

      {/* Original Frame (Static) */}
      <CoordinateAxes scale={2} showLabels={true} position={[0, 0, 0]} />

      {/* Rotated Frame */}
      <RotatedCoordinateFrame rotation={rotationMatrix} />

      {/* Cube to show rotation */}
      <group
        matrix={
          new THREE.Matrix4().set(
            rotationMatrix[0][0], rotationMatrix[0][1], rotationMatrix[0][2], 0,
            rotationMatrix[1][0], rotationMatrix[1][1], rotationMatrix[1][2], 0,
            rotationMatrix[2][0], rotationMatrix[2][1], rotationMatrix[2][2], 0,
            0, 0, 0, 1
          )
        }
        matrixAutoUpdate={false}
      >
        <mesh>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial
            color="#3b82f6"
            transparent
            opacity={0.6}
            wireframe={false}
          />
        </mesh>
        <lineSegments>
          <edgesGeometry args={[new THREE.BoxGeometry(1, 1, 1)]} />
          <lineBasicMaterial color="#60a5fa" />
        </lineSegments>
      </group>

      <OrbitControls enableDamping dampingFactor={0.05} />
    </>
  );
};

const RotationMatrixModule = () => {
  const { t } = useLanguage();
  const trans = moduleTranslations.rotationMatrix;

  const [thetaX, setThetaX] = useState(0);
  const [thetaY, setThetaY] = useState(0);
  const [thetaZ, setThetaZ] = useState(0);
  const [displayMode, setDisplayMode] = useState('euler');

  const rotationMatrix = useMemo(
    () => eulerToRotationMatrix(deg2rad(thetaZ), deg2rad(thetaY), deg2rad(thetaX)),
    [thetaX, thetaY, thetaZ]
  );

  const verification = useMemo(
    () => verifyRotationMatrix(rotationMatrix),
    [rotationMatrix]
  );

  const axisAngle = useMemo(
    () => rotationMatrixToAxisAngle(rotationMatrix),
    [rotationMatrix]
  );

  const quaternion = useMemo(
    () => axisAngleToQuaternion(axisAngle.axis, axisAngle.angle),
    [axisAngle]
  );

  const resetAngles = () => {
    setThetaX(0);
    setThetaY(0);
    setThetaZ(0);
  };

  const leftPanel = (
    <div className="space-y-4">
      <ConceptCard title={t(trans.whatIsRotationMatrix)} type="info">
        {t(trans.whatIsRotationMatrixDesc)}
      </ConceptCard>

      <ConceptCard title={t(trans.keyProperties)} type="success">
        <ul className="list-disc list-inside space-y-1">
          <li>{t(trans.orthonormal)}</li>
          <li>{t(trans.determinant)}</li>
          <li>{t(trans.preserves)}</li>
        </ul>
      </ConceptCard>

      <ConceptCard title={t(trans.eulerAnglesZYX)} type="info">
        {t(trans.eulerDesc)}
        <ol className="list-decimal list-inside mt-2 space-y-1">
          <li>{t(trans.rotateZ)}</li>
          <li>{t(trans.rotateY)}</li>
          <li>{t(trans.rotateX)}</li>
        </ol>
      </ConceptCard>

      {!verification.valid && (
        <ConceptCard title={t(trans.matrixValidation)} type="error">
          {t(trans.matrixValidationDesc)}
        </ConceptCard>
      )}
    </div>
  );

  const centerCanvas = (
    <div className="w-full h-full">
      <Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
        <Scene3D thetaX={deg2rad(thetaX)} thetaY={deg2rad(thetaY)} thetaZ={deg2rad(thetaZ)} />
      </Canvas>
    </div>
  );

  const rightPanel = (
    <div className="space-y-4">
      <div className="space-y-3">
        <Slider
          label={`θx (${t(trans.roll)})`}
          value={thetaX}
          onChange={setThetaX}
          min={-180}
          max={180}
          unit="°"
          color="red"
        />
        <Slider
          label={`θy (${t(trans.pitch)})`}
          value={thetaY}
          onChange={setThetaY}
          min={-180}
          max={180}
          unit="°"
          color="green"
        />
        <Slider
          label={`θz (${t(trans.yaw)})`}
          value={thetaZ}
          onChange={setThetaZ}
          min={-180}
          max={180}
          unit="°"
          color="blue"
        />
        <Button onClick={resetAngles} variant="outline" fullWidth size="sm">
          {t(trans.resetAngles)}
        </Button>
      </div>

      <div className="border-t border-gray-700 pt-4">
        <div className="flex gap-2 mb-4">
          <Button
            onClick={() => setDisplayMode('euler')}
            variant={displayMode === 'euler' ? 'primary' : 'outline'}
            size="sm"
            fullWidth
          >
            {t(trans.euler)}
          </Button>
          <Button
            onClick={() => setDisplayMode('axis-angle')}
            variant={displayMode === 'axis-angle' ? 'primary' : 'outline'}
            size="sm"
            fullWidth
          >
            {t(trans.axisAngle)}
          </Button>
          <Button
            onClick={() => setDisplayMode('quaternion')}
            variant={displayMode === 'quaternion' ? 'primary' : 'outline'}
            size="sm"
            fullWidth
          >
            {t(trans.quaternion)}
          </Button>
        </div>

        {displayMode === 'euler' && (
          <>
            <MatrixDisplay matrix={rotationMatrix} label="R" decimals={3} />
            <FormulaDisplay
              formula="R = R_z(\theta_z) \cdot R_y(\theta_y) \cdot R_x(\theta_x)"
              label={t(trans.composition)}
            />
          </>
        )}

        {displayMode === 'axis-angle' && (
          <>
            <div className="bg-gray-800/50 rounded-lg p-4 mb-4 border border-gray-700">
              <h3 className="text-sm font-semibold text-blue-400 mb-3 font-mono">
                {t(trans.axisAngle)}
              </h3>
              <div className="text-white space-y-2">
                <p className="text-sm">
                  {t(trans.axis)}: [{axisAngle.axis.map(v => v.toFixed(3)).join(', ')}]
                </p>
                <p className="text-sm">
                  {t(trans.angle)}: {rad2deg(axisAngle.angle).toFixed(2)}°
                </p>
              </div>
            </div>
            <FormulaDisplay
              formula="R = I + \sin\theta [\omega]_\times + (1-\cos\theta) [\omega]_\times^2"
              label={t(trans.rodriguesFormula)}
            />
          </>
        )}

        {displayMode === 'quaternion' && (
          <>
            <div className="bg-gray-800/50 rounded-lg p-4 mb-4 border border-gray-700">
              <h3 className="text-sm font-semibold text-blue-400 mb-3 font-mono">
                {t(trans.quaternion)}
              </h3>
              <div className="text-white space-y-2">
                <p className="text-sm font-mono">
                  w: {quaternion.w.toFixed(3)}
                </p>
                <p className="text-sm font-mono">
                  x: {quaternion.x.toFixed(3)}
                </p>
                <p className="text-sm font-mono">
                  y: {quaternion.y.toFixed(3)}
                </p>
                <p className="text-sm font-mono">
                  z: {quaternion.z.toFixed(3)}
                </p>
              </div>
            </div>
            <FormulaDisplay
              formula="q = (\cos\frac{\theta}{2}, \sin\frac{\theta}{2}\hat{\omega})"
              label={t(trans.quaternionForm)}
            />
          </>
        )}
      </div>

      <div className="bg-gray-800/50 rounded-lg p-3 border border-gray-700">
        <p className="text-xs text-gray-400">
          <strong className={verification.valid ? 'text-green-400' : 'text-red-400'}>
            {verification.valid ? '✓ Valid' : '✗ Invalid'}
          </strong>
        </p>
        <p className="text-xs text-gray-500 mt-1">
          det(R) = {verification.determinant.toFixed(6)}
        </p>
      </div>
    </div>
  );

  const bottomBar = (
    <div>
      <h3 className="text-sm font-semibold text-gray-400 mb-3">
        Quick Concept Check
      </h3>
      <p className="text-sm text-gray-300 mb-2">
        {t(trans.checkQuestion)}
      </p>
      <p className="text-xs text-gray-500">
        {t(trans.checkAnswer)}
      </p>
    </div>
  );

  return (
    <ModuleLayout
      title={t(trans.title)}
      description={t(trans.description)}
      leftPanel={leftPanel}
      centerCanvas={centerCanvas}
      rightPanel={rightPanel}
      bottomBar={bottomBar}
      linkedModules={[
        { id: 'euler-angles', title: 'Euler Angles' },
        { id: 'axis-angle', title: 'Axis-Angle' },
        { id: 'quaternion', title: 'Quaternion' }
      ]}
    />
  );
};

export default RotationMatrixModule;
