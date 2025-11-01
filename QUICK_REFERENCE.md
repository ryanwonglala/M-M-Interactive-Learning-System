# Quick Reference Guide

## 🚀 Quick Start Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## 📂 Project Structure

```
mechanics-mechanisms/
│
├── 📄 Configuration Files
│   ├── package.json              # Dependencies & scripts
│   ├── vite.config.js           # Vite configuration
│   ├── tailwind.config.js       # Tailwind theme & colors
│   ├── postcss.config.js        # PostCSS setup
│   └── eslint.config.js         # Linting rules
│
├── 📚 Documentation
│   ├── README.md                 # Full project documentation
│   ├── GETTING_STARTED.md        # User & developer guide
│   ├── PROJECT_SUMMARY.md        # Implementation status
│   └── QUICK_REFERENCE.md        # This file
│
└── 📁 src/
    │
    ├── 🎨 Styling
    │   └── index.css             # Global styles + Tailwind
    │
    ├── 🚪 Entry Points
    │   ├── main.jsx              # React entry point
    │   └── App.jsx               # Root component + routing
    │
    ├── 📖 Pages
    │   └── pages/
    │       └── Home.jsx          # Knowledge Map homepage
    │
    ├── 🧩 Components
    │   ├── layout/
    │   │   ├── Navigation.jsx    # Top navigation bar
    │   │   └── ModuleLayout.jsx  # Four-panel template
    │   │
    │   ├── shared/               # Reusable UI components
    │   │   ├── Slider.jsx        # Parameter controls
    │   │   ├── MathDisplay.jsx   # KaTeX rendering
    │   │   ├── ConceptCard.jsx   # Info cards
    │   │   ├── Button.jsx        # Styled buttons
    │   │   └── CoordinateAxes.jsx # 3D axes
    │   │
    │   └── modules/              # Learning modules
    │       ├── RotationMatrixModule.jsx      ✅
    │       ├── ForwardKinematicsModule.jsx   ✅
    │       ├── EulerAnglesModule.jsx         ⏳
    │       ├── AxisAngleModule.jsx           ⏳
    │       ├── QuaternionModule.jsx          ⏳
    │       ├── HomogeneousTransformModule.jsx ⏳
    │       ├── DHParametersModule.jsx        ⏳
    │       ├── InverseKinematicsModule.jsx   ⏳
    │       ├── JacobianModule.jsx            ⏳
    │       └── DynamicsModule.jsx            ⏳
    │
    ├── 🔢 Utilities
    │   └── utils/
    │       └── mathUtils.js      # All math functions
    │
    └── 📊 Data
        └── data/
            └── modules.json      # Module metadata
```

## 🎨 Component Cheat Sheet

### Importing Components

```jsx
// Layout
import ModuleLayout from '../layout/ModuleLayout';
import Navigation from '../layout/Navigation';

// Shared UI
import Slider from '../shared/Slider';
import { MatrixDisplay, FormulaDisplay } from '../shared/MathDisplay';
import ConceptCard from '../shared/ConceptCard';
import Button from '../shared/Button';
import CoordinateAxes from '../shared/CoordinateAxes';

// Pages
import Home from '../pages/Home';

// 3D Graphics
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Grid, Line, Text } from '@react-three/drei';
```

### Using Components

#### Slider
```jsx
const [angle, setAngle] = useState(0);

<Slider
  label="Angle θ"
  value={angle}
  onChange={setAngle}
  min={-180}
  max={180}
  step={0.1}
  unit="°"
  color="blue" // red, green, or blue
/>
```

#### Math Display
```jsx
// Matrix
<MatrixDisplay
  matrix={rotationMatrix}
  label="R"
  decimals={3}
/>

// Formula
<FormulaDisplay
  formula="R = R_z(\theta_z) \cdot R_y(\theta_y) \cdot R_x(\theta_x)"
  label="Rotation Composition"
/>
```

#### Concept Card
```jsx
<ConceptCard title="Key Concept" type="info">
  Your educational content here
</ConceptCard>

// Types: info, warning, success, error
```

#### Button
```jsx
<Button
  onClick={handleClick}
  variant="primary"  // primary, secondary, outline, danger
  size="md"         // sm, md, lg
  fullWidth={false}
  disabled={false}
>
  Click Me
</Button>
```

#### Module Layout
```jsx
<ModuleLayout
  title="Module Title"
  description="Brief description"
  leftPanel={<div>Concepts go here</div>}
  centerCanvas={<div>3D scene here</div>}
  rightPanel={<div>Controls & math here</div>}
  bottomBar={<div>Quiz & links here</div>}
  linkedModules={[
    { id: 'other-module', title: 'Other Module' }
  ]}
/>
```

## 🔢 Math Utilities Reference

### Import
```javascript
import {
  // Basic Rotations
  rotationX, rotationY, rotationZ,

  // Euler Angles
  eulerToRotationMatrix,

  // Verification
  verifyRotationMatrix,

  // Axis-Angle
  axisAngleToRotationMatrix,
  rotationMatrixToAxisAngle,

  // Quaternions
  axisAngleToQuaternion,
  quaternionToRotationMatrix,
  quaternionMultiply,
  quaternionSlerp,

  // Homogeneous Transforms
  createHomogeneousTransform,
  invertHomogeneousTransform,

  // DH Parameters
  dhToTransform,

  // Kinematics
  forwardKinematics2R,
  inverseKinematics2R,
  jacobian2R,
  checkSingularity,

  // Utilities
  formatMatrix,
  deg2rad,
  rad2deg
} from '../utils/mathUtils';
```

### Usage Examples

