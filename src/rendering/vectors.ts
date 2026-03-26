import type { Vector2D, Vector3D } from '../math/vector';
import { worldToScreen } from './grid';
import type { ViewTransform } from './grid';
import { project3DTo2D } from './camera3d';
import type { Camera3D } from './camera3d';

const ARROW_HEAD_SIZE = 12;

export function drawVector(
  ctx: CanvasRenderingContext2D,
  v: Vector2D,
  color: string,
  width: number,
  height: number,
  transform: ViewTransform,
  label?: string,
  lineWidth: number = 3
): void {
  const start = worldToScreen(0, 0, width, height, transform);
  const end = worldToScreen(v.x, v.y, width, height, transform);

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = lineWidth;
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  ctx.lineTo(end.x, end.y);
  ctx.stroke();

  drawArrowHead(ctx, start.x, start.y, end.x, end.y, color);

  if (label) {
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillText(label, end.x + 10, end.y - 5);
  }
}

function drawArrowHead(ctx: CanvasRenderingContext2D, fromX: number, fromY: number, toX: number, toY: number, color: string): void {
  const angle = Math.atan2(toY - fromY, toX - fromX);
  const headLength = ARROW_HEAD_SIZE;
  const headAngle = Math.PI / 6;

  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(toX, toY);
  ctx.lineTo(toX - headLength * Math.cos(angle - headAngle), toY - headLength * Math.sin(angle - headAngle));
  ctx.lineTo(toX - headLength * Math.cos(angle + headAngle), toY - headLength * Math.sin(angle + headAngle));
  ctx.closePath();
  ctx.fill();
}

export function drawVector3D(
  ctx: CanvasRenderingContext2D,
  v: Vector3D,
  color: string,
  camera: Camera3D,
  origin: { x: number; y: number },
  label?: string,
  _lineWidth: number = 3
): void {
  const startProj = project3DTo2D({ x: 0, y: 0, z: 0 }, camera);
  const endProj = project3DTo2D(v, camera);

  const start = { x: origin.x + startProj.x, y: origin.y + startProj.y };
  const end = { x: origin.x + endProj.x, y: origin.y + endProj.y };

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';

  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  ctx.lineTo(end.x, end.y);
  ctx.stroke();

  drawArrowHead(ctx, start.x, start.y, end.x, end.y, color);

  if (label) {
    ctx.font = 'bold 14px system-ui, sans-serif';
    ctx.fillText(label, end.x + 10, end.y - 5);
  }
}

export function drawDashedVector(
  ctx: CanvasRenderingContext2D,
  v: Vector2D,
  color: string,
  width: number,
  height: number,
  transform: ViewTransform,
  label?: string
): void {
  const start = worldToScreen(0, 0, width, height, transform);
  const end = worldToScreen(v.x, v.y, width, height, transform);

  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 2;
  ctx.setLineDash([8, 4]);

  ctx.beginPath();
  ctx.moveTo(start.x, start.y);
  ctx.lineTo(end.x, end.y);
  ctx.stroke();

  ctx.setLineDash([]);
  drawArrowHead(ctx, start.x, start.y, end.x, end.y, color);

  if (label) {
    ctx.font = '12px system-ui, sans-serif';
    ctx.fillStyle = color;
    ctx.fillText(label, end.x + 10, end.y - 5);
  }
}

export function drawPerpendicularLine(
  ctx: CanvasRenderingContext2D,
  from: Vector2D,
  toLine: Vector2D,
  color: string,
  width: number,
  height: number,
  transform: ViewTransform
): void {
  const fromScreen = worldToScreen(from.x, from.y, width, height, transform);
  const toLineScreen = worldToScreen(toLine.x, toLine.y, width, height, transform);

  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([4, 4]);

  ctx.beginPath();
  ctx.moveTo(fromScreen.x, fromScreen.y);
  ctx.lineTo(toLineScreen.x, toLineScreen.y);
  ctx.stroke();

  ctx.setLineDash([]);
  drawRightAngle(ctx, from, toLine, color, width, height, transform);
}

function drawRightAngle(
  ctx: CanvasRenderingContext2D,
  from: Vector2D,
  projPoint: Vector2D,
  color: string,
  width: number,
  height: number,
  transform: ViewTransform
): void {
  const dx = projPoint.x;
  const dy = projPoint.y;
  const mag = Math.sqrt(dx * dx + dy * dy);
  if (mag < 0.001) return;

  const perpX = -dy / mag;
  const perpY = dx / mag;
  const size = 8 / transform.zoom;

  const p1 = { x: from.x + perpX * size, y: from.y + perpY * size };
  const p2 = { x: projPoint.x + perpX * size, y: projPoint.y + perpY * size };

  const screenCorner1 = worldToScreen(from.x, from.y, width, height, transform);
  const screenCorner2 = worldToScreen(projPoint.x, projPoint.y, width, height, transform);
  const screenP1 = worldToScreen(p1.x, p1.y, width, height, transform);
  const screenP2 = worldToScreen(p2.x, p2.y, width, height, transform);

  ctx.strokeStyle = color;
  ctx.lineWidth = 1.5;
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.moveTo(screenCorner1.x, screenCorner1.y);
  ctx.lineTo(screenP1.x, screenP1.y);
  ctx.lineTo(screenP2.x, screenP2.y);
  ctx.lineTo(screenCorner2.x, screenCorner2.y);
  ctx.stroke();
}

export function drawProjectionTriangle(
  ctx: CanvasRenderingContext2D,
  a: Vector2D,
  projBOnA: Vector2D,
  color: string,
  width: number,
  height: number,
  transform: ViewTransform
): void {
  const aScreen = worldToScreen(a.x, a.y, width, height, transform);
  const projScreen = worldToScreen(projBOnA.x, projBOnA.y, width, height, transform);
  const originScreen = worldToScreen(0, 0, width, height, transform);

  ctx.fillStyle = color + '30';
  ctx.strokeStyle = color;
  ctx.lineWidth = 1;
  ctx.setLineDash([]);

  ctx.beginPath();
  ctx.moveTo(originScreen.x, originScreen.y);
  ctx.lineTo(aScreen.x, aScreen.y);
  ctx.lineTo(projScreen.x, projScreen.y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
}

export function drawVectorLabel(
  ctx: CanvasRenderingContext2D,
  v: Vector2D | Vector3D,
  screenX: number,
  screenY: number,
  label: string,
  color: string,
  is3D: boolean = false
): void {
  ctx.font = 'bold 13px system-ui, sans-serif';
  ctx.fillStyle = color;
  const coordText = is3D
    ? `(${(v as Vector3D).x.toFixed(1)}, ${(v as Vector3D).y.toFixed(1)}, ${(v as Vector3D).z.toFixed(1)})`
    : `(${(v as Vector2D).x.toFixed(1)}, ${(v as Vector2D).y.toFixed(1)})`;
  ctx.fillText(`${label}: ${coordText}`, screenX, screenY);
}

export function drawScalarLabel(
  ctx: CanvasRenderingContext2D,
  scalar: number,
  screenX: number,
  screenY: number,
  color: string
): void {
  ctx.font = '12px system-ui, sans-serif';
  ctx.fillStyle = color;
  ctx.fillText(`scalar: ${scalar.toFixed(3)}`, screenX, screenY);
}
