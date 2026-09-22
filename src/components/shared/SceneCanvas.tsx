import type { ReactNode } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import type { Vec3 } from '../../types';

interface SceneCanvasProps {
  cameraPosition?: Vec3;
  cameraFov?: number;
  orbitTarget?: Vec3;
  children: ReactNode;
}

/** Shared 3D scene shell: dark background, lights, orbit controls. */
const SceneCanvas = ({
  cameraPosition = [5, 5, 5],
  cameraFov = 50,
  orbitTarget,
  children,
}: SceneCanvasProps) => (
  <div className="w-full h-full min-h-[320px]">
    <Canvas camera={{ position: cameraPosition, fov: cameraFov }}>
      <color attach="background" args={['#0a0e27']} />
      <ambientLight intensity={0.6} />
      <pointLight position={[10, 10, 10]} intensity={0.8} />
      <pointLight position={[-10, -10, -10]} intensity={0.3} />
      {children}
      <OrbitControls
        enableDamping
        dampingFactor={0.05}
        {...(orbitTarget ? { target: orbitTarget } : {})}
      />
    </Canvas>
  </div>
);

/** Overlay panel anchored to the top-right of a scene container. */
export const SceneOverlay = ({ children }: { children: ReactNode }) => (
  <div className="absolute top-4 right-4 bg-gray-900/80 rounded-lg p-3 backdrop-blur-sm z-10">
    {children}
  </div>
);

export default SceneCanvas;
