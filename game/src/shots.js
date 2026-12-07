// The screenshot scenes behind ?shot=start|play|end. Each one plays the real
// rules forward from a fresh world with the real click handlers, so the frame
// is what a short game really looks like — and the same seed always gives the
// same frame.
import { HOTSPOTS } from './config.js';
import { SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './world.js';

function centre(id) {
  const r = HOTSPOTS[id];
  return { x: r.x + r.w / 2, y: r.y + r.h / 2 };
}

function click(world, id) {
  const { x, y } = centre(id);
  return world.clickAt(x, y);
}

function ambient(world, seconds) {
  for (let i = 0; i < seconds * 60; i += 1) world.step();
}

/**
 * Set `world` to the named scene and return the screen to draw and the best
 * score to show. start: title over a fresh dusk scene. play: mid-game — the
 * radio is on, Mochi has moved, the key is taken, the drawer stands open and
 * the matchbox is in hand. end: the lamp is lit and the warung glows again.
 */
export function stageShot(name, world) {
  world.reset(world._random);
  ambient(world, 3);
  if (name !== 'play' && name !== 'end') {
    return { screen: SCREEN_TITLE, best: 0 };
  }
  world.start();
  click(world, 'radio');
  click(world, 'cat');
  click(world, 'cat');
  world.state.selected = 'key';
  click(world, 'drawer');
  click(world, 'drawer');
  ambient(world, 2);
  if (name !== 'end') {
    return { screen: SCREEN_PLAY, best: 0 };
  }
  world.state.selected = 'matches';
  click(world, 'lamp');
  ambient(world, 2);
  return { screen: SCREEN_WIN, best: world.score() };
}
