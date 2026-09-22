import * as math from 'mathjs';
import type { Matrix3x3, Matrix4x4, Quaternion, Vec3 } from '../types';

/**
 * Rotation Matrices - Basic Building Blocks
 */
export const rotationX = (angle: number): Matrix3x3 => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    [1, 0, 0],
    [0, c, -s],
    [0, s, c],
  ];
};

export const rotationY = (angle: number): Matrix3x3 => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    [c, 0, s],
    [0, 1, 0],
    [-s, 0, c],
  ];
};

export const rotationZ = (angle: number): Matrix3x3 => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1],
  ];
};

/**
 * Combined Rotation Matrix from Euler Angles (ZYX convention)
 */
export const eulerToRotationMatrix = (
  alpha: number,
  beta: number,
  gamma: number,
): Matrix3x3 => {
  const Rx = rotationX(gamma);
  const Ry = rotationY(beta);
  const Rz = rotationZ(alpha);
  return math.multiply(math.multiply(Rz, Ry), Rx) as unknown as Matrix3x3;
};

export interface RotationMatrixVerification {
  isOrthogonal: boolean;
  isProperRotation: boolean;
  determinant: number;
  valid: boolean;
}

/**
 * Verify rotation matrix properties
 */
export const verifyRotationMatrix = (R: Matrix3x3): RotationMatrixVerification => {
  const Rt = math.transpose(R);
  const product = math.multiply(Rt, R);
  const identity = math.identity(3).valueOf() as Matrix3x3;
  const det = math.det(R);

  const isOrthogonal = (math.norm(math.subtract(product, identity)) as number) < 1e-10;
  const isProperRotation = Math.abs(det - 1) < 1e-10;

  return {
    isOrthogonal,
    isProperRotation,
    determinant: det,
    valid: isOrthogonal && isProperRotation,
  };
};

/**
 * Axis-Angle to Rotation Matrix (Rodrigues' Formula)
 */
export const axisAngleToRotationMatrix = (axis: Vec3, angle: number): Matrix3x3 => {
  const [wx, wy, wz] = axis;
  const norm = Math.sqrt(wx * wx + wy * wy + wz * wz);

  if (norm < 1e-10) {
    return math.identity(3).valueOf() as Matrix3x3;
  }

  const [x, y, z]: Vec3 = [wx / norm, wy / norm, wz / norm];

  // Skew-symmetric matrix [ω]×
  const K: Matrix3x3 = [
    [0, -z, y],
    [z, 0, -x],
    [-y, x, 0],
  ];

  const I = math.identity(3).valueOf() as Matrix3x3;
  const K2 = math.multiply(K, K);

  // R = I + sin(θ)[ω]× + (1-cos(θ))[ω]×²
  const sinTerm = math.multiply(Math.sin(angle), K);
  const cosTerm = math.multiply(1 - Math.cos(angle), K2);

  return math.add(math.add(I, sinTerm), cosTerm) as unknown as Matrix3x3;
};

export interface AxisAngle {
  axis: Vec3;
  angle: number;
}

/**
 * Rotation Matrix to Axis-Angle
 */
export const rotationMatrixToAxisAngle = (R: Matrix3x3): AxisAngle => {
  const trace = R[0][0] + R[1][1] + R[2][2];
  const clamped = Math.min(1, Math.max(-1, (trace - 1) / 2));
  const angle = Math.acos(clamped);

  if (Math.abs(angle) < 1e-10) {
    return { axis: [0, 0, 1], angle: 0 };
  }

  if (Math.abs(angle - Math.PI) < 1e-10) {
    // Special case: 180-degree rotation
    const i = R[0][0] > R[1][1] ? (R[0][0] > R[2][2] ? 0 : 2) : R[1][1] > R[2][2] ? 1 : 2;
    const axis: Vec3 = [
      Math.sqrt((R[i][i] + 1) / 2),
      Math.sqrt((R[(i + 1) % 3][(i + 1) % 3] + 1) / 2),
      Math.sqrt((R[(i + 2) % 3][(i + 2) % 3] + 1) / 2),
    ];
    return { axis, angle };
  }

  const axis: Vec3 = [
    R[2][1] - R[1][2],
    R[0][2] - R[2][0],
    R[1][0] - R[0][1],
  ];
  const norm = Math.sqrt(axis[0] ** 2 + axis[1] ** 2 + axis[2] ** 2);

  return {
    axis: [axis[0] / norm, axis[1] / norm, axis[2] / norm],
    angle,
  };
};

