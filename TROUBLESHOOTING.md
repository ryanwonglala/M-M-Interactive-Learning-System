# Troubleshooting Guide

## Common Issues and Solutions

### Issue: PostCSS/Tailwind Error on Startup

**Error Message:**
```
[postcss] It looks like you're trying to use `tailwindcss` directly as a PostCSS plugin.
The PostCSS plugin has moved to a separate package...
```

**Solution:**
This has been fixed! The project now uses `@tailwindcss/postcss` which is the new Tailwind CSS v4 plugin.

**If you see this error:**
1. Ensure `@tailwindcss/postcss` is installed:
   ```bash
   npm install -D @tailwindcss/postcss
   ```

2. Check that `postcss.config.js` has the correct configuration:
   ```javascript
   export default {
     plugins: {
       '@tailwindcss/postcss': {},
       autoprefixer: {},
     },
   }
   ```

3. Restart the dev server:
   ```bash
   npm run dev
   ```

---

### Issue: Module Not Found Errors

**Error:** `Cannot find module 'three'` or similar

**Solution:**
Install all dependencies:
```bash
npm install
```

Ensure these key packages are installed:
- `three`
- `@react-three/fiber`
- `@react-three/drei`
- `framer-motion`
- `katex`
- `react-katex`
- `mathjs`
- `react-router-dom`
- `@tailwindcss/postcss`

---

### Issue: Blank White Screen

**Possible Causes:**
1. JavaScript error (check browser console)
2. Missing imports
3. Component rendering error

**Solution:**
1. Open browser developer tools (F12)
2. Check Console tab for errors
3. Check Network tab for failed requests
4. Look for specific error messages

Common fixes:
- Clear browser cache and refresh (Ctrl+Shift+R / Cmd+Shift+R)
- Delete `node_modules` and reinstall: `rm -rf node_modules && npm install`
- Check that all imports are correct

---

### Issue: 3D Scene Not Rendering

**Symptoms:** Black or empty canvas where 3D visualization should be

**Solution:**

1. **Check WebGL support:**
   - Visit: https://get.webgl.org/
   - Ensure WebGL is enabled in your browser

2. **Check Three.js errors:**
   - Open browser console
   - Look for Three.js or WebGL errors

3. **Update graphics drivers:**
   - Outdated GPU drivers can cause rendering issues

4. **Try different browser:**
   - Chrome/Edge usually have best WebGL support

---

### Issue: Math Formulas Not Displaying

**Symptoms:** Raw LaTeX code visible instead of rendered formulas

**Solution:**

1. **Check KaTeX CSS import:**
   Ensure `index.css` or component has:
   ```javascript
   import 'katex/dist/katex.min.css';
   ```

2. **Reinstall KaTeX:**
   ```bash
   npm install katex react-katex
   ```

3. **Check for LaTeX syntax errors:**
   - Use online KaTeX editor to test: https://katex.org/
   - Escape special characters properly

---

### Issue: Sliders Not Responding

**Symptoms:** Moving sliders doesn't update visualization

**Solution:**

1. **Check state management:**
   ```jsx
   const [value, setValue] = useState(0);

   <Slider
     value={value}          // Must be controlled
     onChange={setValue}    // Handler must update state
     min={0}
     max={100}
   />
   ```

2. **Check for console errors**

3. **Verify props are passed correctly**

---

### Issue: Navigation/Routing Not Working

**Symptoms:** Clicking links doesn't change page or gives 404

**Solution:**

1. **Check React Router setup in App.jsx:**
   - Ensure `<BrowserRouter>` wraps entire app
   - Routes are properly defined

2. **Use Link component, not anchor tags:**
   ```jsx
   import { Link } from 'react-router-dom';

   <Link to="/module/rotation-matrix">Go to module</Link>
   ```

3. **For development server:**
   - Vite handles routing automatically
   - Just refresh if needed

---

### Issue: Slow Performance / Low FPS

**Symptoms:** 3D scenes are choppy or laggy

**Solution:**

1. **Reduce complexity:**
   - Lower geometry resolution
   - Use simpler materials
   - Reduce number of objects

2. **Enable damping:**
   ```jsx
   <OrbitControls enableDamping dampingFactor={0.05} />
   ```

3. **Use React.memo for expensive components:**
   ```jsx
   const Scene3D = React.memo(({ param }) => {
     // ... scene code
   });
   ```

4. **Use useMemo for calculations:**
   ```jsx
   const matrix = useMemo(
     () => expensiveCalculation(params),
     [params]
   );
   ```

---

