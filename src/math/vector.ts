// Vector2D and Vector3D types and operations

export interface Vector2D {
  x: number;
  y: number;
}

export interface Vector3D {
  x: number;
  y: number;
  z: number;
}

export function createVector2D(x: number, y: number): Vector2D {
  return { x, y };
}

export function createVector3D(x: number, y: number, z: number): Vector3D {
  return { x, y, z };
}

// Vector magnitude (length)
export function magnitude2D(v: Vector2D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y);
}

export function magnitude3D(v: Vector3D): number {
  return Math.sqrt(v.x * v.x + v.y * v.y + v.z * v.z);
}

// Dot product
export function dot2D(a: Vector2D, b: Vector2D): number {
  return a.x * b.x + a.y * b.y;
}

export function dot3D(a: Vector3D, b: Vector3D): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

// Scalar multiplication
export function scale2D(v: Vector2D, scalar: number): Vector2D {
  return { x: v.x * scalar, y: v.y * scalar };
}

export function scale3D(v: Vector3D, scalar: number): Vector3D {
  return { x: v.x * scalar, y: v.y * scalar, z: v.z * scalar };
}

// Projection of a onto b: proj_b(a) = (a·b / |b|²) * b
export function project2D(a: Vector2D, b: Vector2D): { vector: Vector2D; scalar: number } {
  const dotProduct = dot2D(a, b);
  const bMagSq = b.x * b.x + b.y * b.y;
  const scalar = bMagSq !== 0 ? dotProduct / bMagSq : 0;
  return { vector: scale2D(b, scalar), scalar };
}

export function project3D(a: Vector3D, b: Vector3D): { vector: Vector3D; scalar: number } {
  const dotProduct = dot3D(a, b);
  const bMagSq = b.x * b.x + b.y * b.y + b.z * b.z;
  const scalar = bMagSq !== 0 ? dotProduct / bMagSq : 0;
  return { vector: scale3D(b, scalar), scalar };
}

// Perpendicular component: a - proj_b(a)
export function perpendicular2D(a: Vector2D, b: Vector2D): Vector2D {
  const proj = project2D(a, b);
  return { x: a.x - proj.vector.x, y: a.y - proj.vector.y };
}

export function perpendicular3D(a: Vector3D, b: Vector3D): Vector3D {
  const proj = project3D(a, b);
  return { x: a.x - proj.vector.x, y: a.y - proj.vector.y, z: a.z - proj.vector.z };
}

// Normalize vector
export function normalize2D(v: Vector2D): Vector2D {
  const mag = magnitude2D(v);
  if (mag === 0) return { x: 0, y: 0 };
  return { x: v.x / mag, y: v.y / mag };
}

export function normalize3D(v: Vector3D): Vector3D {
  const mag = magnitude3D(v);
  if (mag === 0) return { x: 0, y: 0, z: 0 };
  return { x: v.x / mag, y: v.y / mag, z: v.z / mag };
}

// Cross product for 3D (returns perpendicular vector)
export function cross3D(a: Vector3D, b: Vector3D): Vector3D {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

// Add vectors
export function add2D(a: Vector2D, b: Vector2D): Vector2D {
  return { x: a.x + b.x, y: a.y + b.y };
}

export function add3D(a: Vector3D, b: Vector3D): Vector3D {
  return { x: a.x + b.x, y: a.y + b.y, z: a.z + b.z };
}

// Subtract vectors
export function subtract2D(a: Vector2D, b: Vector2D): Vector2D {
  return { x: a.x - b.x, y: a.y - b.y };
}

export function subtract3D(a: Vector3D, b: Vector3D): Vector3D {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

// Convert 3D to 2D for projection
export function vector3Dto2D(v: Vector3D): Vector2D {
  return { x: v.x, y: v.y };
}