/**
 * Quaternion Operations
 */
export const axisAngleToQuaternion = (axis: Vec3, angle: number): Quaternion => {
  const [x, y, z] = axis;
  const norm = Math.sqrt(x * x + y * y + z * z);

  if (norm < 1e-10) {
    return { w: 1, x: 0, y: 0, z: 0 };
  }

  const halfAngle = angle / 2;
  const s = Math.sin(halfAngle);

  return {
    w: Math.cos(halfAngle),
    x: (x / norm) * s,
    y: (y / norm) * s,
    z: (z / norm) * s,
  };
};

export const quaternionToRotationMatrix = (q: Quaternion): Matrix3x3 => {
  const { w, x, y, z } = q;

  return [
    [
      1 - 2 * (y * y + z * z),
      2 * (x * y - w * z),
      2 * (x * z + w * y),
    ],
    [
      2 * (x * y + w * z),
      1 - 2 * (x * x + z * z),
      2 * (y * z - w * x),
    ],
    [
      2 * (x * z - w * y),
      2 * (y * z + w * x),
      1 - 2 * (x * x + y * y),
    ],
  ];
};

export const quaternionMultiply = (q1: Quaternion, q2: Quaternion): Quaternion => ({
  w: q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z,
  x: q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
  y: q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
  z: q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w,
});

export const quaternionSlerp = (q1: Quaternion, q2: Quaternion, t: number): Quaternion => {
  let { w: w2, x: x2, y: y2, z: z2 } = q2;
  let dot = q1.w * w2 + q1.x * x2 + q1.y * y2 + q1.z * z2;

  if (dot < 0) {
    w2 = -w2;
    x2 = -x2;
    y2 = -y2;
    z2 = -z2;
    dot = -dot;
  }

  if (dot > 0.9995) {
    // Linear interpolation for very close quaternions
    return {
      w: q1.w + t * (w2 - q1.w),
      x: q1.x + t * (x2 - q1.x),
      y: q1.y + t * (y2 - q1.y),
      z: q1.z + t * (z2 - q1.z),
    };
  }

  const theta = Math.acos(Math.min(1, dot));
  const sinTheta = Math.sin(theta);
  const weight1 = Math.sin((1 - t) * theta) / sinTheta;
  const weight2 = Math.sin(t * theta) / sinTheta;

  return {
    w: q1.w * weight1 + w2 * weight2,
    x: q1.x * weight1 + x2 * weight2,
    y: q1.y * weight1 + y2 * weight2,
    z: q1.z * weight1 + z2 * weight2,
  };
};

/**
 * Homogeneous Transformation Matrix
 */
export const createHomogeneousTransform = (R: Matrix3x3, p: Vec3): Matrix4x4 => [
  [R[0][0], R[0][1], R[0][2], p[0]],
  [R[1][0], R[1][1], R[1][2], p[1]],
  [R[2][0], R[2][1], R[2][2], p[2]],
  [0, 0, 0, 1],
];

export const invertHomogeneousTransform = (T: Matrix4x4): Matrix4x4 => {
  const R: Matrix3x3 = [
    [T[0][0], T[0][1], T[0][2]],
    [T[1][0], T[1][1], T[1][2]],
    [T[2][0], T[2][1], T[2][2]],
  ];
  const p: Vec3 = [T[0][3], T[1][3], T[2][3]];

  const Rt = math.transpose(R) as Matrix3x3;
  const pInv = (math.multiply(Rt, p) as number[]).map((x) => -x) as Vec3;

  return createHomogeneousTransform(Rt, pInv);
};

/**
 * Multiply two 4×4 homogeneous transforms: T_total = T1 · T2
 */