### Issue: Hot Module Replacement (HMR) Not Working

**Symptoms:** Changes to code don't update in browser

**Solution:**

1. **Manual refresh:** Press F5 or Cmd+R

2. **Restart dev server:**
   ```bash
   # Stop server (Ctrl+C)
   npm run dev
   ```

3. **Clear Vite cache:**
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

---

### Issue: Port 5173 Already in Use

**Error:** `Port 5173 is already in use`

**Solution:**

1. **Kill existing process:**
   ```bash
   # Find process using port 5173
   lsof -i :5173

   # Kill it
   kill -9 <PID>
   ```

2. **Or use different port:**
   Edit `vite.config.js`:
   ```javascript
   export default {
     server: {
       port: 3000  // Use different port
     }
   }
   ```

---

### Issue: Build Errors

**Error during:** `npm run build`

**Solution:**

1. **Check for TypeScript errors** (if using TS)

2. **Verify all imports:**
   - No unused imports
   - All paths correct

3. **Check for dynamic imports issues**

4. **Build with verbose output:**
   ```bash
   npm run build -- --debug
   ```

---

### Issue: CSS Not Applying / Tailwind Classes Not Working

**Solution:**

1. **Verify Tailwind is configured:**
   - Check `tailwind.config.js` exists
   - Check `postcss.config.js` has correct plugins
   - Check `index.css` has Tailwind directives:
     ```css
     @tailwind base;
     @tailwind components;
     @tailwind utilities;
     ```

2. **Purge issue:**
   Ensure `content` in `tailwind.config.js` includes your files:
   ```javascript
   content: [
     "./index.html",
     "./src/**/*.{js,ts,jsx,tsx}",
   ]
   ```

3. **Clear cache and rebuild:**
   ```bash
   rm -rf node_modules/.vite
   npm run dev
   ```

---

### Issue: Module ID Mismatch

**Symptoms:** Clicking module card shows wrong module or 404

**Solution:**

1. **Check route in App.jsx matches module ID in modules.json:**
   ```jsx
   // App.jsx
   <Route path="/module/rotation-matrix" element={<RotationMatrixModule />} />

   // modules.json
   { "id": "rotation-matrix", ... }
   ```

2. **Check Link paths in Home.jsx:**
   ```jsx
   <Link to={`/module/${module.id}`}>
   ```

---

### Issue: Math Calculations Wrong

**Solution:**

1. **Check angle units:**
   - Most math functions expect radians
   - Use `deg2rad()` to convert degrees

2. **Verify matrix operations:**
   - Use math.js properly
   - Check matrix dimensions

3. **Test utilities independently:**
   ```javascript
   import { rotationX } from './utils/mathUtils';
   console.log(rotationX(Math.PI/2));  // Should be valid rotation
   ```

---

## Browser Compatibility

### Recommended Browsers
- ✅ Chrome/Chromium 90+
- ✅ Firefox 88+
- ✅ Safari 14+
- ✅ Edge 90+

### Known Issues
- **Safari < 14:** WebGL issues
- **Mobile browsers:** Touch controls may need adjustment
- **IE11:** Not supported (use modern browser)

---

## Development Tips

### Clear Everything and Start Fresh
```bash
# Nuclear option - use if everything is broken
rm -rf node_modules
rm -rf node_modules/.vite
rm package-lock.json
npm install
npm run dev
```

### Check What's Running
```bash
# See all node processes
ps aux | grep node

# See what's on port 5173
lsof -i :5173
```

### Inspect Build Output
```bash
npm run build
# Check dist/ folder
ls -la dist/
```

---

## Getting Help

If you're still stuck after trying these solutions:

1. **Check browser console** - Most errors show here
2. **Read error messages carefully** - They usually point to the problem
3. **Check documentation:**
   - [README.md](README.md)
   - [GETTING_STARTED.md](GETTING_STARTED.md)
   - [QUICK_REFERENCE.md](QUICK_REFERENCE.md)
4. **Search error message** online (Stack Overflow, GitHub Issues)
5. **Check package versions** - Ensure compatibility

---

## Reporting Bugs

When reporting issues, include:

1. **Error message** (full text)
2. **Browser console output**
3. **Steps to reproduce**
4. **Expected vs actual behavior**
5. **Environment info:**
   - Node version: `node --version`
   - npm version: `npm --version`
   - OS: macOS/Windows/Linux
   - Browser: Chrome/Firefox/Safari with version

---

**Last Updated:** November 1, 2025

*Most issues can be solved by checking the browser console and ensuring all dependencies are correctly installed!*
