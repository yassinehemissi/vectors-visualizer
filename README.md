![logo](public/logo.png)
# Vector Visualizer

An interactive tool for visualizing 2D and 3D vectors and their dot product projections.


*Fully vibe-coded, experimenting with an Opus plan on MiniMax M2.7 via Cline; Opus was used for planning to estimate the full MiniMax execution cost. check /vibe*

## Introduction

The Vector Visualizer is a web application that allows users to draw and manipulate 2D and 3D vectors on a coordinate plane. The app provides a visual representation of dot product operations, showing how one vector projects onto another. Users can interactively explore vector mathematics through an intuitive interface with real-time visualization.

## Architecture

```
src/
├── app.tsx              # Main application component
├── app.css              # Application styles
├── index.css            # Global reset styles
├── main.tsx             # Entry point
├── math/
│   ├── vector.ts        # Vector2D/Vector3D types and operations
│   └── projection.ts    # Dot product and projection calculations
├── rendering/
│   ├── grid.ts          # Grid and axes drawing utilities
│   ├── vectors.ts       # Vector arrow and projection drawing
│   ├── projection.ts     # Projection visualization rendering
│   └── camera3d.ts      # 3D to 2D projection (perspective)
├── hooks/
│   ├── useCanvas.ts     # Canvas setup and resize handling
│   └── usePanZoom.ts    # Pan and zoom interactions
└── components/
    ├── Canvas.tsx       # Main rendering canvas component
    └── ControlPanel.tsx  # Vector input and controls UI
```

### Component Hierarchy

- **App**: Root component managing state (mode, vectors, projection results)
- **Canvas**: Handles all rendering via HTML5 Canvas API, mouse interactions
- **ControlPanel**: Floating UI panel with vector inputs, mode toggle, results display

### Data Flow

1. User inputs vector coordinates in ControlPanel
2. App state updates via callbacks
3. Canvas re-renders when state changes
4. Clicking "Calculate Dot Product" computes projections
5. Projection visualization draws projections, perpendiculars, triangles

## Tech Stack

- **Framework**: Preact (lightweight React alternative)
- **Language**: TypeScript
- **Build Tool**: Vite
- **Rendering**: HTML5 Canvas API
- **Styling**: Custom CSS (no external libraries)
- **Dependencies**: None (besides Preact and dev tooling)

### Key Technical Decisions

- **Pure Canvas API**: No heavy 3D libraries - uses manual rotation matrix for 3D projection
- **State Management**: React hooks (useState) - sufficient for this scope
- **Responsive**: CSS flexbox layout adapts to mobile (stacked layout)