export const multiplyTransforms = (T1: Matrix4x4, T2: Matrix4x4): Matrix4x4 => {
  const result: Matrix4x4 = [
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 0],
    [0, 0, 0, 1],
  ];
  for (let i = 0; i < 3; i++) {
    for (let j = 0; j < 4; j++) {
      let sum = 0;
      for (let k = 0; k < 4; k++) sum += T1[i][k] * T2[k][j];
      result[i][j] = sum;
    }
  }
  return result;
};

/**
 * DH Parameters to Transformation Matrix (standard convention)
 */
export const dhTransform = (theta: number, d: number, a: number, alpha: number): Matrix4x4 => {
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const ca = Math.cos(alpha);
  const sa = Math.sin(alpha);

  return [
    [ct, -st * ca, st * sa, a * ct],
    [st, ct * ca, -ct * sa, a * st],
    [0, sa, ca, d],
    [0, 0, 0, 1],
  ];
};

export interface Pose2D {
  x: number;
  y: number;
  phi: number;
}

/**
 * Forward Kinematics - 2R Planar Robot
 */
export const forwardKinematics2R = (
  theta1: number,
  theta2: number,
  l1: number,
  l2: number,
): Pose2D => {
  const x = l1 * Math.cos(theta1) + l2 * Math.cos(theta1 + theta2);
  const y = l1 * Math.sin(theta1) + l2 * Math.sin(theta1 + theta2);
  const phi = theta1 + theta2;

  return { x, y, phi };
};

export interface JointAngles {
  theta1: number;
  theta2: number;
}

export interface IKSolutions {
  elbowDown: JointAngles;
  elbowUp: JointAngles;
}

/**
 * Inverse Kinematics - 2R Planar Robot
 */
export const inverseKinematics2R = (
  x: number,
  y: number,
  l1: number,
  l2: number,
): IKSolutions | null => {
  const r2 = x * x + y * y;
  const cosTheta2 = (r2 - l1 * l1 - l2 * l2) / (2 * l1 * l2);

  if (Math.abs(cosTheta2) > 1) {
    return null; // No solution - point unreachable
  }

  // Elbow down solution
  const theta2Down = Math.acos(Math.min(1, Math.max(-1, cosTheta2)));
  const k1 = l1 + l2 * Math.cos(theta2Down);
  const k2 = l2 * Math.sin(theta2Down);
  const theta1Down = Math.atan2(y, x) - Math.atan2(k2, k1);

  // Elbow up solution
  const theta2Up = -theta2Down;
  const k1Up = l1 + l2 * Math.cos(theta2Up);
  const k2Up = l2 * Math.sin(theta2Up);
  const theta1Up = Math.atan2(y, x) - Math.atan2(k2Up, k1Up);

  return {
    elbowDown: { theta1: theta1Down, theta2: theta2Down },
    elbowUp: { theta1: theta1Up, theta2: theta2Up },
  };
};

/**
 * Jacobian for 2R Planar Robot
 */
export const jacobian2R = (
  theta1: number,
  theta2: number,
  l1: number,
  l2: number,
): [number[], number[]] => {
  const s1 = Math.sin(theta1);
  const c1 = Math.cos(theta1);
  const s12 = Math.sin(theta1 + theta2);
  const c12 = Math.cos(theta1 + theta2);

  return [
    [-l1 * s1 - l2 * s12, -l2 * s12],
    [l1 * c1 + l2 * c12, l2 * c12],
  ];
};

/**
 * Check for singularity
 */
export const checkSingularity = (J: number[][], threshold = 1e-3): boolean => {
  const det = math.det(J);
  return Math.abs(det) < threshold;
};

/**
 * Utility: Format matrix for display
 */
export const formatMatrix = (matrix: number[][], decimals = 3): string[][] =>
  matrix.map((row) => row.map((val) => val.toFixed(decimals)));

/**
 * Utility: Degrees to Radians
 */
export const deg2rad = (degrees: number): number => (degrees * Math.PI) / 180;

/**
 * Utility: Radians to Degrees
 */
export const rad2deg = (radians: number): number => (radians * 180) / Math.PI;
