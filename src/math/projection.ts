import type { Vector2D, Vector3D } from './vector';
import { dot2D, dot3D, project2D, project3D, magnitude2D, magnitude3D } from './vector';

export interface ProjectionResult {
  dotProduct: number;
  projAOnB: { vector: Vector2D | Vector3D; scalar: number; magnitude: number };
  projBOnA: { vector: Vector2D | Vector3D; scalar: number; magnitude: number };
}

export function calculateProjection2D(a: Vector2D, b: Vector2D): ProjectionResult {
  const dotProduct = dot2D(a, b);
  const projAOnB = project2D(a, b);
  const projBOnA = project2D(b, a);
  return {
    dotProduct,
    projAOnB: { vector: projAOnB.vector, scalar: projAOnB.scalar, magnitude: magnitude2D(projAOnB.vector) },
    projBOnA: { vector: projBOnA.vector, scalar: projBOnA.scalar, magnitude: magnitude2D(projBOnA.vector) },
  };
}

export function calculateProjection3D(a: Vector3D, b: Vector3D): ProjectionResult {
  const dotProduct = dot3D(a, b);
  const projAOnB = project3D(a, b);
  const projBOnA = project3D(b, a);
  return {
    dotProduct,
    projAOnB: { vector: projAOnB.vector, scalar: projAOnB.scalar, magnitude: magnitude3D(projAOnB.vector) },
    projBOnA: { vector: projBOnA.vector, scalar: projBOnA.scalar, magnitude: magnitude3D(projBOnA.vector) },
  };
}
