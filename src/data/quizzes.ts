import type { LocalizedString } from '../types';
import type { QuizQuestion } from '../components/shared/QuizCard';

const L = (en: string, zh: string): LocalizedString => ({ en, zh });

/** Interactive quiz bank per module id. */
export const quizzes: Record<string, QuizQuestion[]> = {
  'rotation-matrix': [
    {
      question: L('What happens when all Euler angles are zero?', '当所有欧拉角为零时会发生什么？'),
      options: [
        L('The rotation matrix becomes the identity matrix', '旋转矩阵变为单位矩阵'),
        L('The rotation matrix becomes all zeros', '旋转矩阵变为全零矩阵'),
        L('The object flips upside down', '物体上下翻转'),
      ],
      correctIndex: 0,
      explanation: L(
        'With θx = θy = θz = 0, R = R_z(0)·R_y(0)·R_x(0) = I, meaning no rotation occurs.',
        'θx = θy = θz = 0 时，R = R_z(0)·R_y(0)·R_x(0) = I，即不发生旋转。',
      ),
    },
    {
      question: L('Which property must every rotation matrix satisfy?', '每个旋转矩阵必须满足哪个性质？'),
      options: [
        L('det(R) = 0', 'det(R) = 0'),
        L('R^T R = I and det(R) = 1', 'R^T R = I 且 det(R) = 1'),
        L('All entries must be positive', '所有元素必须为正'),
      ],
      correctIndex: 1,
      explanation: L(
        'Rotation matrices are orthonormal (R^T R = I) and proper (det = +1), preserving lengths and handedness.',
        '旋转矩阵正交归一（R^T R = I）且行列式为 +1，保持长度和手性。',
      ),
    },
  ],
  'euler-angles': [
    {
      question: L('When does gimbal lock occur in the Z-Y-X sequence?', 'Z-Y-X 序列中何时发生万向节死锁？'),
      options: [
        L('When α = 0°', '当 α = 0° 时'),
        L('When β = ±90°', '当 β = ±90° 时'),
        L('When γ = 180°', '当 γ = 180° 时'),
      ],
      correctIndex: 1,
      explanation: L(
        'At pitch β = ±90° the first (Z) and third (X) rotation axes align, losing one degree of freedom.',
        '当俯仰角 β = ±90° 时，第一（Z轴）和第三（X轴）旋转轴重合，失去一个自由度。',
      ),
    },
    {
      question: L('What is the common fix for gimbal lock?', '避免万向节死锁的常用方法是什么？'),
      options: [
        L('Use smaller angles', '使用更小的角度'),
        L('Rotate faster', '更快旋转'),
        L('Use quaternions instead of Euler angles', '改用四元数而非欧拉角'),
      ],
      correctIndex: 2,
      explanation: L(
        'Quaternions represent rotation without any singular configuration, so no gimbal lock can occur.',
        '四元数表示旋转时不存在奇异位形，因此不会发生万向节死锁。',
      ),
    },
  ],
  'axis-angle': [
    {
      question: L('What does Rodrigues’ formula compute?', '罗德里格斯公式计算什么？'),
      options: [
        L('A rotation matrix from a unit axis and an angle', '由单位旋转轴和角度得到旋转矩阵'),
        L('The determinant of a matrix', '矩阵的行列式'),
        L('A quaternion from two rotations', '由两个旋转得到四元数'),
      ],
      correctIndex: 0,
      explanation: L(
        'R = I + sinθ[ω]× + (1−cosθ)[ω]×² builds the rotation matrix directly from axis ω and angle θ.',
        'R = I + sinθ[ω]× + (1−cosθ)[ω]×² 直接由旋转轴 ω 和角度 θ 构造旋转矩阵。',
      ),
    },
    {
      question: L('What must be true about the rotation axis vector?', '旋转轴向量必须满足什么条件？'),
      options: [
        L('It must be a unit vector', '它必须是单位向量'),
        L('It must point along Z', '它必须指向Z轴'),
        L('It must have length 2', '它的长度必须为2'),
      ],
      correctIndex: 0,
      explanation: L(
        'Only a unit axis gives the correct skew-symmetric matrix; otherwise the result is scaled wrongly.',
        '只有单位旋转轴才能得到正确的反对称矩阵，否则结果会被错误缩放。',
      ),
    },
  ],
  quaternion: [
    {
      question: L('What is SLERP used for?', 'SLERP 用来做什么？'),
      options: [
        L('Detecting singularities', '检测奇异性'),
        L('Smooth interpolation between two orientations', '两个姿态之间的平滑插值'),
        L('Computing joint torques', '计算关节力矩'),
      ],
      correctIndex: 1,
      explanation: L(
        'SLERP interpolates along the shortest arc on the unit quaternion sphere, giving constant-speed rotation.',
        'SLERP 沿单位四元数球面的最短弧插值，得到匀速旋转。',
      ),
    },
    {
      question: L('Why are quaternions preferred over Euler angles for interpolation?', '为什么插值时四元数优于欧拉角？'),
      options: [
        L('They use fewer numbers', '它们用的数字更少'),
        L('They have no singularity (no gimbal lock)', '它们没有奇异性（不会死锁）'),
        L('They render faster on GPUs', '它们在GPU上渲染更快'),
      ],
      correctIndex: 1,
      explanation: L(
        'Quaternions are singularity-free: every orientation maps smoothly, unlike Euler angles at β = ±90°.',
        '四元数无奇异性：每个姿态都平滑映射，不像欧拉角在 β = ±90° 时失效。',
      ),
    },
  ],
  'homogeneous-transform': [
    {
      question: L('What does a 4×4 homogeneous transform combine?', '4×4 齐次变换矩阵组合了什么？'),
      options: [
        L('Two rotations', '两个旋转'),
        L('Rotation R and translation p', '旋转 R 与平移 p'),
        L('Scale and shear', '缩放与剪切'),
      ],
      correctIndex: 1,
      explanation: L(
        'T = [R p; 0 1] packs a 3×3 rotation and a 3-vector translation into one matrix.',
        'T = [R p; 0 1] 将3×3旋转矩阵和3维平移向量打包进一个矩阵。',
      ),
    },
    {
      question: L('How do you compute T⁻¹ efficiently?', '如何高效计算 T⁻¹？'),
      options: [
        L('Full 4×4 matrix inversion', '完整4×4矩阵求逆'),
        L('Rᵀ and −Rᵀp', '用 Rᵀ 和 −Rᵀp'),
        L('It cannot be inverted', '无法求逆'),
      ],
      correctIndex: 1,
      explanation: L(
        'For rigid transforms, T⁻¹ = [Rᵀ −Rᵀp; 0 1] — much cheaper than a general inverse.',
        '刚体变换的逆为 T⁻¹ = [Rᵀ −Rᵀp; 0 1]，比一般求逆便宜得多。',
      ),
    },
  ],
  'dh-parameters': [
    {
      question: L('What are the four DH parameters?', 'DH 四个参数是什么？'),
      options: [
        L('x, y, z, w', 'x, y, z, w'),
        L('a, α, d, θ', 'a, α, d, θ'),
        L('roll, pitch, yaw, scale', '滚转、俯仰、偏航、缩放'),
      ],
      correctIndex: 1,
      explanation: L(
        'a (link length), α (link twist), d (link offset), θ (joint angle) fully describe each joint.',
        'a（连杆长度）、α（连杆扭转）、d（连杆偏距）、θ（关节角）完整描述每个关节。',
      ),
    },
    {
      question: L('What does chaining DH transforms produce?', '链式组合 DH 变换得到什么？'),
      options: [
        L('The Jacobian matrix', '雅可比矩阵'),
        L('The dynamics equation', '动力学方程'),
        L('End-effector pose from base', '从基座到末端的位姿'),
      ],
      correctIndex: 2,
      explanation: L(
        'Multiplying per-joint transforms T = T₁T₂…Tₙ gives the end-effector pose relative to the base.',
        '逐关节变换相乘 T = T₁T₂…Tₙ 得到末端相对基座的位姿。',
      ),
    },
  ],
  'forward-kinematics': [
    {
      question: L('For a 2R planar arm, what is the maximum reach?', '2R 平面机械臂的最大触及距离是？'),
      options: [
        L('l₁ · l₂', 'l₁ · l₂'),
        L('l₁ + l₂', 'l₁ + l₂'),
        L('√(l₁² + l₂²)', '√(l₁² + l₂²)'),
      ],
      correctIndex: 1,
      explanation: L(
        'Max reach occurs when both links are fully extended in the same direction: r = l₁ + l₂.',
        '当两连杆同向完全伸展时达到最大触及距离 r = l₁ + l₂。',
      ),
    },
    {
      question: L('What does forward kinematics map?', '正向运动学映射的是什么？'),
      options: [
        L('Task space → joint space', '任务空间 → 关节空间'),
        L('Joint angles → end-effector pose', '关节角度 → 末端位姿'),
        L('Forces → accelerations', '力 → 加速度'),
      ],
      correctIndex: 1,
      explanation: L(
        'FK computes end-effector position/orientation (x, y, φ) from joint angles (θ₁, θ₂).',
        '正运动学由关节角 (θ₁, θ₂) 计算末端位姿 (x, y, φ)。',
      ),
    },
  ],
  'inverse-kinematics': [
    {
      question: L('How many solutions does 2R inverse kinematics typically have?', '2R 逆运动学通常有几个解？'),
      options: [
        L('Exactly one', '恰好一个'),
        L('Two: elbow up and elbow down', '两个：肘上与肘下'),
        L('Infinitely many', '无穷多个'),
      ],
      correctIndex: 1,
      explanation: L(
        'A 2R arm reaches most points with two configurations — elbow up and elbow down.',
        '2R 机械臂到达大多数点有两种位形：肘上和肘下。',
      ),
    },
    {
      question: L('When is a target unreachable?', '目标何时不可达？'),
      options: [
        L('When |x| > l₁ + l₂ or |x| < |l₁ − l₂|', '当 |x| > l₁ + l₂ 或 |x| < |l₁ − l₂| 时'),
        L('When the target is on the x-axis', '当目标在x轴上时'),
        L('IK always has a solution', '逆解总是存在'),
      ],
      correctIndex: 0,
      explanation: L(
        'The workspace is an annulus: targets outside [l₁−l₂, l₁+l₂] have |cos θ₂| > 1, no real solution.',
        '工作空间是环形：超出 [l₁−l₂, l₁+l₂] 范围时 |cos θ₂| > 1，无实数解。',
      ),
    },
  ],
  jacobian: [
    {
      question: L('What does the Jacobian matrix map?', '雅可比矩阵映射什么？'),
      options: [
        L('Positions to angles', '位置到角度'),
        L('Joint velocities → end-effector velocity', '关节速度 → 末端速度'),
        L('Forces to torques only', '力到力矩'),
      ],
      correctIndex: 1,
      explanation: L(
        'ẋ = J(θ)θ̇ linearly maps joint velocities to end-effector velocity.',
        'ẋ = J(θ)θ̇ 将关节速度线性映射为末端速度。',
      ),
    },
    {
      question: L('When is a 2R arm singular?', '2R 机械臂何时奇异？'),
      options: [
        L('When θ₂ = 0 or π (arm fully stretched/folded)', '当 θ₂ = 0 或 π（手臂完全伸展/折叠）时'),
        L('When θ₁ = 90°', '当 θ₁ = 90° 时'),
        L('Never', '永不'),
      ],
      correctIndex: 0,
      explanation: L(
        'det(J) = l₁l₂·sin θ₂ = 0 when θ₂ = 0 or π — the arm loses a motion direction.',
        'det(J) = l₁l₂·sin θ₂ = 0 当 θ₂ = 0 或 π —— 手臂丢失一个运动方向。',
      ),
    },
  ],
  dynamics: [
    {
      question: L('In τ = M(q)q̈ + C(q,q̇) + g(q), what is M(q)?', 'τ = M(q)q̈ + C(q,q̇) + g(q) 中 M(q) 是什么？'),
      options: [
        L('The mass/inertia matrix', '质量/惯量矩阵'),
        L('The motor torque', '电机力矩'),
        L('The friction term', '摩擦项'),
      ],
      correctIndex: 0,
      explanation: L(
        'M(q) is the configuration-dependent mass matrix linking accelerations to inertial forces.',
        'M(q) 是随位形变化的质量矩阵，将加速度与惯性力联系起来。',
      ),
    },
    {
      question: L('What does g(q) represent?', 'g(q) 代表什么？'),
      options: [
        L('Gear ratio', '齿轮比'),
        L('Gravity torques on the joints', '重力对关节的力矩'),
        L('Goal position', '目标位置'),
      ],
      correctIndex: 1,
      explanation: L(
        'g(q) collects the joint torques needed to counteract gravity at configuration q.',
        'g(q) 是在位形 q 下抵消重力所需的关节力矩。',
      ),
    },
  ],
};
