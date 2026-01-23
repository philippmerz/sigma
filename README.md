# Sigma — Argument Navigator

A minimalist, focused interface for navigating complex logical chains and debate trees.

## Overview

The core objective is to visualize complex logical chains without overwhelming the user. Unlike traditional "infinite scroll" feeds, this interface enforces focus on a **single atomic argument** while maintaining awareness of its immediate context (parent premise and child counter-arguments).

## Views

### The Logic Reel (Default)

A **Vertical 3D Carousel** that mimics the tactile feeling of an iOS date picker or combination lock.

- **Focus Node (Center)**: Current argument at 100% opacity, large typography
- **Context Node (Top)**: Parent argument at 40% opacity, scaled down, tilted on Z-axis
- **Preview Node (Bottom)**: Highest-ranked counter-argument, faded and scaled

### Graph View

A **DAG (Directed Acyclic Graph)** visualization showing the entire argument tree structure. Click any node to focus it; double-click to switch back to Reel view centered on that argument.

## Navigation

| Input | Reel View | Graph View |
|-------|-----------|------------|
| **Scroll Wheel** | Navigate depth (up/down) | Zoom in/out |
| **↑↓ / WASD / HJKL** | Navigate depth | — |
| **←→** | Cycle siblings | — |
| **G** | Switch to Graph | Switch to Reel |
| **Esc** | — | Switch to Reel |
| **Click node** | — | Focus that argument |
| **Double-click** | — | Focus & switch to Reel |

## Architecture

```
src/
├── types/           # Pure TypeScript types (no behavior)
│   ├── argument.ts  # Argument, Citation, VoteBreakdown
│   ├── navigation.ts# NavigationPosition, TransitionState
│   ├── ui.ts        # ModalType, Toast, ViewMode
│   └── graph.ts     # GraphNode, GraphEdge, GraphLayout
│
├── lib/             # Pure utility functions
│   ├── argument-utils.ts   # Score calculation, sorting, formatting
│   ├── navigation-utils.ts # Position calculations
│   ├── visual-utils.ts     # CSS transform calculations
│   └── graph-utils.ts      # DAG layout algorithms
│
├── data/            # Data layer
│   ├── mock-arguments.ts   # Sample debate tree
│   └── api.ts              # Async data fetching interface
│
├── store/           # Zustand state management
│   ├── navigation-store.ts # Tree position, history
│   └── ui-store.ts         # Modals, toasts, view state
│
├── hooks/           # React hooks
│   ├── use-keyboard-navigation.ts
│   ├── use-wheel-navigation.ts
│   ├── use-swipe-navigation.ts
│   ├── use-chevron-state.ts
│   └── use-initial-load.ts
│
└── components/
    ├── reel/        # 3D Carousel
    │   ├── LogicReel.tsx
    │   ├── ReelSlot.tsx
    │   └── ArgumentCard.tsx
    │
    ├── graph/       # DAG Visualization
    │   ├── GraphView.tsx
    │   └── ArgumentNode.tsx
    │
    ├── hud/         # Heads-Up Display overlays
    │   ├── ViewToggle.tsx
    │   ├── VotePill.tsx
    │   ├── ActionBar.tsx
    │   ├── NavigationChevrons.tsx
    │   └── KeyboardShortcutsHelp.tsx
    │
    └── common/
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
- **React Flow** — Graph visualization
- **TailwindCSS** — Utility-first styling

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
