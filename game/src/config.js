// The Lighthouse Keeper's Last Night — constants and copy.
export const CANVAS_W = 1280;
export const CANVAS_H = 800;

export const COLORS = {
  skyTop: '#0e1a3a',
  skyMid: '#1c2f5e',
  skyLow: '#3a4a7a',
  sea: '#12294d',
  seaLight: '#2a5a8a',
  stone: '#8a7f70',
  stoneDark: '#6b6156',
  stoneLight: '#a89a88',
  wood: '#6e4a2f',
  woodLight: '#8a613c',
  brass: '#d9a441',
  brassLight: '#f2c96b',
  lampGlow: '#ffd97a',
  lampHot: '#fff3b0',
  panel: '#101827',
  panelEdge: '#d9a441',
  text: '#f5efe0',
  muted: '#c9c2b2',
  accent: '#ffd97a',
};

export const HOTSPOTS = [
  { id: 'lantern', label: 'Great Lantern', x: 556, y: 62, w: 168, h: 148 },
  { id: 'logbook', label: 'Logbook', x: 150, y: 462, w: 170, h: 96 },
  { id: 'radio', label: 'Radio', x: 962, y: 448, w: 168, h: 96 },
  { id: 'door', label: 'Lamp-Room Door', x: 584, y: 372, w: 112, h: 196 },
  { id: 'key', label: 'Brass Key', x: 148, y: 556, w: 76, h: 52 },
  { id: 'oil', label: 'Oil Can', x: 1052, y: 548, w: 88, h: 60 },
];

export const ITEMS = {
  key: { id: 'key', label: 'Brass Key', hint: 'Unlocks the lamp-room door' },
  oil: { id: 'oil', label: 'Oil Can', hint: 'Fuels the great lantern' },
};

export const DIALOGUES = {
  intro: 'Tonight is my last night as keeper. Tomorrow the light runs itself — but one last beam must go out to sea.',
  lantern: 'The great lantern is dark and cold. It needs oil — and the lamp-room door is locked.',
  logbook: 'The logbook reads: "Final entry — wind north-east, sea calm. Keep the light burning until dawn."',
  radio: 'The radio crackles: "Harbour to lighthouse — one ship is still out there. Light the lamp, keeper."',
  key: 'A brass key, warm from the lamp-room hearth. This must open the lamp-room door.',
  oil: 'An oil can, still half full. Enough for one last night of light.',
  doorLocked: 'The lamp-room door is locked tight. I need the brass key.',
  doorUnlocked: 'The brass key turns with a click. The lamp-room door swings open.',
  needDoor: 'The lantern is behind the locked door. I must unlock the lamp-room door first.',
  needOil: 'The lantern is ready, but its tank is dry. I need the oil can.',
  lampLit: 'The lamp flares alive! Golden light sweeps across the black sea.',
  finale: 'The beam sweeps out to sea — my last light, and my finest. Goodnight, old lighthouse.',
  selectKey: 'Brass key in hand. Now, the lamp-room door.',
  selectOil: 'Oil can in hand. Now, the great lantern.',
};

export const INVENTORY_STRIP = { x: 40, y: 724, w: 1200, h: 64 };
export const DIALOGUE_PANEL = { x: 40, y: 636, w: 1200, h: 80 };
export const SPEAKER = 'Keeper — Elias';
