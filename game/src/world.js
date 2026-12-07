// Scene state, hotspots, inventory and puzzle progress.
import { DIALOGUES } from './config.js';

export function createWorld() {
  return {
    phase: 'playing',
    dialogue: DIALOGUES.intro,
    speaker: 'Keeper — Elias',
    clues: { lantern: false, logbook: false, radio: false },
    inventory: [],
    selected: null,
    doorUnlocked: false,
    lampLit: false,
    highlighted: 'lantern',
    hovered: null,
  };
}

export function resetWorld(world) {
  const fresh = createWorld();
  Object.assign(world, fresh);
}

export function hasItem(world, id) {
  return world.inventory.indexOf(id) !== -1;
}

export function addItem(world, id) {
  if (!hasItem(world, id)) world.inventory.push(id);
}

export function examine(world, id) {
  world.highlighted = id;
  if (id === 'lantern') {
    world.clues.lantern = true;
    world.dialogue = world.doorUnlocked ? DIALOGUES.needOil : DIALOGUES.lantern;
  } else if (id === 'logbook') {
    world.clues.logbook = true;
    world.dialogue = DIALOGUES.logbook;
  } else if (id === 'radio') {
    world.clues.radio = true;
    world.dialogue = DIALOGUES.radio;
  }
}

export function collect(world, id) {
  world.highlighted = id;
  addItem(world, id);
  world.selected = id;
  world.dialogue = id === 'key' ? DIALOGUES.key : DIALOGUES.oil;
}

export function tryDoor(world) {
  world.highlighted = 'door';
  if (world.doorUnlocked) {
    world.dialogue = DIALOGUES.needOil;
    return;
  }
  if (world.selected === 'key' && hasItem(world, 'key')) {
    world.doorUnlocked = true;
    world.selected = null;
    world.dialogue = DIALOGUES.doorUnlocked;
  } else {
    world.dialogue = DIALOGUES.doorLocked;
  }
}

export function tryLantern(world) {
  world.highlighted = 'lantern';
  if (world.lampLit) {
    world.dialogue = DIALOGUES.finale;
    return;
  }
  if (!world.doorUnlocked) {
    world.dialogue = DIALOGUES.needDoor;
    return;
  }
  if (world.selected === 'oil' && hasItem(world, 'oil')) {
    world.lampLit = true;
    world.phase = 'ending';
    world.selected = null;
    world.dialogue = DIALOGUES.lampLit;
  } else {
    world.clues.lantern = true;
    world.dialogue = DIALOGUES.needOil;
  }
}

export function selectItem(world, id) {
  world.selected = world.selected === id ? null : id;
  if (world.selected === 'key') world.dialogue = DIALOGUES.selectKey;
  if (world.selected === 'oil') world.dialogue = DIALOGUES.selectOil;
}
