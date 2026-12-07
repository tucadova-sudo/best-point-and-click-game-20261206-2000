// The game's state machine: pure logic, no DOM, so it can be tested headless.
// A click on a hotspot, or an inventory item used on a hotspot, returns the
// dialogue line it produced and any sound to play.
import { DIALOGUE, HOTSPOTS, INV } from './config.js';

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_WIN = 'win';

export function createWorld(random) {
  const state = {
    step: 0,
    clicks: 0,
    startedAtStep: 0,
    screen: SCREEN_TITLE,
    radioOn: false,
    catMoved: false,
    keyVisible: false,
    hasKey: false,
    drawerOpen: false,
    matchesVisible: false,
    hasMatches: false,
    lampLit: false,
    won: false,
    selected: null, // 'key' | 'matches' | null
    dialogue: DIALOGUE.intro,
    hover: null,
    focus: 'radio',
    // Ambient dressing, fixed by the seed: rain streaks, dust motes, jar colours.
    rain: Array.from({ length: 90 }, () => ({
      x: random() * 1280, y: random() * 720, len: 10 + random() * 18, speed: 3 + random() * 4,
    })),
    motes: Array.from({ length: 26 }, () => ({
      x: random() * 1280, y: random() * 720, r: 1 + random() * 2.2, drift: 0.1 + random() * 0.3,
    })),
  };

  function say(line) {
    state.dialogue = line;
    return line;
  }

  // One fixed-step advance: rain falls, dust drifts, the cat's tail flicks.
  function step() {
    state.step += 1;
    for (const drop of state.rain) {
      drop.y += drop.speed;
      if (drop.y > 720) { drop.y = -20; drop.x = random() * 1280; }
    }
    for (const mote of state.motes) {
      mote.y -= mote.drift;
      if (mote.y < 0) mote.y = 720;
    }
  }

  function score() {
    if (!state.won) return 0;
    const seconds = Math.floor((state.step - state.startedAtStep) / 60);
    return Math.max(100, 1000 - state.clicks * 12 - seconds * 2);
  }

  function clickHotspot(id) {
    state.clicks += 1;
    if (id === 'radio') {
      if (!state.radioOn) {
        state.radioOn = true;
        return { line: say(DIALOGUE.radioOff), sound: 'song' };
      }
      return { line: say(DIALOGUE.radioOn), sound: 'blip' };
    }
    if (id === 'cat') {
      if (!state.catMoved) {
        state.catMoved = true;
        state.keyVisible = true;
        return { line: say(DIALOGUE.catMoved), sound: 'chime' };
      }
      if (state.keyVisible && !state.hasKey) {
        state.hasKey = true;
        state.keyVisible = false;
        return { line: say(DIALOGUE.keyTaken), sound: 'pickup' };
      }
      return { line: say(DIALOGUE.keyPet), sound: 'blip' };
    }
    if (id === 'drawer') {
      if (!state.drawerOpen) {
        if (state.selected === 'key') {
          state.drawerOpen = true;
          state.matchesVisible = true;
          state.selected = null;
          return { line: say(DIALOGUE.drawerOpen), sound: 'unlock' };
        }
        return { line: say(DIALOGUE.drawerLocked), sound: 'thud' };
      }
      if (state.matchesVisible && !state.hasMatches) {
        state.hasMatches = true;
        state.matchesVisible = false;
        return { line: say(DIALOGUE.matchesTaken), sound: 'pickup' };
      }
      return { line: say(DIALOGUE.drawerNote), sound: 'blip' };
    }
    if (id === 'lamp') {
      if (state.lampLit) return { line: say(DIALOGUE.win), sound: 'blip' };
      if (state.selected === 'matches') {
        state.lampLit = true;
        state.won = true;
        state.selected = null;
        state.screen = SCREEN_WIN;
        return { line: say(DIALOGUE.lampLit), sound: 'win' };
      }
      return { line: say(DIALOGUE.lampCold), sound: 'thud' };
    }
    return { line: state.dialogue, sound: null };
  }

  // Click at scene coordinates: a hotspot, an inventory slot, or nothing.
  function clickAt(x, y) {
    for (const id of Object.keys(HOTSPOTS)) {
      const r = HOTSPOTS[id];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        return clickHotspot(id);
      }
    }
    if (y >= INV.y && y <= INV.y + INV.h) {
      for (const slot of INV.slots) {
        if (x >= slot.x && x <= slot.x + slot.w) {
          const owned = (slot.id === 'key' && state.hasKey) || (slot.id === 'matches' && state.hasMatches);
          if (!owned) return { line: say('Nothing there yet.'), sound: 'thud' };
          state.selected = state.selected === slot.id ? null : slot.id;
          state.clicks += 1;
          return { line: say(state.selected ? `Holding the ${slot.label.toLowerCase()}.` : 'Put it away.'), sound: 'blip' };
        }
      }
    }
    return { line: state.dialogue, sound: null };
  }

  function hoverAt(x, y) {
    for (const id of Object.keys(HOTSPOTS)) {
      const r = HOTSPOTS[id];
      if (x >= r.x && x <= r.x + r.w && y >= r.y && y <= r.y + r.h) {
        state.hover = id;
        return id;
      }
    }
    state.hover = null;
    return null;
  }

  function start() {
    state.screen = SCREEN_PLAY;
    state.startedAtStep = state.step;
    state.dialogue = DIALOGUE.intro;
  }

  function reset(randomFn) {
    const fresh = createWorld(randomFn);
    for (const key of Object.keys(fresh.state)) state[key] = fresh.state[key];
  }

  return { state, step, score, clickHotspot, clickAt, hoverAt, start, reset };
}
