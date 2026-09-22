export const translations = {
  nav: {
    title: {
      en: 'Mechanics & Mechanisms',
      zh: '力学与机构'
    },
    subtitle: {
      en: 'Interactive Learning System',
      zh: '可视化交互教学系统'
    },
    knowledgeMap: {
      en: 'Knowledge Map',
      zh: '知识图谱'
    },
    allModules: {
      en: 'All Modules',
      zh: '所有模块'
    },
    about: {
      en: 'About',
      zh: '关于'
    }
  },

  home: {
    title: {
      en: 'Mechanics & Mechanisms',
      zh: '力学与机构'
    },
    subtitle: {
      en: 'Interactive Visualization Learning System',
      zh: '可视化交互教学系统'
    },
    description: {
      en: 'Understand abstract mechanical modeling concepts through interactive 3D visualization',
      zh: '通过交互式3D可视化理解抽象的机械建模概念'
    },
    startLearning: {
      en: 'Start Learning Journey',
      zh: '开始学习之旅'
    },
    knowledgeFlowMap: {
      en: 'Knowledge Flow Map',
      zh: '知识流程图'
    },
    suggestedPath: {
      en: 'Suggested Learning Path',
      zh: '推荐学习路径'
    },
    pathDescription: {
      en: 'Follow this sequence for optimal understanding',
      zh: '按此顺序学习以获得最佳理解效果'
    },
    level: {
      en: 'Level',
      zh: '等级'
    },
    linksTo: {
      en: 'Links to',
      zh: '关联到'
    },
    otherConcepts: {
      en: 'other concept',
      zh: '个相关概念'
    },
    otherConceptsPlural: {
      en: 'other concepts',
      zh: '个相关概念'
    }
  },

  module: {
    backToMap: {
      en: '← Back to Knowledge Map',
      zh: '← 返回知识图谱'
    },
    concepts: {
      en: 'Concepts',
      zh: '概念'
    },
    mathematics: {
      en: 'Mathematics',
      zh: '数学'
    },
    relatedConcepts: {
      en: 'Related Concepts:',
      zh: '相关概念：'
    },
    quickCheck: {
      en: 'Quick Concept Check',
      zh: '快速概念检测'
    },
    comingSoon: {
      en: 'Module Coming Soon',
      zh: '模块即将推出'
    },
    comingSoonDesc: {
      en: 'This module is under construction and will be available soon.',
      zh: '此模块正在开发中，即将上线。'
    },
    backHome: {
      en: 'Back to Home',
      zh: '返回首页'
    }
  },

  categories: {
    kinematics: {
      en: 'Kinematics',
      zh: '运动学'
    },
    dynamics: {
      en: 'Dynamics',
      zh: '动力学'
    }
  },

  // Module titles and descriptions
  moduleCards: {
    'rotation-matrix': {
      title: { en: 'Rotation Matrix Visualizer', zh: '旋转矩阵可视化器' },
      shortTitle: { en: 'Rotation Matrix', zh: '旋转矩阵' },
      description: { en: 'Visualize 3D rotation matrices and understand how Euler angles transform coordinate frames', zh: '可视化3D旋转矩阵，理解欧拉角如何变换坐标系' }
    },
    'euler-angles': {
      title: { en: 'Euler Angles & Gimbal Lock', zh: '欧拉角与万向节死锁' },
      shortTitle: { en: 'Euler Angles', zh: '欧拉角' },
      description: { en: 'Explore Euler angle sequences and experience the gimbal lock singularity phenomenon', zh: '探索欧拉角序列并体验万向节死锁奇异性现象' }
    },
    'axis-angle': {
      title: { en: 'Axis-Angle Representation', zh: '轴角表示' },
      shortTitle: { en: 'Axis-Angle', zh: '轴角' },
      description: { en: 'Understand rotation as angle around an arbitrary axis using Rodrigues\' formula', zh: '使用罗德里格斯公式理解绕任意轴的旋转' }
    },
    'quaternion': {
      title: { en: 'Quaternion Playground', zh: '四元数游乐场' },
      shortTitle: { en: 'Quaternion', zh: '四元数' },
      description: { en: 'Master quaternions for singularity-free rotation interpolation', zh: '掌握四元数实现无奇异性旋转插值' }
    },
    'homogeneous-transform': {
      title: { en: 'Homogeneous Transformation Matrix', zh: '齐次变换矩阵' },
      shortTitle: { en: 'Homogeneous Transform', zh: '齐次变换' },
      description: { en: 'Combine rotation and translation in a single 4×4 matrix representation', zh: '在单个4×4矩阵中组合旋转和平移' }
    },
    'dh-parameters': {
      title: { en: 'DH Parameter Builder', zh: 'DH参数构建器' },
      shortTitle: { en: 'DH Parameters', zh: 'DH参数' },
      description: { en: 'Build robot kinematic chains using Denavit-Hartenberg convention', zh: '使用DH约定构建机器人运动学链' }
    },
    'forward-kinematics': {
      title: { en: 'Forward Kinematics Simulator', zh: '正向运动学模拟器' },
      shortTitle: { en: 'Forward Kinematics', zh: '正向运动学' },
      description: { en: 'Calculate end-effector pose from joint angles', zh: '根据关节角度计算末端执行器位姿' }
    },
    'inverse-kinematics': {
      title: { en: 'Inverse Kinematics Lab', zh: '逆向运动学实验室' },
      shortTitle: { en: 'Inverse Kinematics', zh: '逆向运动学' },
      description: { en: 'Solve for joint angles given desired end-effector pose', zh: '根据期望末端执行器位姿求解关节角度' }
    },
    'jacobian': {
      title: { en: 'Jacobian Visualizer', zh: '雅可比矩阵可视化' },
      shortTitle: { en: 'Jacobian', zh: '雅可比矩阵' },
      description: { en: 'Understand velocity mapping and singularities through the Jacobian matrix', zh: '通过雅可比矩阵理解速度映射和奇异性' }
    },
    'dynamics': {
      title: { en: 'Dynamics & Control Preview', zh: '动力学与控制预览' },
      shortTitle: { en: 'Dynamics', zh: '动力学' },
      description: { en: 'Explore the relationship between forces, torques, and motion', zh: '探索力、力矩和运动之间的关系' }
    }
  },

  common: {
    reset: {
      en: 'Reset',
      zh: '重置'
    },
    clear: {
      en: 'Clear',
      zh: '清除'
    },
    animate: {
      en: 'Animate',
      zh: '动画'
    },
    animating: {
      en: 'Animating...',
      zh: '动画中...'
    },
    showTrace: {
      en: 'Show Trace',
      zh: '显示轨迹'
    },
    clearTrace: {
      en: 'Clear Trace',
      zh: '清除轨迹'
    },
    position: {
      en: 'Position',
      zh: '位置'
    },
    orientation: {
      en: 'Orientation',
      zh: '方向'
    },
    angle: {
      en: 'Angle',
      zh: '角度'
    },
    valid: {
      en: 'Valid',
      zh: '有效'
    },
    invalid: {
      en: 'Invalid',
      zh: '无效'
    }
  }
};

export default translations;
