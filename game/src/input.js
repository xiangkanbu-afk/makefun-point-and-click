// Mouse click / hover handling and hotspot hit-testing.
import { HOTSPOTS, INVENTORY_STRIP } from './config.js';

export function pointInRect(x, y, r) {
  return x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h;
}

export function canvasPoint(canvas, event) {
  const rect = canvas.getBoundingClientRect();
  const sx = canvas.width / rect.width;
  const sy = canvas.height / rect.height;
  return { x: (event.clientX - rect.left) * sx, y: (event.clientY - rect.top) * sy };
}

export function hitHotspot(x, y) {
  for (let i = 0; i < HOTSPOTS.length; i++) {
    if (pointInRect(x, y, HOTSPOTS[i])) return HOTSPOTS[i].id;
  }
  return null;
}

export function hitInventorySlot(x, y, world) {
  if (!pointInRect(x, y, INVENTORY_STRIP)) return null;
  const slots = [
    { id: 'key', x: INVENTORY_STRIP.x + 150, y: INVENTORY_STRIP.y + 8, w: 120, h: 48 },
    { id: 'oil', x: INVENTORY_STRIP.x + 290, y: INVENTORY_STRIP.y + 8, w: 120, h: 48 },
  ];
  for (let i = 0; i < slots.length; i++) {
    if (world.inventory.indexOf(slots[i].id) !== -1 && pointInRect(x, y, slots[i])) return slots[i].id;
  }
  return null;
}

export function hitRestart(x, y, world) {
  if (!world.lampLit) return false;
  const btn = { x: 540, y: 560, w: 200, h: 48 };
  return pointInRect(x, y, btn);
}

export function attachInput(canvas, onClick, onHover) {
  canvas.addEventListener('click', (event) => {
    const p = canvasPoint(canvas, event);
    onClick(p.x, p.y);
  });
  canvas.addEventListener('mousemove', (event) => {
    const p = canvasPoint(canvas, event);
    onHover(p.x, p.y);
  });
  canvas.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') onClick(640, 400);
  });
}