```javascript
// Rotation matrices
const Rx = rotationX(Math.PI / 4);  // 45° around X
const Ry = rotationY(deg2rad(30));  // 30° around Y

// Euler to rotation matrix
const R = eulerToRotationMatrix(alpha, beta, gamma);

// Verify properties
const { valid, determinant } = verifyRotationMatrix(R);

// Axis-angle
const R = axisAngleToRotationMatrix([0, 0, 1], Math.PI / 2);

// Quaternion
const q = axisAngleToQuaternion([1, 0, 0], Math.PI);
const R = quaternionToRotationMatrix(q);

// Forward kinematics
const { x, y, phi } = forwardKinematics2R(theta1, theta2, l1, l2);

// Inverse kinematics
const solutions = inverseKinematics2R(x, y, l1, l2);
if (solutions) {
  const { elbowDown, elbowUp } = solutions;
}
```

## 🎨 Tailwind Color Classes

```css
/* Background Colors */
bg-engineering-dark      /* #0a0e27 */
bg-engineering-blue      /* #1a2332 */
bg-engineering-accent    /* #3b82f6 */

/* Text Colors */
text-axis-x              /* #ef4444 (red) */
text-axis-y              /* #22c55e (green) */
text-axis-z              /* #3b82f6 (blue) */

/* Border Colors */
border-gray-700          /* Panel borders */
border-blue-500          /* Active/hover states */
```

## 🎭 3D Scene Setup

### Basic Canvas

```jsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

<Canvas camera={{ position: [5, 5, 5], fov: 50 }}>
  <color attach="background" args={['#0a0e27']} />
  <ambientLight intensity={0.5} />
  <pointLight position={[10, 10, 10]} />

  {/* Your 3D objects here */}

  <OrbitControls enableDamping dampingFactor={0.05} />
</Canvas>
```

### Common 3D Objects

```jsx
// Box
<mesh>
  <boxGeometry args={[1, 1, 1]} />
  <meshStandardMaterial color="#3b82f6" />
</mesh>

// Sphere
<mesh>
  <sphereGeometry args={[0.5, 32, 32]} />
  <meshStandardMaterial color="#ef4444" />
</mesh>

// Line
import { Line } from '@react-three/drei';

<Line
  points={[[0,0,0], [1,1,1]]}
  color="#22c55e"
  lineWidth={2}
/>

// Grid
import { Grid } from '@react-three/drei';

<Grid
  args={[10, 10]}
  cellColor="#6b7280"
  sectionColor="#3b82f6"
/>
```

## 📋 Module Development Checklist

When creating a new module:

- [ ] Create `.jsx` file in `src/components/modules/`
- [ ] Import `ModuleLayout` and required components
- [ ] Set up state management with `useState`
- [ ] Create 3D scene component
- [ ] Add control sliders
- [ ] Implement math calculations with `useMemo`
- [ ] Add educational content cards
- [ ] Display real-time math formulas
- [ ] Add route in `App.jsx`
- [ ] Update metadata in `modules.json`
- [ ] Test all interactions
- [ ] Add linked modules
- [ ] Document any new utilities

## 🎯 Common Patterns

### State + Math + Display Pattern
```jsx
// 1. State
const [theta, setTheta] = useState(0);

// 2. Computed math (memoized)
const result = useMemo(
  () => someComputation(theta),
  [theta]
);

// 3. Display
<Slider value={theta} onChange={setTheta} />
<MatrixDisplay matrix={result} />
```

### 3D Object + Controls Pattern
```jsx
const [param, setParam] = useState(0);

const Scene3D = () => (
  <mesh position={[param, 0, 0]}>
    <boxGeometry />
    <meshStandardMaterial color="#3b82f6" />
  </mesh>
);

// Render
<Canvas>
  <Scene3D />
</Canvas>
<Slider value={param} onChange={setParam} />
```

## 🐛 Debugging Tips

### Console Logging
```jsx
useEffect(() => {
  console.log('State changed:', { theta, matrix });
}, [theta, matrix]);
```

### React DevTools
- Install React Developer Tools browser extension
- Inspect component props and state
- Check for unnecessary re-renders

### Three.js Inspector
- Access Three.js stats with `stats` prop on Canvas
- Use OrbitControls to inspect scene from all angles

### Math Verification
```jsx
const verification = verifyRotationMatrix(matrix);
console.log('Valid:', verification.valid);
console.log('Det:', verification.determinant);
```

## 📦 Useful npm Scripts

```bash
# Development
npm run dev          # Start dev server (hot reload)

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Linting
npm run lint         # Check code quality
```

## 🔗 External Resources

- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)
- [Drei Helpers](https://github.com/pmndrs/drei)
- [KaTeX Functions](https://katex.org/docs/supported.html)
- [Tailwind Docs](https://tailwindcss.com/docs)
- [Three.js Examples](https://threejs.org/examples/)

## 💡 Pro Tips

1. **Use `useMemo`** for expensive calculations
2. **Extract 3D scenes** into separate components
3. **Color-code related elements** (sliders, axes, vectors)
4. **Add loading states** for complex computations
5. **Test edge cases** (singularities, boundary conditions)
6. **Keep panels scrollable** for long content
7. **Use ConceptCards** liberally for education
8. **Link related modules** in bottomBar

## 🎓 Module Implementation Priority

1. **Euler Angles** (complements Rotation Matrix)
2. **Homogeneous Transform** (foundation for DH)
3. **DH Parameters** (essential for robotics)
4. **Inverse Kinematics** (complements Forward)
5. **Axis-Angle** (alternative representation)
6. **Quaternion** (advanced representation)
7. **Jacobian** (velocity kinematics)
8. **Dynamics** (force and motion)

---

**Quick Navigation:**
- [Full Documentation](README.md)
- [Getting Started Guide](GETTING_STARTED.md)
- [Project Summary](PROJECT_SUMMARY.md)

---

*Keep this reference handy while developing new modules!*
