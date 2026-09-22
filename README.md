# Mechanics & Mechanisms — Interactive Learning Web System

> 《机械与机构可视化交互教学网页系统》— bilingual (English / 中文) 3D interactive learning site for a Mechanics & Mechanisms course.

An interactive visualization learning system for understanding **Mechanics & Mechanisms** concepts through 3D graphics, animations, interactive quizzes, and real-time mathematical displays.

## Features

- **10 learning modules** — Rotation Matrix, Euler Angles, Axis-Angle, Quaternion/SLERP, Homogeneous Transform, DH Parameters, Forward/Inverse Kinematics, Jacobian, Dynamics
- **Bilingual UI** — one-click 中/EN toggle; all content, quizzes, and UI strings localized
- **Interactive quizzes** — every module ends with a real multiple-choice quiz with instant feedback and explanations
- **Progress tracking** — visited modules and passed quizzes are stored in `localStorage` and shown on the home page
- **Learning path** — modules are ordered as a guided path with "next module" links
- **Route-level code splitting** — each module lazy-loads; Three.js / React / math libs are split into separate chunks

## Getting Started

Requires Node.js ≥ 18.

```bash
npm install
npm run dev      # http://localhost:5173
```

Quality gates:

```bash
npm run typecheck   # strict TypeScript (tsc -b)
npm run lint        # eslint
npm run build       # production build → dist/
npm run preview     # preview the production build
```

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + TypeScript + Vite |
| 3D | Three.js + @react-three/fiber + @react-three/drei |
| Styling | Tailwind CSS |
| Animation | framer-motion |
| Math display | KaTeX (react-katex) |
| Math compute | mathjs + `src/utils/mathUtils.ts` |
| Routing | react-router-dom 7 |
| State | React contexts (`LanguageContext`, `ProgressContext`) |

## Project Structure

```
src/
├── data/
│   ├── modules.ts      # Single source of truth: module registry (id, order,
│   │                   # titles, descriptions, concepts, linked modules, lazy loaders)
│   └── quizzes.ts      # Bilingual quiz question bank keyed by module id
├── contexts/
│   ├── LanguageContext.tsx   # language state + t() / L() helpers
│   └── ProgressContext.tsx   # visited / quiz-passed progress in localStorage
├── components/
│   ├── layout/         # Navigation, ModuleLayout (4-zone module shell)
│   ├── shared/         # SceneCanvas, QuizCard, Slider, Button, ConceptCard,
│   │                   # MathDisplay, CoordinateAxes, RobotArm2R
│   └── modules/        # One .tsx per learning module
├── pages/              # Home, AllModules, About
├── utils/mathUtils.ts  # Typed matrix / quaternion / DH / kinematics helpers
├── App.tsx             # Routes generated from the module registry
└── main.tsx
```

### Adding a new module

1. Create `src/components/modules/MyModule.tsx` using `ModuleLayout` + `SceneCanvas`.
2. Add its bilingual metadata + `loader: () => import(...)` to `src/data/modules.ts` — routing, navigation, home-page cards, and the learning path all pick it up automatically.
3. Add quiz questions to `src/data/quizzes.ts` under the same module id.

## Deployment

Static site — `npm run build` and host `dist/` on Vercel, Netlify, GitHub Pages, or any static host. SPA route fallback (all paths → `index.html`) must be configured.

## Troubleshooting

- **Blank 3D canvas / WebGL error** — update the browser or enable hardware acceleration.
- **`npm run build` fails on types** — run `npm run typecheck` for the detailed errors.
- **Tailwind styles missing** — make sure `tailwind.config.js` `content` includes `./src/**/*.{ts,tsx}`.

---

*Understanding through visualization* — built for mechanics & mechanisms learners.
