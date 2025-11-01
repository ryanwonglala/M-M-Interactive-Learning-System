# Setup Notes

## Tailwind CSS Version

This project uses **Tailwind CSS v3.4.1** (not v4).

### Why v3 instead of v4?

Tailwind CSS v4 was released recently but has breaking changes:
- Different CSS syntax (no `@tailwind` directives)
- Requires `@tailwindcss/postcss` instead of `tailwindcss` plugin
- Migration requires rewriting all CSS files

For stability and compatibility, we're using v3.4.1 which is:
- ✅ Stable and well-tested
- ✅ Widely documented
- ✅ Compatible with all our dependencies
- ✅ Supports all features we need

### Configuration

The project is configured with:

1. **tailwind.config.js** - Theme configuration
   ```javascript
   export default {
     content: [
       "./index.html",
       "./src/**/*.{js,ts,jsx,tsx}",
     ],
     theme: {
       extend: {
         colors: {
           'engineering-dark': '#0a0e27',
           'engineering-blue': '#1a2332',
           // ... more colors
         }
       }
     }
   }
   ```

2. **postcss.config.js** - PostCSS plugins
   ```javascript
   export default {
     plugins: {
       tailwindcss: {},      // Tailwind v3 plugin
       autoprefixer: {},
     },
   }
   ```

3. **src/index.css** - CSS imports
   ```css
   @tailwind base;
   @tailwind components;
   @tailwind utilities;
   ```

## Dependencies Installed

### Core
- `react@18` - UI framework
- `react-dom@18` - React DOM renderer
- `react-router-dom@6` - Routing

### 3D Graphics
- `three` - 3D graphics library
- `@react-three/fiber` - React renderer for Three.js
- `@react-three/drei` - Useful helpers for R3F

### Styling & Animation
- `tailwindcss@3.4.1` - Utility-first CSS
- `autoprefixer` - CSS vendor prefixing
- `framer-motion` - Animation library

### Math & Science
- `mathjs` - Mathematical operations
- `katex` - LaTeX math rendering
- `react-katex` - React wrapper for KaTeX

### Development
- `vite` - Build tool and dev server
- `@vitejs/plugin-react` - React support for Vite
- `eslint` - Code linting

## Verified Working Setup

As of November 1, 2025:

```json
{
  "dependencies": {
    "@react-three/drei": "^9.x",
    "@react-three/fiber": "^8.x",
    "framer-motion": "^11.x",
    "katex": "^0.16.x",
    "mathjs": "^13.x",
    "react": "^18.3.x",
    "react-dom": "^18.3.x",
    "react-katex": "^3.x",
    "react-router-dom": "^6.x",
    "three": "^0.169.x"
  },
  "devDependencies": {
    "@vitejs/plugin-react": "^4.x",
    "autoprefixer": "^10.x",
    "eslint": "^9.x",
    "postcss": "^8.x",
    "tailwindcss": "^3.4.1",
    "vite": "^7.x"
  }
}
```

## Fresh Install Instructions

If you're setting up on a new machine:

```bash
# Clone or copy the project
cd mechanics-mechanisms

# Install all dependencies
npm install

# Start development server
npm run dev

# Open browser to http://localhost:5173
```

## Common Issues

### Issue: "Cannot find module 'tailwindcss'"
**Solution:** Run `npm install`

### Issue: PostCSS errors about @tailwind directives
**Solution:** Ensure you're using Tailwind v3, not v4:
```bash
npm uninstall @tailwindcss/postcss
npm install -D tailwindcss@3.4.1
```

### Issue: Styles not applying
**Solution:**
1. Check `tailwind.config.js` content paths include your files
2. Ensure `postcss.config.js` has `tailwindcss: {}`
3. Clear cache: `rm -rf node_modules/.vite && npm run dev`

## Upgrade Path to v4 (Future)

When you're ready to upgrade to Tailwind v4:

1. Read migration guide: https://tailwindcss.com/docs/upgrade-guide
2. Update dependencies
3. Replace `@tailwind` directives with `@import`
4. Update PostCSS config to use `@tailwindcss/postcss`
5. Test thoroughly

For now, v3 works perfectly for this educational project.

---

**Last Updated:** November 1, 2025
**Tailwind Version:** 3.4.1
**Status:** ✅ Stable and Working
