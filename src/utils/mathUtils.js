import * as math from 'mathjs';

/**
 * Rotation Matrices - Basic Building Blocks
 */
export const rotationX = (angle) => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    [1, 0, 0],
    [0, c, -s],
    [0, s, c]
  ];
};

export const rotationY = (angle) => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    [c, 0, s],
    [0, 1, 0],
    [-s, 0, c]
  ];
};

export const rotationZ = (angle) => {
  const c = Math.cos(angle);
  const s = Math.sin(angle);
  return [
    [c, -s, 0],
    [s, c, 0],
    [0, 0, 1]
  ];
};

/**
 * Combined Rotation Matrix from Euler Angles (ZYX convention)
 */
export const eulerToRotationMatrix = (alpha, beta, gamma, convention = 'ZYX') => {
  const Rx = rotationX(gamma);
  const Ry = rotationY(beta);
  const Rz = rotationZ(alpha);

  if (convention === 'ZYX') {
    return math.multiply(math.multiply(Rz, Ry), Rx);
  }
  // Can add other conventions here
  return math.multiply(math.multiply(Rz, Ry), Rx);
};

/**
 * Verify rotation matrix properties
 */
export const verifyRotationMatrix = (R) => {
  const Rt = math.transpose(R);
  const product = math.multiply(Rt, R);
  const identity = math.identity(3)._data;
  const det = math.det(R);

  const isOrthogonal = math.norm(math.subtract(product, identity)) < 1e-10;
  const isProperRotation = Math.abs(det - 1) < 1e-10;

  return {
    isOrthogonal,
    isProperRotation,
    determinant: det,
    valid: isOrthogonal && isProperRotation
  };
};

/**
 * Axis-Angle to Rotation Matrix (Rodrigues' Formula)
 */
export const axisAngleToRotationMatrix = (axis, angle) => {
  const [wx, wy, wz] = axis;
  const norm = Math.sqrt(wx * wx + wy * wy + wz * wz);

  if (norm < 1e-10) {
    return math.identity(3)._data;
  }

  const w = [wx / norm, wy / norm, wz / norm];
  const [x, y, z] = w;

  // Skew-symmetric matrix [ω]×
  const K = [
    [0, -z, y],
    [z, 0, -x],
    [-y, x, 0]
  ];

  const I = math.identity(3)._data;
  const K2 = math.multiply(K, K);

  // R = I + sin(θ)[ω]× + (1-cos(θ))[ω]×²
  const sinTerm = math.multiply(Math.sin(angle), K);
  const cosTerm = math.multiply(1 - Math.cos(angle), K2);

  return math.add(math.add(I, sinTerm), cosTerm);
};

/**
 * Rotation Matrix to Axis-Angle
 */
export const rotationMatrixToAxisAngle = (R) => {
  const trace = R[0][0] + R[1][1] + R[2][2];
  const angle = Math.acos((trace - 1) / 2);

  if (Math.abs(angle) < 1e-10) {
    return { axis: [0, 0, 1], angle: 0 };
  }

  if (Math.abs(angle - Math.PI) < 1e-10) {
    // Special case: 180-degree rotation
    const i = R[0][0] > R[1][1] ? (R[0][0] > R[2][2] ? 0 : 2) : (R[1][1] > R[2][2] ? 1 : 2);
    const axis = [
      Math.sqrt((R[i][i] + 1) / 2),
      Math.sqrt((R[(i + 1) % 3][(i + 1) % 3] + 1) / 2),
      Math.sqrt((R[(i + 2) % 3][(i + 2) % 3] + 1) / 2)
    ];
    return { axis, angle };
  }

  const axis = [
    R[2][1] - R[1][2],
    R[0][2] - R[2][0],
    R[1][0] - R[0][1]
  ];
  const norm = Math.sqrt(axis[0] ** 2 + axis[1] ** 2 + axis[2] ** 2);

  return {
    axis: axis.map(a => a / norm),
    angle
  };
};

