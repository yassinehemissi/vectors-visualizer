import { useRef, useState, useCallback } from 'preact/hooks';
import { createViewTransform } from '../rendering/grid';
import type { ViewTransform } from '../rendering/grid';

export function usePanZoom() {
  const [transform, setTransform] = useState<ViewTransform>(createViewTransform());
  const isDragging = useRef(false);
  const lastPos = useRef({ x: 0, y: 0 });

  const handleWheel = useCallback((e: WheelEvent) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 0.9 : 1.1;
    setTransform(prev => ({ ...prev, zoom: Math.max(5, Math.min(200, prev.zoom * delta)) }));
  }, []);

  const handleMouseDown = useCallback((e: MouseEvent) => {
    isDragging.current = true;
    lastPos.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging.current) return;
    const dx = e.clientX - lastPos.current.x;
    const dy = e.clientY - lastPos.current.y;
    setTransform(prev => ({ ...prev, offsetX: prev.offsetX + dx, offsetY: prev.offsetY + dy }));
    lastPos.current = { x: e.clientX, y: e.clientY };
  }, []);

  const handleMouseUp = useCallback(() => {
    isDragging.current = false;
  }, []);

  const resetView = useCallback(() => {
    setTransform(createViewTransform());
  }, []);

  return { transform, setTransform, handleWheel, handleMouseDown, handleMouseMove, handleMouseUp, resetView };
}
