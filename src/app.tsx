import { useState } from 'preact/hooks';
import type { Vector2D, Vector3D } from './math/vector';
import type { ProjectionResult } from './math/projection';
import { calculateProjection2D, calculateProjection3D } from './math/projection';
import { Canvas } from './components/Canvas';
import { ControlPanel } from './components/ControlPanel';
import './app.css';

export function App() {
  const [mode, setMode] = useState<'2d' | '3d'>('2d');
  const [vectorA, setVectorA] = useState<Vector2D | Vector3D>({ x: 3, y: 2 });
  const [vectorB, setVectorB] = useState<Vector2D | Vector3D>({ x: 1, y: 4 });
  const [projectionResult, setProjectionResult] = useState<ProjectionResult | null>(null);

  const handleModeChange = (newMode: '2d' | '3d') => {
    setMode(newMode);
    setProjectionResult(null);
    
    if (newMode === '3d') {
      setVectorA({ x: 2, y: 3, z: 1 });
      setVectorB({ x: 1, y: 1, z: 2 });
    } else {
      setVectorA({ x: 3, y: 2 });
      setVectorB({ x: 1, y: 4 });
    }
  };

  const handleDotProduct = () => {
    if (mode === '2d') {
      const result = calculateProjection2D(vectorA as Vector2D, vectorB as Vector2D);
      setProjectionResult(result);
    } else {
      const result = calculateProjection3D(vectorA as Vector3D, vectorB as Vector3D);
      setProjectionResult(result);
    }
  };

  const handleClear = () => {
    setProjectionResult(null);
  };

  return (
    <div className="app">
      <Canvas
        mode={mode}
        vectorA={vectorA}
        vectorB={vectorB}
        projectionResult={projectionResult}
      />
      <ControlPanel
        mode={mode}
        onModeChange={handleModeChange}
        vectorA={vectorA}
        vectorB={vectorB}
        onVectorAChange={setVectorA}
        onVectorBChange={setVectorB}
        projectionResult={projectionResult}
        onDotProduct={handleDotProduct}
        onClear={handleClear}
      />
    </div>
  );
}
