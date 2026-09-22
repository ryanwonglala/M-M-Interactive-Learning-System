import { Line, Text } from '@react-three/drei';
import * as THREE from 'three';
import type { Vec3 } from '../../types';

/**
 * Shared 2R planar robot arm used by FK / IK / Jacobian modules.
 * When `highlight` is set the arm renders in the accent color (used by IK to
 * show the elbow-up solution).
 */
const RobotArm2R = ({
  theta1,
  theta2,
  l1 = 2,
  l2 = 1.5,
  highlight = false,
  showTrace = false,
  tracePoints = [],
}: {
  theta1: number;
  theta2: number;
  l1?: number;
  l2?: number;
  highlight?: boolean;
  showTrace?: boolean;
  tracePoints?: Vec3[];
}) => {
  const j1: Vec3 = [0, 0, 0];
  const j2: Vec3 = [l1 * Math.cos(theta1), l1 * Math.sin(theta1), 0];
  const ee: Vec3 = [
    l1 * Math.cos(theta1) + l2 * Math.cos(theta1 + theta2),
    l1 * Math.sin(theta1) + l2 * Math.sin(theta1 + theta2),
    0,
  ];

  const linkColor = highlight ? '#fbbf24' : undefined;
  const link1Color = linkColor ?? '#ef4444';
  const link2Color = linkColor ?? '#22c55e';
  const eeColor = linkColor ?? '#3b82f6';

  return (
    <group>
      {/* Base */}
      <mesh position={j1}>
        <cylinderGeometry args={[0.15, 0.2, 0.3, 16]} />
        <meshStandardMaterial color="#4b5563" />
      </mesh>

      {/* Link 1 + elbow joint */}
      <Line points={[j1, j2]} color={link1Color} lineWidth={highlight ? 8 : 5} />
      <mesh position={j2}>
        <sphereGeometry args={[0.12, 16, 16]} />
        <meshStandardMaterial color={linkColor ?? '#dc2626'} />
      </mesh>

      {/* Link 2 + end effector */}
      <Line points={[j2, ee]} color={link2Color} lineWidth={highlight ? 8 : 5} />
      <mesh position={ee}>
        <sphereGeometry args={[highlight ? 0.15 : 0.12, 16, 16]} />
        <meshStandardMaterial color={eeColor} />
      </mesh>

      {/* Base coordinate arrows */}
      <arrowHelper args={[new THREE.Vector3(1, 0, 0), new THREE.Vector3(...j1), 0.5, 0xff0000]} />
      <arrowHelper args={[new THREE.Vector3(0, 1, 0), new THREE.Vector3(...j1), 0.5, 0x00ff00]} />

      {/* End-effector path trace */}
      {showTrace && tracePoints.length > 1 && (
        <Line points={tracePoints} color="#3b82f6" lineWidth={2} opacity={0.6} transparent />
      )}

      {/* Link length labels */}
      <Text position={[j2[0] / 2, j2[1] / 2 + 0.3, 0]} fontSize={0.15} color={link1Color}>
        L1
      </Text>
      <Text
        position={[(j2[0] + ee[0]) / 2, (j2[1] + ee[1]) / 2 + 0.3, 0]}
        fontSize={0.15}
        color={link2Color}
      >
        L2
      </Text>
    </group>
  );
};

export default RobotArm2R;
