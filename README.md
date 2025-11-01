# Mechanics & Mechanisms - Interactive Learning Web System

> 《机械与机构可视化交互教学网页系统》

An interactive visualization learning system for understanding **Mechanics & Mechanisms** concepts through 3D graphics, animations, and real-time mathematical displays.

## 🎯 Project Overview

This educational web application helps students understand abstract mechanical modeling concepts through:

- **3D Interactive Visualizations** - Explore rotation matrices, kinematics, and dynamics in 3D space
- **Real-time Math Display** - See formulas update dynamically as you adjust parameters
- **Conceptual Learning** - Focus on understanding rather than memorizing formulas
- **Progressive Knowledge Flow** - Structured learning path from Rigid Body → Kinematics → Dynamics

## ✨ Features

### ✅ All 10 Modules Completed

1. **Rotation Matrix Visualizer** - 3D rotation with matrix representation and properties verification
2. **Euler Angles & Gimbal Lock** - Interactive gimbal rings demonstrating the gimbal lock phenomenon
3. **Axis-Angle Representation** - Rodrigues' formula visualization with unit sphere
4. **Quaternion & SLERP** - Quaternion-based rotation with smooth interpolation
5. **Homogeneous Transform** - Combined rotation and translation in 4×4 matrices
6. **DH Parameters** - Denavit-Hartenberg convention for robot kinematics
7. **Forward Kinematics** - Calculate end-effector position from joint angles
8. **Inverse Kinematics** - Solve joint angles from target position with dual solutions
9. **Jacobian Matrix** - Velocity mapping and singularity detection
10. **Dynamics Fundamentals** - Force-motion relationships with interactive pendulum simulation

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Quick Start (一键启动 / One-Click)

**macOS / Linux:**
```bash
./start.sh
```

**Windows:**
```bash
start.bat
```

The script will:
- ✅ Auto-install dependencies (first time only)
- ✅ Start the development server
- ✅ Open your browser automatically
- ✅ Display at `http://localhost:5173`

### Manual Installation

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at `http://localhost:5173`

### Build for Production

```bash
npm run build
npm run preview
```

## 🛠 Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend Framework** | React 18 + Vite |
| **3D Rendering** | Three.js + React Three Fiber + Drei |
| **Styling** | Tailwind CSS |
| **Animations** | Framer Motion |
| **Math Display** | KaTeX (react-katex) |
| **Math Computation** | math.js |
| **Routing** | React Router v6 |

## 📁 Project Structure

```
mechanics-mechanisms/
├── src/
│   ├── components/
│   │   ├── layout/          # Navigation, ModuleLayout
│   │   ├── shared/          # Reusable UI components
│   │   │   ├── Slider.jsx
│   │   │   ├── MathDisplay.jsx
│   │   │   ├── ConceptCard.jsx
│   │   │   ├── Button.jsx
│   │   │   └── CoordinateAxes.jsx
│   │   └── modules/         # Individual learning modules
│   │       ├── RotationMatrixModule.jsx
│   │       └── ForwardKinematicsModule.jsx
│   ├── pages/
│   │   └── Home.jsx         # Knowledge Map homepage
│   ├── utils/
│   │   └── mathUtils.js     # Math utilities & transformations
│   ├── data/
│   │   └── modules.json     # Module metadata & content
│   ├── App.jsx
│   └── index.css
├── tailwind.config.js
├── vite.config.js
└── package.json
```

## 🎨 Design Philosophy

### Visual Style
- **Dark Engineering Theme** - Professional, focused learning environment
- **Color-coded Axes** - X (Red), Y (Green), Z (Blue) - Industry standard
- **Minimalist UI** - Clean, distraction-free interface

### Learning Approach
- **Visual First** - See the concept before diving into equations
- **Interactive** - Adjust parameters and see immediate results
- **Conceptual** - Understand the "why" not just the "what"
- **Progressive** - Build knowledge step-by-step

### Module Layout
Each module consists of four zones:

1. **Left Panel** - Concept explanations and theory
2. **Center Canvas** - Interactive 3D visualization
3. **Right Panel** - Real-time math display and controls
4. **Bottom Bar** - Quick concept checks and related modules

## 🧮 Mathematical Utilities

The `mathUtils.js` provides comprehensive functions for:

- Rotation matrices (Rx, Ry, Rz)
- Euler angle conversions
- Axis-angle representation (Rodrigues' formula)
- Quaternion operations and SLERP
- Homogeneous transformations
- DH parameters
- Forward/Inverse kinematics (2R planar)
- Jacobian computation

## 🎓 Usage Example

### Rotation Matrix Module

1. Navigate to "Rotation Matrix Visualizer" from the home page
2. Adjust the sliders for θx, θy, θz to rotate the coordinate frame
3. Switch between display modes (Euler, Axis-Angle, Quaternion)
4. Observe how the 3D visualization and math formulas update in real-time
5. Verify the rotation matrix properties (orthogonality, determinant)

### Forward Kinematics Module

1. Navigate to "Forward Kinematics Simulator"
2. Control the joint angles θ₁ and θ₂ with sliders
3. Watch the robot arm move in 3D space
4. Enable "Show Trace" to visualize the end-effector path
5. Click "Animate Path" to see a predefined motion

## 🔧 Development

### Adding a New Module

1. Create a new component in `src/components/modules/`
2. Follow the `ModuleLayout` pattern with four panels
3. Add module metadata to `src/data/modules.json`
4. Register the route in `src/App.jsx`

### Module Template

```jsx
import ModuleLayout from '../layout/ModuleLayout';

const MyModule = () => {
  return (
    <ModuleLayout
      title="Module Title"
      description="Module description"
      leftPanel={<div>Concepts</div>}
      centerCanvas={<div>3D Visualization</div>}
      rightPanel={<div>Math & Controls</div>}
      bottomBar={<div>Quiz</div>}
      linkedModules={[]}
    />
  );
};

export default MyModule;
```

## 🌐 Deployment

The application can be deployed to:

- **Vercel** (Recommended)
- **Netlify**
- **GitHub Pages**
- Any static hosting service

```bash
npm run build
# Upload the dist/ folder to your hosting provider
```

## 📚 Educational Concepts Covered

### Kinematics
- Rotation matrices and their properties
- Euler angles and gimbal lock
- Axis-angle representation (Rodrigues' formula)
- Quaternions and SLERP
- Homogeneous transformations
- DH parameters
- Forward kinematics
- Inverse kinematics
- Jacobian matrix and singularities

### Dynamics (Planned)
- Equations of motion
- Mass matrix, Coriolis, and gravity terms
- Energy conservation
- Control strategies

## 🤝 Contributing

This is an educational project. Contributions are welcome:

1. Fork the repository
2. Create a feature branch
3. Implement your module or enhancement
4. Submit a pull request

## 📝 License

This project is created for educational purposes.

## 🎉 Acknowledgments

- Three.js & React Three Fiber community
- KaTeX for beautiful math rendering
- Tailwind CSS for rapid UI development
- All robotics textbooks that inspired this project

---

**Built with ❤️ for mechanics & mechanisms learners**

*Understanding through visualization*