/**
 * Quaternion Operations
 */
export const axisAngleToQuaternion = (axis, angle) => {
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
    z: (z / norm) * s
  };
};

// Convert axis-angle to quaternion in array format [w, x, y, z]
export const quaternionFromAxisAngle = (axis, angle) => {
  const [x, y, z] = axis;
  const norm = Math.sqrt(x * x + y * y + z * z);

  if (norm < 1e-10) {
    return [1, 0, 0, 0];
  }

  const halfAngle = angle / 2;
  const s = Math.sin(halfAngle);

  return [
    Math.cos(halfAngle),
    (x / norm) * s,
    (y / norm) * s,
    (z / norm) * s
  ];
};

export const quaternionToRotationMatrix = (q) => {
  // Handle both object and array format
  let w, x, y, z;
  if (Array.isArray(q)) {
    [w, x, y, z] = q;
  } else {
    ({ w, x, y, z } = q);
  }

  return [
    [
      1 - 2 * (y * y + z * z),
      2 * (x * y - w * z),
      2 * (x * z + w * y)
    ],
    [
      2 * (x * y + w * z),
      1 - 2 * (x * x + z * z),
      2 * (y * z - w * x)
    ],
    [
      2 * (x * z - w * y),
      2 * (y * z + w * x),
      1 - 2 * (x * x + y * y)
    ]
  ];
};

export const quaternionMultiply = (q1, q2) => {
  return {
    w: q1.w * q2.w - q1.x * q2.x - q1.y * q2.y - q1.z * q2.z,
    x: q1.w * q2.x + q1.x * q2.w + q1.y * q2.z - q1.z * q2.y,
    y: q1.w * q2.y - q1.x * q2.z + q1.y * q2.w + q1.z * q2.x,
    z: q1.w * q2.z + q1.x * q2.y - q1.y * q2.x + q1.z * q2.w
  };
};

export const quaternionSlerp = (q1, q2, t) => {
  // Handle both array and object format
  let w1, x1, y1, z1, w2, x2, y2, z2;

  if (Array.isArray(q1)) {
    [w1, x1, y1, z1] = q1;
    [w2, x2, y2, z2] = q2;
  } else {
    w1 = q1.w; x1 = q1.x; y1 = q1.y; z1 = q1.z;
    w2 = q2.w; x2 = q2.x; y2 = q2.y; z2 = q2.z;
  }

  let dot = w1 * w2 + x1 * x2 + y1 * y2 + z1 * z2;

  if (dot < 0) {
    w2 = -w2; x2 = -x2; y2 = -y2; z2 = -z2;
    dot = -dot;
  }

  if (dot > 0.9995) {
    // Linear interpolation for very close quaternions
    const result = [
      w1 + t * (w2 - w1),
      x1 + t * (x2 - x1),
      y1 + t * (y2 - y1),
      z1 + t * (z2 - z1)
    ];
    return Array.isArray(q1) ? result : { w: result[0], x: result[1], y: result[2], z: result[3] };
  }

  const theta = Math.acos(dot);
  const sinTheta = Math.sin(theta);
  const weight1 = Math.sin((1 - t) * theta) / sinTheta;
  const weight2 = Math.sin(t * theta) / sinTheta;

  const result = [
    w1 * weight1 + w2 * weight2,
    x1 * weight1 + x2 * weight2,
    y1 * weight1 + y2 * weight2,
    z1 * weight1 + z2 * weight2
  ];

  return Array.isArray(q1) ? result : { w: result[0], x: result[1], y: result[2], z: result[3] };
};

/**
 * Homogeneous Transformation Matrix
 */
export const createHomogeneousTransform = (R, p) => {
  return [
    [...R[0], p[0]],
    [...R[1], p[1]],
    [...R[2], p[2]],
    [0, 0, 0, 1]
  ];
};

