# Consensus — Argument Navigator

A minimalist, focused interface for navigating complex logical chains and debate trees.

## Overview

The core objective is to visualize complex logical chains without overwhelming the user. Unlike traditional "infinite scroll" feeds, this interface enforces focus on a **single atomic argument** while maintaining awareness of its immediate context (parent premise and child counter-arguments).

## The Logic Reel

The primary interface is a **Vertical 3D Carousel** that mimics the tactile feeling of an iOS date picker or combination lock.

### Visual States

- **Focus Node (Center)**: Current argument at 100% opacity, large typography
- **Context Node (Top)**: Parent argument at 40% opacity, scaled down, tilted on Z-axis
- **Preview Node (Bottom)**: Highest-ranked counter-argument, faded and scaled

### Navigation

| Axis | Action | Behavior |
|------|--------|----------|
| **Y (Vertical)** | ↑↓ or Scroll | Navigate depth — move between parent/child arguments |
| **X (Horizontal)** | ←→ or Swipe | Navigate breadth — cycle through sibling counter-arguments |

## Architecture

```
src/
├── types/           # Pure TypeScript types (no behavior)
│   ├── argument.ts  # Argument, Citation, VoteBreakdown
│   ├── navigation.ts# NavigationPosition, TransitionState
│   └── ui.ts        # ModalType, Toast, NodeVisuals
│
├── lib/             # Pure utility functions
│   ├── argument-utils.ts   # Score calculation, sorting, formatting
│   ├── navigation-utils.ts # Position calculations
│   └── visual-utils.ts     # CSS transform calculations
│
├── data/            # Data layer
│   ├── mock-arguments.ts   # Sample debate tree
│   └── api.ts              # Async data fetching interface
│
├── store/           # Zustand state management
│   ├── navigation-store.ts # Tree position, history
│   └── ui-store.ts         # Modals, toasts, keyboard state
│
├── hooks/           # React hooks
│   ├── use-keyboard-navigation.ts
│   ├── use-swipe-navigation.ts
│   ├── use-chevron-state.ts
│   └── use-initial-load.ts
│
└── components/
    ├── reel/        # 3D Carousel
    │   ├── LogicReel.tsx    # Main container with perspective
    │   ├── ReelSlot.tsx     # Positioned slot (context/focus/preview)
    │   └── ArgumentCard.tsx # Styled argument display
    │
    ├── hud/         # Heads-Up Display overlays
    │   ├── VotePill.tsx         # Score with expandable breakdown
    │   ├── ActionBar.tsx        # Merge, cite, reply actions
    │   ├── NavigationChevrons.tsx
    │   ├── VerticalNavHints.tsx
    │   ├── BreadcrumbTrail.tsx
    │   ├── ToastContainer.tsx
    │   └── KeyboardShortcutsHelp.tsx
    │
    └── common/      # Shared UI
        ├── LoadingSpinner.tsx
        └── LoadingScreen.tsx
```

## Design Principles

### Functional Style
- **Pure functions**: All logic in `/lib` is side-effect free
- **Single responsibility**: Each function/component does one thing
- **Data ≠ Logic**: Types contain no behavior, functions operate on data

### UI/UX
- **Minimalist**: Only essential controls visible
- **High contrast**: Dark theme, color highlights for salience
- **Snappy**: Spring physics for responsive feel
- **Focused**: One argument at a time, no infinite scroll

## Tech Stack

- **React 18** + TypeScript (strict mode)
- **Vite** — Fast build tool
- **Zustand** — Lightweight state management
- **Framer Motion** — Smooth 3D animations and gestures
- **TailwindCSS** — Utility-first styling

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| `↑` `W` `K` | Go to parent argument |
| `↓` `S` `J` | Go to counter-argument |
| `←` `A` `H` | Previous sibling |
| `→` `D` `L` | Next sibling |
| `?` | Toggle help |

## Getting Started

```bash
npm install
npm run dev
```

## Status Indicators

| Color | Meaning |
|-------|---------|
| 🟡 Gold/Amber | Community Accepted / Official |
| ⚪ Gray | Contested / Under Debate |
| 🔴 Red | Flagged (Fallacy/Spam) |
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
