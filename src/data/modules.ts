import type { ComponentType, LazyExoticComponent } from 'react';
import { lazy } from 'react';
import type { LocalizedString } from '../types';

export type ModuleCategory = 'kinematics' | 'dynamics';
export type ModuleDifficulty = 'beginner' | 'intermediate' | 'advanced';

export interface ModuleMeta {
  id: string;
  /** Position in the suggested learning path (1-based) */
  order: number;
  category: ModuleCategory;
  /** 1-5, mapped to a difficulty label via difficultyForLevel */
  level: number;
  title: LocalizedString;
  shortTitle: LocalizedString;
  description: LocalizedString;
  concepts: LocalizedString[];
  mathFormulas: string[];
  linkedModules: string[];
  tags: LocalizedString[];
  durationMinutes: string;
  loader: () => Promise<{ default: ComponentType }>;
}

export interface ModuleEntry extends ModuleMeta {
  Component: LazyExoticComponent<ComponentType>;
}

const L = (en: string, zh: string): LocalizedString => ({ en, zh });

const MODULES: ModuleMeta[] = [
  {
    id: 'rotation-matrix',
    order: 1,
    category: 'kinematics',
    level: 1,
    title: L('Rotation Matrix Visualizer', '旋转矩阵可视化器'),
    shortTitle: L('Rotation Matrix', '旋转矩阵'),
    description: L(
      'Visualize 3D rotation matrices and understand how Euler angles transform coordinate frames',
      '可视化3D旋转矩阵，理解欧拉角如何变换坐标系',
    ),
    concepts: [
      L('Rotation matrices preserve orthonormality (R^T R = I)', '旋转矩阵保持正交归一性 (R^T R = I)'),
      L('Determinant of rotation matrix equals 1', '旋转矩阵的行列式等于1'),
      L('Multiple representations: Euler, Fixed, Axis-Angle, Quaternion', '多种表示法：欧拉角、固定角、轴角、四元数'),
    ],
    mathFormulas: [
      'R = R_z(\\theta_z) \\cdot R_y(\\theta_y) \\cdot R_x(\\theta_x)',
      'R^T R = I',
      '\\det(R) = 1',
    ],
    linkedModules: ['euler-angles', 'axis-angle', 'quaternion'],
    tags: [L('Rotation', '旋转'), L('Matrix', '矩阵'), L('3D', '3D')],
    durationMinutes: '15-20',
    loader: () => import('../components/modules/RotationMatrixModule'),
  },
  {
    id: 'euler-angles',
    order: 2,
    category: 'kinematics',
    level: 1,
    title: L('Euler Angles & Gimbal Lock', '欧拉角与万向节死锁'),
    shortTitle: L('Euler Angles', '欧拉角'),
    description: L(
      'Explore Euler angle sequences and experience the gimbal lock singularity phenomenon',
      '探索欧拉角序列并体验万向节死锁奇异性现象',
    ),
    concepts: [
      L('Intrinsic vs Extrinsic rotations', '内旋与外旋'),
      L('Gimbal lock occurs at ±90° pitch', '俯仰±90°时发生万向节死锁'),
      L('Loss of one degree of freedom at singularity', '奇异性时丢失一个自由度'),
    ],
    mathFormulas: ['R_{ZYX} = R_z(\\alpha) R_y(\\beta) R_x(\\gamma)', '\\text{Gimbal Lock: } \\beta = \\pm 90°'],
    linkedModules: ['rotation-matrix', 'quaternion'],
    tags: [L('Euler', '欧拉角'), L('Gimbal Lock', '死锁'), L('Singularity', '奇异性')],
    durationMinutes: '15-20',
    loader: () => import('../components/modules/EulerAnglesModule'),
  },
  {
    id: 'axis-angle',
    order: 3,
    category: 'kinematics',
    level: 2,
    title: L('Axis-Angle Representation', '轴角表示'),
    shortTitle: L('Axis-Angle', '轴角'),
    description: L(
      "Understand rotation as angle around an arbitrary axis using Rodrigues' formula",
      '使用罗德里格斯公式理解绕任意轴的旋转',
    ),
    concepts: [
      L('Any rotation can be represented by axis + angle', '任意旋转可用轴+角表示'),
      L("Rodrigues' rotation formula", '罗德里格斯旋转公式'),
      L('Skew-symmetric matrix [ω]×', '反对称矩阵 [ω]×'),
    ],
    mathFormulas: [
      'R = I + \\sin\\theta [\\omega]_\\times + (1-\\cos\\theta) [\\omega]_\\times^2',
      '[\\omega]_\\times = \\begin{bmatrix} 0 & -\\omega_z & \\omega_y \\\\ \\omega_z & 0 & -\\omega_x \\\\ -\\omega_y & \\omega_x & 0 \\end{bmatrix}',
    ],
    linkedModules: ['rotation-matrix', 'quaternion'],
    tags: [L('Axis-Angle', '轴角'), L('Rodrigues', '罗德里格斯')],
    durationMinutes: '10-15',
    loader: () => import('../components/modules/AxisAngleModule'),
  },
  {
    id: 'quaternion',
    order: 4,
    category: 'kinematics',
    level: 2,
    title: L('Quaternion Playground', '四元数游乐场'),
    shortTitle: L('Quaternion', '四元数'),
    description: L(
      'Master quaternions for singularity-free rotation interpolation',
      '掌握四元数实现无奇异性旋转插值',
    ),
    concepts: [
      L('Quaternions avoid gimbal lock', '四元数避免万向节死锁'),
      L('Smooth interpolation with SLERP', 'SLERP平滑插值'),
      L('Efficient for rotation composition', '旋转组合计算高效'),
    ],
    mathFormulas: [
      'q = (\\cos\\frac{\\theta}{2}, \\sin\\frac{\\theta}{2}\\hat{\\omega})',
      'q(t) = \\frac{\\sin((1-t)\\Omega)}{\\sin\\Omega}q_1 + \\frac{\\sin(t\\Omega)}{\\sin\\Omega}q_2',
    ],
    linkedModules: ['euler-angles', 'axis-angle', 'rotation-matrix'],
    tags: [L('Quaternion', '四元数'), L('SLERP', 'SLERP'), L('Interpolation', '插值')],
    durationMinutes: '20-25',
    loader: () => import('../components/modules/QuaternionModule'),
  },
  {
    id: 'homogeneous-transform',
    order: 5,
    category: 'kinematics',
    level: 2,
    title: L('Homogeneous Transformation Matrix', '齐次变换矩阵'),
    shortTitle: L('Homogeneous Transform', '齐次变换'),
    description: L(
      'Combine rotation and translation in a single 4×4 matrix representation',
      '在单个4×4矩阵中组合旋转和平移',
    ),
    concepts: [
      L('Unified representation of rotation + translation', '旋转+平移的统一表示'),
      L('Chain transformations with matrix multiplication', '矩阵乘法链接变换'),
      L('Inverse transformation: T^-1', '逆变换：T^-1'),
    ],
    mathFormulas: [
      'T = \\begin{bmatrix} R & p \\\\ 0 & 1 \\end{bmatrix}',
      'T^{-1} = \\begin{bmatrix} R^T & -R^T p \\\\ 0 & 1 \\end{bmatrix}',
    ],
    linkedModules: ['rotation-matrix', 'dh-parameters'],
    tags: [L('Transform', '变换'), L('4×4 Matrix', '4×4矩阵')],
    durationMinutes: '15-20',
    loader: () => import('../components/modules/HomogeneousTransformModule'),
  },
  {
    id: 'dh-parameters',
    order: 6,
    category: 'kinematics',
    level: 3,
    title: L('DH Parameter Builder', 'DH参数构建器'),
    shortTitle: L('DH Parameters', 'DH参数'),
    description: L(
      'Build robot kinematic chains using Denavit-Hartenberg convention',
      '使用DH约定构建机器人运动学链',
    ),
    concepts: [
      L('Standard DH convention (a, α, d, θ)', '标准DH约定 (a, α, d, θ)'),
      L('Systematic frame assignment', '系统化坐标系设定'),
      L('Chain transformation: T = T1 × T2 × ... × Tn', '链式变换：T = T1 × T2 × ... × Tn'),
    ],
    mathFormulas: ['{}^{i-1}T_i = \\text{Rot}_z(\\theta) \\text{Trans}_z(d) \\text{Trans}_x(a) \\text{Rot}_x(\\alpha)'],
    linkedModules: ['homogeneous-transform', 'forward-kinematics'],
    tags: [L('DH Convention', 'DH约定'), L('Robot Arm', '机械臂')],
    durationMinutes: '20-25',
    loader: () => import('../components/modules/DHParametersModule'),
  },
  {
    id: 'forward-kinematics',
    order: 7,
    category: 'kinematics',
    level: 3,
    title: L('Forward Kinematics Simulator', '正向运动学模拟器'),
    shortTitle: L('Forward Kinematics', '正向运动学'),
    description: L('Calculate end-effector pose from joint angles', '根据关节角度计算末端执行器位姿'),
    concepts: [
      L('Map joint space → task space', '关节空间 → 任务空间映射'),
      L('End-effector position and orientation', '末端执行器位置与方向'),
      L('Path tracing', '轨迹追踪'),
    ],
    mathFormulas: ['x = l_1\\cos\\theta_1 + l_2\\cos(\\theta_1+\\theta_2)', 'y = l_1\\sin\\theta_1 + l_2\\sin(\\theta_1+\\theta_2)'],
    linkedModules: ['dh-parameters', 'inverse-kinematics'],
    tags: [L('2R Robot', '2R机械臂'), L('Workspace', '工作空间')],
    durationMinutes: '15-20',
    loader: () => import('../components/modules/ForwardKinematicsModule'),
  },
  {
    id: 'inverse-kinematics',
    order: 8,
    category: 'kinematics',
    level: 4,
    title: L('Inverse Kinematics Lab', '逆向运动学实验室'),
    shortTitle: L('Inverse Kinematics', '逆向运动学'),
    description: L('Solve for joint angles given desired end-effector pose', '根据期望末端执行器位姿求解关节角度'),
    concepts: [
      L('Map task space → joint space', '任务空间 → 关节空间映射'),
      L('Multiple solutions (elbow up/down)', '多解（肘上/肘下）'),
      L('Geometric vs numerical methods', '几何法 vs 数值法'),
    ],
    mathFormulas: ['\\cos\\theta_2 = \\frac{x^2+y^2-l_1^2-l_2^2}{2l_1 l_2}', '\\theta_1 = \\text{atan2}(y,x) - \\text{atan2}(k_2,k_1)'],
    linkedModules: ['forward-kinematics', 'jacobian'],
    tags: [L('IK', '逆解'), L('Dual Solutions', '双解')],
    durationMinutes: '20-25',
    loader: () => import('../components/modules/InverseKinematicsModule'),
  },
  {
    id: 'jacobian',
    order: 9,
    category: 'kinematics',
    level: 4,
    title: L('Jacobian Visualizer', '雅可比矩阵可视化'),
    shortTitle: L('Jacobian', '雅可比矩阵'),
    description: L(
      'Understand velocity mapping and singularities through the Jacobian matrix',
      '通过雅可比矩阵理解速度映射和奇异性',
    ),
    concepts: [
      L('Maps joint velocities → end-effector velocities', '关节速度 → 末端速度映射'),
      L('Singularities when det(J) = 0', 'det(J) = 0 时出现奇异'),
      L('Linear approximation: Δx ≈ J Δθ', '线性近似：Δx ≈ J Δθ'),
    ],
    mathFormulas: ['\\dot{x} = J(\\theta)\\dot{\\theta}', 'J = \\begin{bmatrix} \\frac{\\partial x}{\\partial\\theta_1} & \\frac{\\partial x}{\\partial\\theta_2} \\\\ \\frac{\\partial y}{\\partial\\theta_1} & \\frac{\\partial y}{\\partial\\theta_2} \\end{bmatrix}'],
    linkedModules: ['inverse-kinematics', 'dynamics'],
    tags: [L('Jacobian', '雅可比'), L('Velocity', '速度'), L('Singularity', '奇异性')],
    durationMinutes: '15-20',
    loader: () => import('../components/modules/JacobianModule'),
  },
  {
    id: 'dynamics',
    order: 10,
    category: 'dynamics',
    level: 5,
    title: L('Dynamics & Control Preview', '动力学与控制预览'),
    shortTitle: L('Dynamics', '动力学'),
    description: L('Explore the relationship between forces, torques, and motion', '探索力、力矩和运动之间的关系'),
    concepts: [
      L('Equation of motion: τ = M(q)q̈ + C(q,q̇) + g(q)', '运动方程：τ = M(q)q̈ + C(q,q̇) + g(q)'),
      L('Mass matrix, Coriolis, and gravity terms', '质量矩阵、科氏力与重力项'),
      L('Energy conservation', '能量守恒'),
    ],
    mathFormulas: ['\\tau = M(q)\\ddot{q} + C(q,\\dot{q}) + g(q)', 'E = KE + PE'],
    linkedModules: ['jacobian'],
    tags: [L('Dynamics', '动力学'), L('Pendulum', '摆'), L('Control', '控制')],
    durationMinutes: '15-20',
    loader: () => import('../components/modules/DynamicsModule'),
  },
];

export const modules: ModuleEntry[] = MODULES.map((meta) => ({
  ...meta,
  Component: lazy(meta.loader),
}));

export const moduleById = new Map<string, ModuleEntry>(modules.map((m) => [m.id, m]));

export const learningPath = [...modules].sort((a, b) => a.order - b.order);

export const difficultyForLevel = (level: number): ModuleDifficulty =>
  level <= 2 ? 'beginner' : level <= 3 ? 'intermediate' : 'advanced';
