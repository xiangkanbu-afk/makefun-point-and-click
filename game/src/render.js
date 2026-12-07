// Canvas drawing: painted scene, character, hotspots, dialogue, inventory.
import { CANVAS_W, CANVAS_H, COLORS, HOTSPOTS, DIALOGUE_PANEL, INVENTORY_STRIP, SPEAKER } from './config.js';

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function wrapText(ctx, text, maxWidth) {
  const words = text.split(' ');
  const lines = [];
  let line = '';
  for (let i = 0; i < words.length; i++) {
    const test = line ? line + ' ' + words[i] : words[i];
    if (ctx.measureText(test).width > maxWidth && line) { lines.push(line); line = words[i]; }
    else line = test;
  }
  if (line) lines.push(line);
  return lines;
}

function drawKeyIcon(ctx, x, y, s) {
  ctx.strokeStyle = COLORS.brassLight; ctx.fillStyle = COLORS.brass;
  ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(x, y, 7 * s, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 6 * s, y); ctx.lineTo(x + 22 * s, y); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 18 * s, y); ctx.lineTo(x + 18 * s, y + 7 * s); ctx.moveTo(x + 22 * s, y); ctx.lineTo(x + 22 * s, y + 7 * s); ctx.stroke();
}

function drawOilIcon(ctx, x, y, s) {
  ctx.fillStyle = '#7a8a99'; ctx.strokeStyle = '#3a4450'; ctx.lineWidth = 2;
  roundRect(ctx, x - 12 * s, y - 8 * s, 26 * s, 20 * s, 4); ctx.fill(); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(x + 12 * s, y - 4 * s); ctx.lineTo(x + 22 * s, y - 12 * s); ctx.lineTo(x + 24 * s, y - 6 * s); ctx.lineTo(x + 14 * s, y + 2 * s); ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = COLORS.brass; ctx.fillRect(x - 4 * s, y - 14 * s, 8 * s, 7 * s);
}

function drawKeeper(ctx) {
  // Elias, the keeper — painted figure standing by the stairs.
  const x = 500, y = 470;
  ctx.save();
  ctx.fillStyle = '#2e3a4d';
  ctx.beginPath(); ctx.moveTo(x - 34, y + 110); ctx.quadraticCurveTo(x - 40, y + 10, x, y); ctx.quadraticCurveTo(x + 40, y + 10, x + 34, y + 110); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9a06a'; ctx.beginPath(); ctx.arc(x, y - 18, 20, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e0d0'; ctx.beginPath(); ctx.moveTo(x - 16, y - 8); ctx.quadraticCurveTo(x, y + 18, x + 16, y - 8); ctx.quadraticCurveTo(x, y + 2, x - 16, y - 8); ctx.fill();
  ctx.fillStyle = '#1c2f5e'; ctx.beginPath(); ctx.moveTo(x - 22, y - 26); ctx.quadraticCurveTo(x, y - 44, x + 22, y - 26); ctx.lineTo(x + 18, y - 30); ctx.quadraticCurveTo(x, y - 40, x - 18, y - 30); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#8a613c'; ctx.fillRect(x - 26, y - 30, 52, 5);
  ctx.fillStyle = '#2e3a4d'; ctx.fillRect(x - 38, y + 30, 10, 44); ctx.fillRect(x + 28, y + 30, 10, 44);
  ctx.fillStyle = COLORS.brassLight; ctx.beginPath(); ctx.arc(x + 44, y + 78, 9, 0, Math.PI * 2); ctx.fill();
  ctx.restore();
}

