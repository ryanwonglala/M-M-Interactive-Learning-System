import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import * as THREE from 'three';

const CoordinateAxes = ({ scale = 1, showLabels = true, position = [0, 0, 0] }) => {
  const groupRef = useRef();

  const axisLength = scale;
  const arrowSize = scale * 0.15;

  return (
    <group ref={groupRef} position={position}>
      {/* X-axis - Red */}
      <arrowHelper
        args={[
          new THREE.Vector3(1, 0, 0),
          new THREE.Vector3(0, 0, 0),
          axisLength,
          0xff0000,
          arrowSize,
          arrowSize * 0.5
        ]}
      />
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, 0, 0, axisLength, 0, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#ef4444" linewidth={2} />
      </line>
      {showLabels && (
        <Text
          position={[axisLength + 0.3, 0, 0]}
          fontSize={0.3}
          color="#ef4444"
          anchorX="center"
          anchorY="middle"
        >
          X
        </Text>
      )}

      {/* Y-axis - Green */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, 0, 0, 0, axisLength, 0])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#22c55e" linewidth={2} />
      </line>
      {showLabels && (
        <Text
          position={[0, axisLength + 0.3, 0]}
          fontSize={0.3}
          color="#22c55e"
          anchorX="center"
          anchorY="middle"
        >
          Y
        </Text>
      )}

      {/* Z-axis - Blue */}
      <line>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={2}
            array={new Float32Array([0, 0, 0, 0, 0, axisLength])}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#3b82f6" linewidth={2} />
      </line>
      {showLabels && (
        <Text
          position={[0, 0, axisLength + 0.3]}
          fontSize={0.3}
          color="#3b82f6"
          anchorX="center"
          anchorY="middle"
        >
          Z
        </Text>
      )}
    </group>
  );
};

export default CoordinateAxes;
