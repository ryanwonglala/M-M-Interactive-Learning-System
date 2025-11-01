# Getting Started with Mechanics & Mechanisms

## Quick Start

1. **Navigate to project directory:**
   ```bash
   cd mechanics-mechanisms
   ```

2. **Install dependencies** (if not already done):
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm run dev
   ```

4. **Open your browser:**
   - Navigate to `http://localhost:5173`
   - The application should load with the Knowledge Map home page

## First Steps

### Exploring the Knowledge Map

The home page displays an interactive knowledge flow map with all available modules organized by category:

- **Kinematics** (Blue) - Motion without forces
- **Dynamics** (Purple) - Forces and motion

Click on any module card to enter that learning module.

### Using a Module

Each module has a consistent four-panel layout:

#### Left Panel (Concepts)
- Read the conceptual explanations
- Understand the theory before manipulating parameters
- Pay attention to color-coded information cards

#### Center Canvas (3D Visualization)
- Interact with the 3D scene using your mouse:
  - **Left click + drag**: Rotate view
  - **Right click + drag**: Pan view
  - **Scroll**: Zoom in/out
- Watch objects update in real-time as you adjust parameters

#### Right Panel (Math & Controls)
- Adjust sliders to change parameters
- Switch between different display modes
- View real-time mathematical calculations
- See matrices and formulas update dynamically

#### Bottom Bar (Learning)
- Quick concept checks
- Related module links for continuing your learning journey

## Module-Specific Guides

### Rotation Matrix Visualizer

**Learning Objectives:**
- Understand how rotation matrices work
- See the relationship between Euler angles and rotation
- Compare different rotation representations

**What to Try:**
1. Start with all angles at 0° (identity matrix)
2. Slowly increase θz (yaw) to see Z-axis rotation
3. Add θy (pitch) and observe gimbal behavior
4. Switch to "Axis-Angle" mode to see equivalent representation
5. Try "Quaternion" mode for singularity-free representation

**Key Observations:**
- Watch how the blue cube rotates with the coordinate frame
- Note that det(R) always equals 1
- See how R^T × R = I (orthogonality)

### Forward Kinematics Simulator

**Learning Objectives:**
- Calculate end-effector position from joint angles
- Understand workspace limitations
- Visualize robot arm motion

**What to Try:**
1. Move θ₁ slider to rotate the first joint
2. Move θ₂ slider to rotate the second joint
3. Enable "Show Trace" checkbox
4. Move the arm around to draw a path
5. Click "Animate Path" to see programmed motion
6. Observe the position values update in real-time

**Key Observations:**
- The maximum reach is L₁ + L₂ = 3.5m
- The minimum reach is |L₁ - L₂| = 0.5m
- The orientation φ = θ₁ + θ₂
- Some positions can be reached with different configurations

## Development Tips

### Adding Your Own Module

1. **Create module component:**
   ```bash
   touch src/components/modules/YourModule.jsx
   ```

2. **Use the template structure:**
   ```jsx
   import ModuleLayout from '../layout/ModuleLayout';

   const YourModule = () => {
     return (
       <ModuleLayout
         title="Your Module Title"
         description="Brief description"
         leftPanel={/* Concepts */}
         centerCanvas={/* 3D Scene */}
         rightPanel={/* Controls & Math */}
         bottomBar={/* Quiz/Links */}
         linkedModules={[]}
       />
     );
   };

   export default YourModule;
   ```

3. **Add route in App.jsx:**
   ```jsx
   import YourModule from './components/modules/YourModule';

   // In Routes:
   <Route path="/module/your-module" element={<YourModule />} />
   ```

4. **Update modules.json:**
   ```json
   {
     "id": "your-module",
     "title": "Your Module Title",
     "description": "...",
     // ... other fields
   }
   ```

### Using 3D Graphics

React Three Fiber basics:

```jsx
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';

const Scene3D = () => {
  return (
    <>
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} />

      <mesh>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial color="#3b82f6" />
      </mesh>

      <OrbitControls />
    </>
  );
};

// In your module:
<Canvas camera={{ position: [5, 5, 5] }}>
  <Scene3D />
</Canvas>
```

### Mathematical Utilities

Available math functions in `src/utils/mathUtils.js`:

```javascript
import {
  rotationX, rotationY, rotationZ,
  eulerToRotationMatrix,
  verifyRotationMatrix,
  axisAngleToRotationMatrix,
  quaternionToRotationMatrix,
  forwardKinematics2R,
  inverseKinematics2R,
  jacobian2R,
  deg2rad,
  rad2deg
} from '../utils/mathUtils';
```

### Displaying Math

Use KaTeX for beautiful math rendering:

```jsx
import { MatrixDisplay, FormulaDisplay } from '../shared/MathDisplay';

// Display a matrix
<MatrixDisplay matrix={rotationMatrix} label="R" decimals={3} />

// Display a formula
<FormulaDisplay
  formula="R = R_z(\theta_z) \cdot R_y(\theta_y) \cdot R_x(\theta_x)"
  label="Composition"
/>
```

## Common Issues & Solutions

### Issue: White screen or blank page
**Solution:** Check the browser console for errors. Most likely a missing import or syntax error.

### Issue: 3D scene not rendering
**Solution:** Ensure Three.js dependencies are installed:
```bash
npm install three @react-three/fiber @react-three/drei
```

### Issue: Math formulas not displaying
**Solution:** Ensure KaTeX CSS is imported in your component:
```javascript
import 'katex/dist/katex.min.css';
```

### Issue: Sliders not working
**Solution:** Check that you're using controlled components with state:
```jsx
const [value, setValue] = useState(0);
<Slider value={value} onChange={setValue} ... />
```

## Next Steps

1. **Explore all modules** - Each teaches a different concept
2. **Read the README.md** - Full documentation and architecture
3. **Experiment with parameters** - Try extreme values to understand limits
4. **Build your own module** - Apply what you've learned
5. **Share with others** - Help fellow learners understand mechanics

## Resources

- [Three.js Documentation](https://threejs.org/docs/)
- [React Three Fiber Docs](https://docs.pmnd.rs/react-three-fiber)
- [KaTeX Supported Functions](https://katex.org/docs/supported.html)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Framer Motion API](https://www.framer.com/motion/)

## Support

If you encounter issues:
1. Check the browser console for errors
2. Review this guide and the README
3. Examine the existing module code for examples
4. Experiment with minimal test cases

Happy learning! 🚀
