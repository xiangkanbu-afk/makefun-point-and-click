// Game loop, state machine and wiring.
import { createWorld, resetWorld, examine, collect, tryDoor, tryLantern, selectItem, hasItem } from './world.js';
import { draw } from './render.js';
import { attachInput, hitHotspot, hitInventorySlot, hitRestart } from './input.js';
import { applyShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const world = createWorld();
applyShot(world, window.location.search);

function handleClick(x, y) {
  if (world.lampLit) {
    if (hitRestart(x, y, world)) resetWorld(world);
    return;
  }
  const slot = hitInventorySlot(x, y, world);
  if (slot) { selectItem(world, slot); return; }
  const id = hitHotspot(x, y);
  if (!id) return;
  if (id === 'key' || id === 'oil') {
    if (!hasItem(world, id)) collect(world, id);
    else selectItem(world, id);
    return;
  }
  if (id === 'door') { tryDoor(world); return; }
  if (id === 'lantern') { tryLantern(world); return; }
  examine(world, id);
}

function handleHover(x, y) {
  world.hovered = hitHotspot(x, y);
}

attachInput(canvas, handleClick, handleHover);
canvas.setAttribute('tabindex', '0');

function loop() {
  draw(ctx, world);
  requestAnimationFrame(loop);
}
loop();
