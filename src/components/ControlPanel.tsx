import type { Vector2D, Vector3D } from '../math/vector';
import type { ProjectionResult } from '../math/projection';

interface ControlPanelProps {
  mode: '2d' | '3d';
  onModeChange: (mode: '2d' | '3d') => void;
  vectorA: Vector2D | Vector3D;
  vectorB: Vector2D | Vector3D;
  onVectorAChange: (v: Vector2D | Vector3D) => void;
  onVectorBChange: (v: Vector2D | Vector3D) => void;
  projectionResult: ProjectionResult | null;
  onDotProduct: () => void;
  onClear: () => void;
}

export function ControlPanel({
  mode,
  onModeChange,
  vectorA,
  vectorB,
  onVectorAChange,
  onVectorBChange,
  projectionResult,
  onDotProduct,
  onClear,
}: ControlPanelProps) {
  const is3D = mode === '3d';

  const handleAChange = (axis: 'x' | 'y' | 'z', value: string) => {
    const num = parseFloat(value) || 0;
    if (is3D) {
      const v = vectorA as Vector3D;
      onVectorAChange({ ...v, [axis]: num });
    } else {
      if (axis === 'z') return;
      const v = vectorA as Vector2D;
      onVectorAChange({ x: axis === 'x' ? num : v.x, y: axis === 'y' ? num : v.y });
    }
  };

  const handleBChange = (axis: 'x' | 'y' | 'z', value: string) => {
    const num = parseFloat(value) || 0;
    if (is3D) {
      const v = vectorB as Vector3D;
      onVectorBChange({ ...v, [axis]: num });
    } else {
      if (axis === 'z') return;
      const v = vectorB as Vector2D;
      onVectorBChange({ x: axis === 'x' ? num : v.x, y: axis === 'y' ? num : v.y });
    }
  };

  const getA = (axis: 'x' | 'y' | 'z'): number => {
    if (is3D) {
      const v = vectorA as Vector3D;
      return axis === 'x' ? v.x : axis === 'y' ? v.y : v.z;
    }
    const v2 = vectorA as Vector2D;
    return axis === 'x' ? v2.x : v2.y;
  };

  const getB = (axis: 'x' | 'y' | 'z'): number => {
    if (is3D) {
      const v = vectorB as Vector3D;
      return axis === 'x' ? v.x : axis === 'y' ? v.y : v.z;
    }
    const v2 = vectorB as Vector2D;
    return axis === 'x' ? v2.x : v2.y;
  };

  return (
    <div className="control-panel">
      <div className="panel-section">
        <h3>Mode</h3>
        <div className="mode-toggle">
          <button className={mode === '2d' ? 'active' : ''} onClick={() => onModeChange('2d')}>2D</button>
          <button className={mode === '3d' ? 'active' : ''} onClick={() => onModeChange('3d')}>3D</button>
        </div>
        <p className="mode-hint">{is3D ? 'Drag to rotate view' : 'Scroll to zoom, drag to pan'}</p>
      </div>

      <div className="panel-section">
        <h3 style={{ color: '#3B82F6' }}>Vector A</h3>
        <div className="vector-inputs">
          <label>X: <input type="number" value={getA('x')} onChange={(e) => handleAChange('x', (e.target as HTMLInputElement).value)} /></label>
          <label>Y: <input type="number" value={getA('y')} onChange={(e) => handleAChange('y', (e.target as HTMLInputElement).value)} /></label>
          {is3D && <label>Z: <input type="number" value={(vectorA as Vector3D).z} onChange={(e) => handleAChange('z', (e.target as HTMLInputElement).value)} /></label>}
        </div>
      </div>

      <div className="panel-section">
        <h3 style={{ color: '#EF4444' }}>Vector B</h3>
        <div className="vector-inputs">
          <label>X: <input type="number" value={getB('x')} onChange={(e) => handleBChange('x', (e.target as HTMLInputElement).value)} /></label>
          <label>Y: <input type="number" value={getB('y')} onChange={(e) => handleBChange('y', (e.target as HTMLInputElement).value)} /></label>
          {is3D && <label>Z: <input type="number" value={(vectorB as Vector3D).z} onChange={(e) => handleBChange('z', (e.target as HTMLInputElement).value)} /></label>}
        </div>
      </div>

      <div className="panel-section buttons">
        <button className="btn-primary" onClick={onDotProduct}>Calculate Dot Product</button>
        <button className="btn-secondary" onClick={onClear}>Clear</button>
      </div>

      {projectionResult && (
        <div className="panel-section results">
          <h3>Results</h3>
          <div className="result-item">
            <span className="result-label">A · B =</span>
            <span className="result-value">{projectionResult.dotProduct.toFixed(3)}</span>
          </div>
          <div className="result-divider"></div>
          <div className="result-item proj">
            <span className="result-label" style={{ color: '#06B6D4' }}>proj_B(A):</span>
            <span className="result-value">scalar = {projectionResult.projAOnB.scalar.toFixed(3)}<br/>|v| = {projectionResult.projAOnB.magnitude.toFixed(3)}</span>
          </div>
          <div className="result-item proj">
            <span className="result-label" style={{ color: '#F97316' }}>proj_A(B):</span>
            <span className="result-value">scalar = {projectionResult.projBOnA.scalar.toFixed(3)}<br/>|v| = {projectionResult.projBOnA.magnitude.toFixed(3)}</span>
          </div>
        </div>
      )}

      <div className="panel-section legend">
        <h3>Legend</h3>
        <div className="legend-item"><span className="legend-color" style={{ background: '#3B82F6' }}></span><span>Vector A</span></div>
        <div className="legend-item"><span className="legend-color" style={{ background: '#EF4444' }}></span><span>Vector B</span></div>
        <div className="legend-item"><span className="legend-color" style={{ background: '#06B6D4' }}></span><span>proj A on B</span></div>
        <div className="legend-item"><span className="legend-color" style={{ background: '#F97316' }}></span><span>proj B on A</span></div>
      </div>
    </div>
  );
}
