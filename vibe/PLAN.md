# Vector Visualizer - Implementation Plan

## Architecture Overview

The app will be a full-screen canvas-based application with a floating control panel. Uses HTML5 Canvas for 2D rendering and lightweight 3D projection (no heavy 3D library needed).

## UI Layout

Full-screen canvas with:
- Coordinate grid and labeled axes
- Floating control panel on the right side
- Mode toggle (2D/3D)
- Vector input fields (x, y, z coordinates)
- Calculate Dot Product button
- Results display with projection scalars and magnitudes
- Color-coded legend

## Key Features

1. **Canvas Rendering**
   - Full-screen canvas with coordinate grid and labeled axes
   - Pan and zoom support (mouse drag + scroll wheel)
   - Origin centered, grid lines and axis labels

2. **Vector Input and Drawing**
   - Input fields for Vector A and Vector B
   - Vectors drawn as arrows with distinct colors (blue for A, red for B)
   - Labels at arrow tips showing coordinates

3. **2D/3D Mode Toggle**
   - 2D mode: Standard x-y plane
   - 3D mode: Isometric-style projection with rotation via mouse drag

4. **Dot Product Visualization**
   - Click button to compute and visualize:
     - A dot B scalar value
     - Projection of A onto B (cyan dashed arrow)
     - Projection of B onto A (orange dashed arrow)
     - Projection scalar factor highlighted
     - Right-angle markers at projection feet
     - Semi-transparent shaded triangles

5. **Visual Styling**
   - Vector A: blue arrow
   - Vector B: red arrow
   - Projection of A onto B: cyan dashed
   - Projection of B onto A: orange dashed
   - Right-angle indicator squares

## Implementation Steps

1. Clean up boilerplate Preact template
2. Set up math layer (vector types, dot product, projection formulas)
3. Build canvas rendering (grid, axes, pan/zoom)
4. Build control panel UI (vector inputs, mode toggle, dot product button)
5. Implement vector drawing (arrows with labels)
6. Implement dot product visualization (projections, perpendicular lines, scalars)
7. Add 3D mode (rotation matrix, isometric projection, mouse-drag rotation)
8. Polish (animations, colors, responsive layout)
