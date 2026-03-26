import { useEffect, useRef, useCallback } from 'preact/hooks';
import type { Vector2D, Vector3D } from '../math/vector';
import type { ProjectionResult } from '../math/projection';
import { drawGrid, drawAxes, createViewTransform } from '../rendering/grid';
import type { ViewTransform } from '../rendering/grid';
import { drawVector, drawVector3D } from '../rendering/vectors';
import { drawProjectionVisualization2D, drawProjectionVisualization3D, draw3DAxes, COLORS } from '../rendering/projection';
import { createCamera } from '../rendering/camera3d';
import type { Camera3D } from '../rendering/camera3d';

interface CanvasProps {
  mode: '2d' | '3d';
  vectorA: Vector2D | Vector3D;
  vectorB: Vector2D | Vector3D;
  projectionResult: ProjectionResult | null;
}

export function Canvas({ mode, vectorA, vectorB, projectionResult }: CanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const transformRef = useRef<ViewTransform>(createViewTransform());
  const cameraRef = useRef<Camera3D>(createCamera());
  const isDraggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });

  const is3D = mode === '3d';

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const width = canvas.clientWidth;
    const height = canvas.clientHeight;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    ctx.scale(dpr, dpr);

    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, width, height);

    if (is3D) {
      const camera = cameraRef.current;
      const origin = { x: width / 2, y: height / 2 };

      draw3DAxes(ctx, camera, origin);

      if (projectionResult) {
        drawProjectionVisualization3D(ctx, vectorA as Vector3D, vectorB as Vector3D, projectionResult, camera, origin);
      } else {
        drawVector3D(ctx, vectorA as Vector3D, COLORS.vectorA, camera, origin, 'A', 3);
        drawVector3D(ctx, vectorB as Vector3D, COLORS.vectorB, camera, origin, 'B', 3);
      }
    } else {
      const transform = transformRef.current;

      drawGrid(ctx, width, height, transform);
      drawAxes(ctx, width, height, transform);

      if (projectionResult) {
        drawProjectionVisualization2D(
          ctx,
          vectorA as Vector2D,
          vectorB as Vector2D,
          projectionResult,
          width,
          height,
          transform
        );
      } else {
        drawVector(ctx, vectorA as Vector2D, COLORS.vectorA, width, height, transform, 'A', 3);
        drawVector(ctx, vectorB as Vector2D, COLORS.vectorB, width, height, transform, 'B', 3);
      }
    }
  }, [mode, vectorA, vectorB, projectionResult, is3D]);

  useEffect(() => {
    render();
  }, [render]);

  const handleWheel = useCallback((e: WheelEvent) => {
    if (is3D) return;
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    transformRef.current = {
      ...transformRef.current,
      zoom: Math.max(5, Math.min(200, transformRef.current.zoom * delta)),
    };
    render();
  }, [is3D, render]);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    isDraggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDraggingRef.current) return;

    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;

    if (is3D) {
      cameraRef.current = {
        ...cameraRef.current,
        rotationY: cameraRef.current.rotationY + dx * 0.01,
        rotationX: cameraRef.current.rotationX - dy * 0.01,
      };
    } else {
      transformRef.current = {
        ...transformRef.current,
        offsetX: transformRef.current.offsetX + dx,
        offsetY: transformRef.current.offsetY + dy,
      };
    }

    lastPosRef.current = { x: e.clientX, y: e.clientY };
    render();
  }, [is3D, render]);

  const handleMouseUp = useCallback(() => {
    isDraggingRef.current = false;
  }, []);

  const handleReset = useCallback(() => {
    if (is3D) {
      cameraRef.current = createCamera();
    } else {
      transformRef.current = createViewTransform();
    }
    render();
  }, [is3D, render]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    canvas.addEventListener('wheel', handleWheel, { passive: false });
    canvas.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      canvas.removeEventListener('wheel', handleWheel);
      canvas.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleWheel, handleMouseDown, handleMouseMove, handleMouseUp]);

  return (
    <div className="canvas-container">
      <canvas ref={canvasRef} className="main-canvas" />
      <button className="reset-btn" onClick={handleReset} title="Reset view">
        ⟲
      </button>
    </div>
  );
}
