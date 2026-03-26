import type { Vector3D } from '../math/vector';

export interface Camera3D {
  rotationX: number;
  rotationY: number;
  fov: number;
  scale: number;
}

export function createCamera(): Camera3D {
  return { rotationX: -0.5, rotationY: 0.6, fov: 500, scale: 50 };
}

export function rotatePoint(point: Vector3D, cam: Camera3D): Vector3D {
  const cosY = Math.cos(cam.rotationY);
  const sinY = Math.sin(cam.rotationY);
  const x = point.x * cosY - point.z * sinY;
  const z = point.y * Math.sin(cam.rotationX) * sinY + point.x * Math.sin(cam.rotationY) + point.z * cosY;
  const y = point.y * Math.cos(cam.rotationX) - z * Math.sin(cam.rotationX);
  return { x, y, z };
}

export function project3DTo2D(point: Vector3D, cam: Camera3D): { x: number; y: number; z: number } {
  const rotated = rotatePoint(point, cam);
  const depth = cam.fov + rotated.z;
  const factor = cam.fov / depth;
  return { x: rotated.x * factor * cam.scale, y: rotated.y * factor * cam.scale, z: depth };
}

export function getAxisPoints(_cam: Camera3D, length: number = 2) {
  return {
    x: { start: { x: 0, y: 0, z: 0 }, end: { x: length, y: 0, z: 0 } },
    y: { start: { x: 0, y: 0, z: 0 }, end: { x: 0, y: length, z: 0 } },
    z: { start: { x: 0, y: 0, z: 0 }, end: { x: 0, y: 0, z: length } },
  };
}
