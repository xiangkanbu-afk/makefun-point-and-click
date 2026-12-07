// Deterministic screenshot states: ?shot=start|play|end&seed=1
import { DIALOGUES } from './config.js';

export function applyShot(world, search) {
  const params = new URLSearchParams(search || '');
  const shot = params.get('shot') || 'start';
  if (shot === 'play') {
    world.inventory = ['key', 'oil'];
    world.selected = 'oil';
    world.clues = { lantern: true, logbook: true, radio: true };
    world.highlighted = 'lantern';
    world.dialogue = DIALOGUES.radio;
    world.phase = 'playing';
  } else if (shot === 'end') {
    world.inventory = ['key', 'oil'];
    world.selected = null;
    world.clues = { lantern: true, logbook: true, radio: true };
    world.doorUnlocked = true;
    world.lampLit = true;
    world.phase = 'ending';
    world.highlighted = 'lantern';
    world.dialogue = DIALOGUES.finale;
  } else {
    world.inventory = [];
    world.selected = null;
    world.clues = { lantern: false, logbook: false, radio: false };
    world.doorUnlocked = false;
    world.lampLit = false;
    world.phase = 'playing';
    world.highlighted = 'lantern';
    world.dialogue = DIALOGUES.intro;
  }
}
