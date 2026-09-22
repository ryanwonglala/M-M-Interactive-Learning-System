import { Text } from '@react-three/drei';
import * as THREE from 'three';
import type { Vec3 } from '../../types';

interface CoordinateAxesProps {
  scale?: number;
  showLabels?: boolean;
  position?: Vec3;
}

const AXES: { label: string; direction: Vec3; color: string }[] = [
  { label: 'X', direction: [1, 0, 0], color: '#ef4444' },
  { label: 'Y', direction: [0, 1, 0], color: '#22c55e' },
  { label: 'Z', direction: [0, 0, 1], color: '#3b82f6' },
];

const CoordinateAxes = ({ scale = 1, showLabels = true, position = [0, 0, 0] }: CoordinateAxesProps) => (
  <group position={position}>
    {AXES.map(({ label, direction, color }) => {
      const labelPos: Vec3 = [
        direction[0] * scale * 1.15,
        direction[1] * scale * 1.15,
        direction[2] * scale * 1.15,
      ];

      return (
        <group key={label}>
          <arrowHelper
            args={[
              new THREE.Vector3(...direction),
              new THREE.Vector3(0, 0, 0),
              scale,
              color,
              scale * 0.15,
              scale * 0.08,
            ]}
          />
          {showLabels && (
            <Text position={labelPos} fontSize={0.3} color={color} anchorX="center" anchorY="middle">
              {label}
            </Text>
          )}
        </group>
      );
    })}
  </group>
);

export default CoordinateAxes;