export function draw(ctx, world) {
  // Night sky and sea through the windows.
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, COLORS.skyTop); sky.addColorStop(0.6, COLORS.skyMid); sky.addColorStop(1, COLORS.skyLow);
  ctx.fillStyle = sky; ctx.fillRect(0, 0, CANVAS_W, 340);
  ctx.fillStyle = '#ffffff';
  const stars = [[80, 60], [200, 40], [340, 90], [480, 50], [760, 70], [900, 40], [1040, 90], [1160, 50], [620, 30], [60, 140], [1180, 150]];
  for (let i = 0; i < stars.length; i++) { ctx.globalAlpha = 0.85; ctx.fillRect(stars[i][0], stars[i][1], 3, 3); }
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#f2ead0'; ctx.beginPath(); ctx.arc(1120, 80, 30, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = COLORS.sea; ctx.fillRect(0, 300, CANVAS_W, 60);
  ctx.strokeStyle = COLORS.seaLight; ctx.lineWidth = 2;
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(40 + i * 30, 318 + i * 6); ctx.quadraticCurveTo(200 + i * 40, 312 + i * 6, 420 + i * 40, 320 + i * 6); ctx.stroke(); }

  // Lighthouse interior: stone walls and wooden floor.
  ctx.fillStyle = COLORS.stone; ctx.fillRect(0, 340, CANVAS_W, 296);
  ctx.fillStyle = COLORS.stoneDark;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) ctx.fillRect(20 + c * 142 + (r % 2) * 40, 352 + r * 62, 120, 4);
  ctx.fillStyle = COLORS.wood; ctx.fillRect(0, 580, CANVAS_W, 56);
  ctx.fillStyle = COLORS.woodLight; for (let i = 0; i < 12; i++) ctx.fillRect(30 + i * 106, 580, 4, 56);

  // Lamp room at the top centre, with glow.
  ctx.fillStyle = '#22304d'; roundRect(ctx, 540, 50, 200, 170, 12); ctx.fill();
  ctx.strokeStyle = COLORS.brass; ctx.lineWidth = 5; roundRect(ctx, 540, 50, 200, 170, 12); ctx.stroke();
  const lit = world.lampLit;
  if (lit) {
    const glow = ctx.createRadialGradient(640, 130, 10, 640, 130, 260);
    glow.addColorStop(0, 'rgba(255, 243, 176, 0.95)'); glow.addColorStop(1, 'rgba(255, 217, 122, 0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(640, 130, 260, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255, 217, 122, 0.35)';
    ctx.beginPath(); ctx.moveTo(640, 130); ctx.lineTo(1280, 20); ctx.lineTo(1280, 240); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(640, 130); ctx.lineTo(0, 40); ctx.lineTo(0, 220); ctx.closePath(); ctx.fill();
  } else {
    const glow = ctx.createRadialGradient(640, 130, 10, 640, 130, 90);
    glow.addColorStop(0, 'rgba(255, 217, 122, 0.18)'); glow.addColorStop(1, 'rgba(255, 217, 122, 0)');
    ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(640, 130, 90, 0, Math.PI * 2); ctx.fill();
  }
  ctx.fillStyle = lit ? COLORS.lampHot : '#5a6a80';
  ctx.beginPath(); ctx.arc(640, 130, 42, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = COLORS.brass; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(640, 130, 42, 0, Math.PI * 2); ctx.stroke();
  ctx.fillStyle = COLORS.brass; ctx.fillRect(596, 84, 88, 8); ctx.fillRect(596, 168, 88, 8);
  ctx.fillStyle = COLORS.stoneLight; ctx.fillRect(560, 220, 160, 14);

  // Lamp-room door.
  ctx.fillStyle = world.doorUnlocked ? '#5a3d24' : '#3d2a18';
  roundRect(ctx, 584, 372, 112, 196, 8); ctx.fill();
  ctx.strokeStyle = COLORS.brass; ctx.lineWidth = 3; roundRect(ctx, 584, 372, 112, 196, 8); ctx.stroke();
  ctx.fillStyle = COLORS.brass; ctx.beginPath(); ctx.arc(676, 470, 6, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = '#e8e0d0'; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'center';
  ctx.fillText(world.doorUnlocked ? 'OPEN' : 'LOCKED', 640, 400);

  // Logbook desk (left) and radio table (right).
  ctx.fillStyle = COLORS.wood; ctx.fillRect(150, 540, 170, 14); ctx.fillRect(165, 554, 12, 30); ctx.fillRect(295, 554, 12, 30);
  ctx.fillStyle = '#f5efe0'; ctx.save(); ctx.translate(235, 505); ctx.rotate(-0.06); ctx.fillRect(-55, -28, 110, 56); ctx.restore();
  ctx.strokeStyle = '#7a6a55'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(195, 490); ctx.lineTo(275, 490); ctx.moveTo(195, 505); ctx.lineTo(275, 505); ctx.moveTo(195, 520); ctx.lineTo(275, 520); ctx.stroke();
  ctx.fillStyle = COLORS.wood; ctx.fillRect(962, 534, 168, 14); ctx.fillRect(978, 548, 12, 36); ctx.fillRect(1102, 548, 12, 36);
  ctx.fillStyle = '#3a4450'; roundRect(ctx, 978, 462, 136, 72, 8); ctx.fill(); ctx.strokeStyle = '#9aa5b1'; ctx.lineWidth = 2; roundRect(ctx, 978, 462, 136, 72, 8); ctx.stroke();
  ctx.fillStyle = '#7ee2a0'; ctx.beginPath(); ctx.arc(1000, 488, 7, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = '#c9c2b2'; ctx.beginPath(); ctx.moveTo(1090, 462); ctx.lineTo(1110, 430); ctx.stroke();
  ctx.fillStyle = COLORS.brassLight; ctx.beginPath(); ctx.arc(1065, 510, 9, 0, Math.PI * 2); ctx.fill();

  // Collectable objects in the scene (until picked up).
  if (world.inventory.indexOf('key') === -1) drawKeyIcon(ctx, 186, 582, 1.1);
  if (world.inventory.indexOf('oil') === -1) drawOilIcon(ctx, 1096, 578, 1.1);

  // Stairs and keeper.
  ctx.fillStyle = COLORS.stoneLight;
  for (let i = 0; i < 5; i++) ctx.fillRect(760, 540 - i * 12, 120 - i * 8, 10);
  drawKeeper(ctx);

  // Hotspot glows and labels — always visible so the scene reads as usable.
  for (let i = 0; i < HOTSPOTS.length; i++) {
    const h = HOTSPOTS[i];
    if ((h.id === 'key' || h.id === 'oil') && world.inventory.indexOf(h.id) !== -1) continue;
    const active = world.highlighted === h.id || world.hovered === h.id;
    const cx = h.x + h.w / 2, cy = h.y + h.h / 2;
    ctx.save();
    ctx.strokeStyle = active ? COLORS.lampGlow : 'rgba(255, 217, 122, 0.75)';
    ctx.lineWidth = active ? 4 : 2;
    ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(cx, cy, Math.max(h.w, h.h) * 0.62, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.fillStyle = 'rgba(16, 24, 39, 0.88)';
    const labelW = ctx.measureText(h.label).width + 24;
    roundRect(ctx, cx - labelW / 2, h.y + h.h + 4, labelW, 24, 12); ctx.fill();
    ctx.fillStyle = COLORS.accent; ctx.font = 'bold 14px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText(h.label, cx, h.y + h.h + 21);
    ctx.restore();
  }

  // Dialogue panel.
  ctx.fillStyle = COLORS.panel; roundRect(ctx, DIALOGUE_PANEL.x, DIALOGUE_PANEL.y, DIALOGUE_PANEL.w, DIALOGUE_PANEL.h, 12); ctx.fill();
  ctx.strokeStyle = COLORS.panelEdge; ctx.lineWidth = 2; roundRect(ctx, DIALOGUE_PANEL.x, DIALOGUE_PANEL.y, DIALOGUE_PANEL.w, DIALOGUE_PANEL.h, 12); ctx.stroke();
  ctx.fillStyle = COLORS.accent; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText(SPEAKER, DIALOGUE_PANEL.x + 20, DIALOGUE_PANEL.y + 24);
  ctx.fillStyle = COLORS.text; ctx.font = '17px Georgia, serif';
  const lines = wrapText(ctx, world.dialogue, DIALOGUE_PANEL.w - 40);
  for (let i = 0; i < lines.length && i < 2; i++) ctx.fillText(lines[i], DIALOGUE_PANEL.x + 20, DIALOGUE_PANEL.y + 50 + i * 22);

  // Inventory strip — always visible at the bottom.
  ctx.fillStyle = '#0d1526'; roundRect(ctx, INVENTORY_STRIP.x, INVENTORY_STRIP.y, INVENTORY_STRIP.w, INVENTORY_STRIP.h, 12); ctx.fill();
  ctx.strokeStyle = '#3a4a6a'; ctx.lineWidth = 2; roundRect(ctx, INVENTORY_STRIP.x, INVENTORY_STRIP.y, INVENTORY_STRIP.w, INVENTORY_STRIP.h, 12); ctx.stroke();
  ctx.fillStyle = COLORS.muted; ctx.font = 'bold 15px Georgia, serif'; ctx.textAlign = 'left';
  ctx.fillText('Inventory — click an item, then click where to use it:', INVENTORY_STRIP.x + 16, INVENTORY_STRIP.y + 38);
  const slots = [
    { id: 'key', x: INVENTORY_STRIP.x + 470, label: 'Brass Key' },
    { id: 'oil', x: INVENTORY_STRIP.x + 610, label: 'Oil Can' },
  ];
  for (let i = 0; i < slots.length; i++) {
    const s = slots[i];
    const owned = world.inventory.indexOf(s.id) !== -1;
    ctx.fillStyle = owned ? '#1c2f5e' : '#131c30';
    roundRect(ctx, s.x, INVENTORY_STRIP.y + 8, 120, 48, 8); ctx.fill();
    ctx.strokeStyle = world.selected === s.id ? COLORS.lampGlow : '#3a4a6a'; ctx.lineWidth = world.selected === s.id ? 3 : 1;
    roundRect(ctx, s.x, INVENTORY_STRIP.y + 8, 120, 48, 8); ctx.stroke();
    if (owned) {
      if (s.id === 'key') drawKeyIcon(ctx, s.x + 26, INVENTORY_STRIP.y + 32, 0.9);
      else drawOilIcon(ctx, s.x + 26, INVENTORY_STRIP.y + 32, 0.9);
      ctx.fillStyle = COLORS.text; ctx.font = '14px Georgia, serif'; ctx.textAlign = 'left';
      ctx.fillText(s.label, s.x + 48, INVENTORY_STRIP.y + 37);
    } else {
      ctx.fillStyle = '#5a6a80'; ctx.font = '13px Georgia, serif'; ctx.textAlign = 'center';
      ctx.fillText('— empty —', s.x + 60, INVENTORY_STRIP.y + 37);
    }
  }
  const found = (world.clues.lantern ? 1 : 0) + (world.clues.logbook ? 1 : 0) + (world.clues.radio ? 1 : 0);
  ctx.fillStyle = COLORS.muted; ctx.font = '14px Georgia, serif'; ctx.textAlign = 'right';
  ctx.fillText('Clues: ' + found + ' / 3', INVENTORY_STRIP.x + INVENTORY_STRIP.w - 16, INVENTORY_STRIP.y + 38);

  // Ending screen.
  if (world.lampLit) {
    ctx.fillStyle = 'rgba(10, 16, 32, 0.55)'; ctx.fillRect(0, 0, CANVAS_W, 620);
    ctx.fillStyle = COLORS.lampHot; ctx.font = 'bold 54px Georgia, serif'; ctx.textAlign = 'center';
    ctx.fillText('THE LIGHT IS LIT', 640, 300);
    ctx.fillStyle = COLORS.text; ctx.font = '20px Georgia, serif';
    ctx.fillText('The beam sweeps out to sea — the keeper’s last night ends in light.', 640, 340);
    ctx.fillStyle = COLORS.brass; roundRect(ctx, 540, 560, 200, 48, 10); ctx.fill();
    ctx.fillStyle = '#101827'; ctx.font = 'bold 18px Georgia, serif';
    ctx.fillText('Play again', 640, 590);
  }
}
