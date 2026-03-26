import type { Vector2D, Vector3D } from '../math/vector';
import type { ProjectionResult } from '../math/projection';
import { worldToScreen } from './grid';
import type { ViewTransform } from './grid';
import { drawDashedVector, drawPerpendicularLine, drawProjectionTriangle, drawVectorLabel, drawScalarLabel, drawVector3D } from './vectors';
import { project3DTo2D } from './camera3d';
import type { Camera3D } from './camera3d';

export const COLORS = {
  vectorA: '#3B82F6',
  vectorB: '#EF4444',
  projAOnB: '#06B6D4',
  projBOnA: '#F97316',
  perpendicular: '#888888',
  text: '#1F2937',
  grid: '#E5E7EB',
};

export function drawProjectionVisualization2D(
  ctx: CanvasRenderingContext2D,
  a: Vector2D,
  b: Vector2D,
  result: ProjectionResult,
  width: number,
  height: number,
  transform: ViewTransform
): void {
  const projAOnB = result.projAOnB.vector as Vector2D;
  const projBOnA = result.projBOnA.vector as Vector2D;

  drawProjectionTriangle(ctx, a, projAOnB, COLORS.projAOnB, width, height, transform);
  drawProjectionTriangle(ctx, b, projBOnA, COLORS.projBOnA, width, height, transform);

  drawDashedVector(ctx, projAOnB, COLORS.projAOnB, width, height, transform, 'proj_A->B');
  drawDashedVector(ctx, projBOnA, COLORS.projBOnA, width, height, transform, 'proj_B->A');

  drawPerpendicularLine(ctx, a, projAOnB, COLORS.perpendicular, width, height, transform);
  drawPerpendicularLine(ctx, b, projBOnA, COLORS.perpendicular, width, height, transform);

  const projAOnBScreen = worldToScreen(projAOnB.x, projAOnB.y, width, height, transform);
  const projBOnAScreen = worldToScreen(projBOnA.x, projBOnA.y, width, height, transform);

  drawScalarLabel(ctx, result.projAOnB.scalar, projAOnBScreen.x, projAOnBScreen.y + 20, COLORS.projAOnB);
  drawScalarLabel(ctx, result.projBOnA.scalar, projBOnAScreen.x, projBOnAScreen.y + 20, COLORS.projBOnA);

  const aScreen = worldToScreen(a.x, a.y, width, height, transform);
  const bScreen = worldToScreen(b.x, b.y, width, height, transform);

  drawVectorLabel(ctx, a, aScreen.x, aScreen.y - 20, 'A', COLORS.vectorA);
  drawVectorLabel(ctx, b, bScreen.x + 30, bScreen.y, 'B', COLORS.vectorB);
}

export function draw3DAxes(ctx: CanvasRenderingContext2D, camera: Camera3D, origin: { x: number; y: number }): void {
  const axisLength = 2;
  drawVector3D(ctx, { x: axisLength, y: 0, z: 0 }, '#EF4444', camera, origin, '', 2);
  drawVector3D(ctx, { x: 0, y: axisLength, z: 0 }, '#22C55E', camera, origin, '', 2);
  drawVector3D(ctx, { x: 0, y: 0, z: axisLength }, '#3B82F6', camera, origin, '', 2);

  const xLabel = project3DTo2D({ x: axisLength + 0.2, y: 0, z: 0 }, camera);
  const yLabel = project3DTo2D({ x: 0, y: axisLength + 0.2, z: 0 }, camera);
  const zLabel = project3DTo2D({ x: 0, y: 0, z: axisLength + 0.2 }, camera);

  ctx.font = 'bold 12px system-ui, sans-serif';
  ctx.fillStyle = '#EF4444';
  ctx.fillText('X', origin.x + xLabel.x, origin.y + xLabel.y);
  ctx.fillStyle = '#22C55E';
  ctx.fillText('Y', origin.x + yLabel.x, origin.y + yLabel.y);
  ctx.fillStyle = '#3B82F6';
  ctx.fillText('Z', origin.x + zLabel.x, origin.y + zLabel.y);
}

export function drawProjectionVisualization3D(
  ctx: CanvasRenderingContext2D,
  a: Vector3D,
  b: Vector3D,
  result: ProjectionResult,
  camera: Camera3D,
  origin: { x: number; y: number }
): void {
  const projAOnB = result.projAOnB.vector as Vector3D;
  const projBOnA = result.projBOnA.vector as Vector3D;

  drawVector3D(ctx, a, COLORS.vectorA, camera, origin, 'A', 3);
  drawVector3D(ctx, b, COLORS.vectorB, camera, origin, 'B', 3);

  const aProjBScreen = project3DTo2D(projAOnB, camera);
  const aTipScreen = project3DTo2D(a, camera);

  ctx.strokeStyle = COLORS.projAOnB;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 3]);
  ctx.beginPath();
  ctx.moveTo(origin.x + aProjBScreen.x, origin.y + aProjBScreen.y);
  ctx.lineTo(origin.x + aTipScreen.x, origin.y + aTipScreen.y);
  ctx.stroke();
  ctx.setLineDash([]);

  const bProjAScreen = project3DTo2D(projBOnA, camera);
  const bTipScreen = project3DTo2D(b, camera);

  ctx.strokeStyle = COLORS.projBOnA;
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 3]);
  ctx.beginPath();
  ctx.moveTo(origin.x + bProjAScreen.x, origin.y + bProjAScreen.y);
  ctx.lineTo(origin.x + bTipScreen.x, origin.y + bTipScreen.y);
  ctx.stroke();
  ctx.setLineDash([]);

  const aLabelScreen = project3DTo2D(a, camera);
  const bLabelScreen = project3DTo2D(b, camera);

  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillStyle = COLORS.vectorA;
  ctx.fillText(`A: (${a.x.toFixed(1)}, ${a.y.toFixed(1)}, ${a.z.toFixed(1)})`, origin.x + aLabelScreen.x + 15, origin.y + aLabelScreen.y - 10);
  ctx.fillStyle = COLORS.vectorB;
  ctx.fillText(`B: (${b.x.toFixed(1)}, ${b.y.toFixed(1)}, ${b.z.toFixed(1)})`, origin.x + bLabelScreen.x + 15, origin.y + bLabelScreen.y + 10);
}
