// Warung Senja: The Last Cup — a point-and-click adventure in a small
// Indonesian coffee warung at dusk. Canvas 1280x720, static files only.
export const W = 1280;
export const H = 720;

// One fixed simulation step (1/60 s).
export const STEP = 1 / 60;

// Hotspot rectangles (x, y, w, h) in scene coordinates.
export const HOTSPOTS = {
  radio: { x: 872, y: 118, w: 128, h: 74, label: 'Old radio' },
  drawer: { x: 548, y: 468, w: 184, h: 76, label: 'Locked drawer' },
  cat: { x: 168, y: 428, w: 168, h: 96, label: 'Mochi the cat' },
  lamp: { x: 596, y: 52, w: 88, h: 96, label: 'Hanging lamp' },
};

// Inventory slots in the strip at the bottom of the screen.
export const INV = {
  y: 648,
  h: 60,
  slots: [
    { id: 'key', x: 24, w: 180, label: 'Brass key' },
    { id: 'matches', x: 216, w: 180, label: 'Matchbox' },
  ],
};

export const DIALOGUE = {
  intro: 'Dusk at Warung Senja. Grandmother\'s warung has been dark for a month — tonight, Raka lights it again.',
  radioOff: 'The radio crackles, then a keroncong song drifts out, thin as smoke. Pak Darto smiles: "Mbah always hid the drawer key where Mochi sleeps."',
  radioOn: 'Keroncong hums from the old radio. Outside, the rain keeps its own time.',
  catSleep: 'Mochi does not move. She has guarded this sack of beans for nine years.',
  catMoved: 'Mochi stretches, yawns, and pads aside. Something brass glints where she slept.',
  keyTaken: 'A brass key, warm from the cat. Its bow is shaped like a coffee bean.',
  keyPet: 'Mochi purrs, a low engine in the dusk.',
  drawerLocked: 'Locked. The keyhole is shaped like a coffee bean.',
  drawerOpen: 'The drawer sighs open. Inside: Mbah\'s recipe note — and a box of matches.',
  matchesTaken: 'A box of matches, nearly full. The label reads "Cap Korek Api Senja".',
  drawerNote: '"One spoon of gula aren, two of patience." — Mbah\'s recipe, in her own hand.',
  lampCold: 'The bulb is cold and dark. It needs a flame.',
  lampLit: 'The match catches. Warm light spills across the counter, the jars, the old radio — Warung Senja glows again.',
  win: 'The last cup is poured. Somewhere, a radio plays, a cat purrs, and the warung is home again.',
};
