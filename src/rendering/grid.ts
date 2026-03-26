export interface ViewTransform {
  offsetX: number;
  offsetY: number;
  zoom: number;
}

export function createViewTransform(): ViewTransform {
  return { offsetX: 0, offsetY: 0, zoom: 50 };
}

export function worldToScreen(
  worldX: number,
  worldY: number,
  width: number,
  height: number,
  transform: ViewTransform
): { x: number; y: number } {
  const centerX = width / 2 + transform.offsetX;
  const centerY = height / 2 + transform.offsetY;
  return { x: centerX + worldX * transform.zoom, y: centerY - worldY * transform.zoom };
}

export function screenToWorld(
  screenX: number,
  screenY: number,
  width: number,
  height: number,
  transform: ViewTransform
): { x: number; y: number } {
  const centerX = width / 2 + transform.offsetX;
  const centerY = height / 2 + transform.offsetY;
  return { x: (screenX - centerX) / transform.zoom, y: -(screenY - centerY) / transform.zoom };
}

export function drawGrid(ctx: CanvasRenderingContext2D, width: number, height: number, transform: ViewTransform): void {
  const { zoom, offsetX, offsetY } = transform;
  const centerX = width / 2 + offsetX;
  const centerY = height / 2 + offsetY;

  let gridUnit = 1;
  if (zoom < 20) gridUnit = 5;
  if (zoom < 10) gridUnit = 10;
  if (zoom > 100) gridUnit = 0.5;

  ctx.strokeStyle = '#e0e0e0';
  ctx.lineWidth = 1;

  const startX = Math.floor(-centerX / zoom / gridUnit) * gridUnit;
  const endX = Math.ceil((width - centerX) / zoom / gridUnit) * gridUnit;
  for (let x = startX; x <= endX; x += gridUnit) {
    if (Math.abs(x) < 0.001) continue;
    const screenX = centerX + x * zoom;
    ctx.beginPath();
    ctx.moveTo(screenX, 0);
    ctx.lineTo(screenX, height);
    ctx.stroke();
  }

  const startY = Math.floor(-(height - centerY) / zoom / gridUnit) * gridUnit;
  const endY = Math.ceil(centerY / zoom / gridUnit) * gridUnit;
  for (let y = startY; y <= endY; y += gridUnit) {
    if (Math.abs(y) < 0.001) continue;
    const screenY = centerY - y * zoom;
    ctx.beginPath();
    ctx.moveTo(0, screenY);
    ctx.lineTo(width, screenY);
    ctx.stroke();
  }
}

export function drawAxes(ctx: CanvasRenderingContext2D, width: number, height: number, transform: ViewTransform): void {
  const { zoom, offsetX, offsetY } = transform;
  const centerX = width / 2 + offsetX;
  const centerY = height / 2 + offsetY;

  ctx.strokeStyle = '#333333';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(0, centerY);
  ctx.lineTo(width, centerY);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(centerX, 0);
  ctx.lineTo(centerX, height);
  ctx.stroke();

  const arrowSize = 10;
  ctx.beginPath();
  ctx.moveTo(width, centerY);
  ctx.lineTo(width - arrowSize, centerY - arrowSize / 2);
  ctx.lineTo(width - arrowSize, centerY + arrowSize / 2);
  ctx.closePath();
  ctx.fillStyle = '#333333';
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(centerX, 0);
  ctx.lineTo(centerX - arrowSize / 2, arrowSize);
  ctx.lineTo(centerX + arrowSize / 2, arrowSize);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#333333';
  ctx.font = 'bold 14px system-ui, sans-serif';
  ctx.fillText('X', width - 20, centerY + 20);
  ctx.fillText('Y', centerX + 10, 20);

  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = '#666666';

  let gridUnit = 1;
  if (zoom < 20) gridUnit = 5;
  if (zoom < 10) gridUnit = 10;
  if (zoom > 100) gridUnit = 0.5;

  const startX = Math.floor(-centerX / zoom / gridUnit) * gridUnit;
  const endX = Math.ceil((width - centerX) / zoom / gridUnit) * gridUnit;
  for (let x = startX; x <= endX; x += gridUnit) {
    if (Math.abs(x) < 0.001) continue;
    const screenX = centerX + x * zoom;
    ctx.beginPath();
    ctx.moveTo(screenX, centerY - 4);
    ctx.lineTo(screenX, centerY + 4);
    ctx.stroke();
    ctx.fillText(x.toString(), screenX - 5, centerY + 16);
  }

  const startY = Math.floor(-(height - centerY) / zoom / gridUnit) * gridUnit;
  const endY = Math.ceil(centerY / zoom / gridUnit) * gridUnit;
  for (let y = startY; y <= endY; y += gridUnit) {
    if (Math.abs(y) < 0.001) continue;
    const screenY = centerY - y * zoom;
    ctx.beginPath();
    ctx.moveTo(centerX - 4, screenY);
    ctx.lineTo(centerX + 4, screenY);
    ctx.stroke();
    ctx.fillText(y.toString(), centerX + 8, screenY + 4);
  }
}