export const invertHomogeneousTransform = (T) => {
  const R = [
    [T[0][0], T[0][1], T[0][2]],
    [T[1][0], T[1][1], T[1][2]],
    [T[2][0], T[2][1], T[2][2]]
  ];
  const p = [T[0][3], T[1][3], T[2][3]];

  const Rt = math.transpose(R);
  const pInv = math.multiply(Rt, p).map(x => -x);

  return createHomogeneousTransform(Rt, pInv);
};

/**
 * DH Parameters to Transformation Matrix
 */
export const dhToTransform = (a, alpha, d, theta) => {
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const ca = Math.cos(alpha);
  const sa = Math.sin(alpha);

  return [
    [ct, -st * ca, st * sa, a * ct],
    [st, ct * ca, -ct * sa, a * st],
    [0, sa, ca, d],
    [0, 0, 0, 1]
  ];
};

// Alternative DH transform function (standard convention)
export const dhTransform = (theta, d, a, alpha) => {
  const ct = Math.cos(theta);
  const st = Math.sin(theta);
  const ca = Math.cos(alpha);
  const sa = Math.sin(alpha);

  return [
    [ct, -st * ca, st * sa, a * ct],
    [st, ct * ca, -ct * sa, a * st],
    [0, sa, ca, d],
    [0, 0, 0, 1]
  ];
};

/**
 * Forward Kinematics - 2R Planar Robot
 */
export const forwardKinematics2R = (theta1, theta2, l1, l2) => {
  const x = l1 * Math.cos(theta1) + l2 * Math.cos(theta1 + theta2);
  const y = l1 * Math.sin(theta1) + l2 * Math.sin(theta1 + theta2);
  const phi = theta1 + theta2;

  return { x, y, phi };
};

/**
 * Inverse Kinematics - 2R Planar Robot
 */
export const inverseKinematics2R = (x, y, l1, l2) => {
  const r2 = x * x + y * y;
  const cosTheta2 = (r2 - l1 * l1 - l2 * l2) / (2 * l1 * l2);

  if (Math.abs(cosTheta2) > 1) {
    return null; // No solution - point unreachable
  }

  // Elbow down solution
  const theta2_down = Math.acos(cosTheta2);
  const k1 = l1 + l2 * Math.cos(theta2_down);
  const k2 = l2 * Math.sin(theta2_down);
  const theta1_down = Math.atan2(y, x) - Math.atan2(k2, k1);

  // Elbow up solution
  const theta2_up = -Math.acos(cosTheta2);
  const k1_up = l1 + l2 * Math.cos(theta2_up);
  const k2_up = l2 * Math.sin(theta2_up);
  const theta1_up = Math.atan2(y, x) - Math.atan2(k2_up, k1_up);

  return {
    elbowDown: { theta1: theta1_down, theta2: theta2_down },
    elbowUp: { theta1: theta1_up, theta2: theta2_up }
  };
};

/**
 * Jacobian for 2R Planar Robot
 */
export const jacobian2R = (theta1, theta2, l1, l2) => {
  const s1 = Math.sin(theta1);
  const c1 = Math.cos(theta1);
  const s12 = Math.sin(theta1 + theta2);
  const c12 = Math.cos(theta1 + theta2);

  return [
    [-l1 * s1 - l2 * s12, -l2 * s12],
    [l1 * c1 + l2 * c12, l2 * c12]
  ];
};

/**
 * Check for singularity
 */
export const checkSingularity = (J, threshold = 1e-3) => {
  const det = math.det(J);
  return Math.abs(det) < threshold;
};

/**
 * Utility: Format matrix for display
 */
export const formatMatrix = (matrix, decimals = 3) => {
  return matrix.map(row =>
    row.map(val => val.toFixed(decimals))
  );
};

/**
 * Utility: Degrees to Radians
 */
export const deg2rad = (degrees) => degrees * Math.PI / 180;

/**
 * Utility: Radians to Degrees
 */
export const rad2deg = (radians) => radians * 180 / Math.PI;
