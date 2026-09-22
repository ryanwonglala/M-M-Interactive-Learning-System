// 模块内容的双语翻译
export const moduleTranslations = {
  // Rotation Matrix Module
  rotationMatrix: {
    title: {
      en: 'Rotation Matrix Visualizer',
      zh: '旋转矩阵可视化器'
    },
    description: {
      en: 'Understand how rotation matrices transform 3D coordinate frames through interactive visualization',
      zh: '通过交互式可视化理解旋转矩阵如何变换3D坐标系'
    },
    whatIsRotationMatrix: {
      en: 'What is a Rotation Matrix?',
      zh: '什么是旋转矩阵？'
    },
    whatIsRotationMatrixDesc: {
      en: 'A rotation matrix R is a 3×3 matrix that describes the orientation of a coordinate frame relative to another. It preserves lengths and angles.',
      zh: '旋转矩阵R是一个3×3矩阵，描述了一个坐标系相对于另一个坐标系的方向。它保持长度和角度不变。'
    },
    keyProperties: {
      en: 'Key Properties',
      zh: '关键性质'
    },
    orthonormal: {
      en: 'Orthonormal: R^T R = I',
      zh: '正交归一化：R^T R = I'
    },
    determinant: {
      en: 'Determinant: det(R) = 1',
      zh: '行列式：det(R) = 1'
    },
    preserves: {
      en: 'Preserves dot products and cross products',
      zh: '保持点积和叉积不变'
    },
    eulerAnglesZYX: {
      en: 'Euler Angles (Z-Y-X)',
      zh: '欧拉角（Z-Y-X顺序）'
    },
    eulerDesc: {
      en: 'The rotation is decomposed into three sequential rotations:',
      zh: '旋转被分解为三个连续的旋转：'
    },
    rotateZ: {
      en: 'Rotate θz about Z-axis',
      zh: '绕Z轴旋转θz'
    },
    rotateY: {
      en: 'Rotate θy about Y-axis',
      zh: '绕Y轴旋转θy'
    },
    rotateX: {
      en: 'Rotate θx about X-axis',
      zh: '绕X轴旋转θx'
    },
    matrixValidation: {
      en: 'Matrix Validation Failed!',
      zh: '矩阵验证失败！'
    },
    matrixValidationDesc: {
      en: 'This matrix does not satisfy rotation properties. This should not happen in normal operation.',
      zh: '此矩阵不满足旋转性质。正常情况下不应发生。'
    },
    roll: {
      en: 'Roll',
      zh: '滚转'
    },
    pitch: {
      en: 'Pitch',
      zh: '俯仰'
    },
    yaw: {
      en: 'Yaw',
      zh: '偏航'
    },
    resetAngles: {
      en: 'Reset Angles',
      zh: '重置角度'
    },
    euler: {
      en: 'Euler',
      zh: '欧拉角'
    },
    axisAngle: {
      en: 'Axis-Angle',
      zh: '轴角'
    },
    quaternion: {
      en: 'Quaternion',
      zh: '四元数'
    },
    composition: {
      en: 'Composition',
      zh: '组合'
    },
    rodriguesFormula: {
      en: "Rodrigues' Formula",
      zh: '罗德里格斯公式'
    },
    quaternionForm: {
      en: 'Quaternion Form',
      zh: '四元数形式'
    },
    axis: {
      en: 'Axis',
      zh: '轴'
    },
    angle: {
      en: 'Angle',
      zh: '角度'
    },
    checkQuestion: {
      en: 'What happens when all angles are zero?',
      zh: '当所有角度为零时会发生什么？'
    },
    checkAnswer: {
      en: 'Answer: The rotation matrix becomes the identity matrix I, meaning no rotation occurs.',
      zh: '答案：旋转矩阵变为单位矩阵I，即不发生旋转。'
    }
  },

  // Forward Kinematics Module
  forwardKinematics: {
    title: {
      en: 'Forward Kinematics Simulator',
      zh: '正向运动学模拟器'
    },
    description: {
      en: 'Calculate end-effector position from joint angles for a 2R planar robot',
      zh: '根据关节角度计算2R平面机器人的末端执行器位置'
    },
    whatIsFK: {
      en: 'Forward Kinematics',
      zh: '什么是正向运动学'
    },
    fkDesc: {
      en: 'Forward kinematics (FK) calculates the end-effector position and orientation given the joint angles. For a 2R planar robot:',
      zh: '正向运动学（FK）根据给定的关节角度计算末端执行器的位置和方向。对于2R平面机器人：'
    },
    planarRobot: {
      en: '2R Planar Robot',
      zh: '2R平面机器人'
    },
    link1: {
      en: 'Link 1',
      zh: '连杆1'
    },
    link2: {
      en: 'Link 2',
      zh: '连杆2'
    },
    length: {
      en: 'Length',
      zh: '长度'
    },
    twoRevoluteJoints: {
      en: 'Two revolute joints (θ₁, θ₂)',
      zh: '两个旋转关节（θ₁, θ₂）'
    },
    planarMotion: {
      en: 'Planar motion (x-y plane)',
      zh: '平面运动（x-y平面）'
    },
    equations: {
      en: 'Equations',
      zh: '方程'
    },
    workspace: {
      en: 'Workspace',
      zh: '工作空间'
    },
    workspaceDesc: {
      en: 'The reachable workspace is an annulus (ring):',
      zh: '可达工作空间是一个环形区域：'
    },
    maxReach: {
      en: 'Max reach',
      zh: '最大触及距离'
    },
    minReach: {
      en: 'Min reach',
      zh: '最小触及距离'
    },
    joint1: {
      en: 'Joint 1',
      zh: '关节1'
    },
    joint2: {
      en: 'Joint 2',
      zh: '关节2'
    },
    resetPose: {
      en: 'Reset',
      zh: '重置'
    },
    clearTrace: {
      en: 'Clear Trace',
      zh: '清除轨迹'
    },
    animatePath: {
      en: 'Animate Path',
      zh: '动画路径'
    },
    animating: {
      en: 'Animating...',
      zh: '动画中...'
    },
    endEffectorPose: {
      en: 'End-Effector Pose',
      zh: '末端执行器位姿'
    },
    positionX: {
      en: 'Position X',
      zh: 'X位置'
    },
    positionY: {
      en: 'Position Y',
      zh: 'Y位置'
    },
    orientation: {
      en: 'Orientation φ',
      zh: '方向角φ'
    },
    positionVector: {
      en: 'Position Vector',
      zh: '位置向量'
    },
    distanceFromOrigin: {
      en: 'Distance from origin',
      zh: '距原点距离'
    },
    fkQuestion: {
      en: 'What is the maximum reach of this robot arm?',
      zh: '这个机械臂的最大触及距离是多少？'
    },
    fkAnswer: {
      en: 'meters (when both links are fully extended in the same direction)',
      zh: '米（当两个连杆完全在同一方向伸展时）'
    },
    showTrace: {
      en: 'Show Trace',
      zh: '显示轨迹'
    },
    quickConceptCheck: {
      en: 'Quick Concept Check',
      zh: '快速概念检查'
    },
    answer: {
      en: 'Answer',
      zh: '答案'
    }
  }
};

export default moduleTranslations;
