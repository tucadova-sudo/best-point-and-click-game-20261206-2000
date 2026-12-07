// Mouse and keyboard input: hover highlights a hotspot, click uses it,
// Tab cycles hotspots, 1/2 select inventory items, Esc pauses, R restarts.
import { HOTSPOTS } from './config.js';

export const ACTION_CONFIRM = 1;
export const ACTION_PAUSE = 2;
export const ACTION_RESTART = 4;

const ORDER = Object.keys(HOTSPOTS);

export function createInput(canvas, world) {
  let actions = 0;
  const clickQueue = [];

  function toScene(event) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * canvas.width,
      y: ((event.clientY - rect.top) / rect.height) * canvas.height,
    };
  }

  canvas.addEventListener('mousemove', (event) => {
    const { x, y } = toScene(event);
    world.hoverAt(x, y);
  });

  canvas.addEventListener('click', (event) => {
    clickQueue.push(toScene(event));
    actions |= ACTION_CONFIRM;
  });

  window.addEventListener('keydown', (event) => {
    if (event.key === 'Tab') {
      event.preventDefault();
      const index = ORDER.indexOf(world.state.focus);
      world.state.focus = ORDER[(index + 1) % ORDER.length];
      world.state.hover = world.state.focus;
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      actions |= ACTION_CONFIRM;
    } else if (event.key === 'Escape') {
      actions |= ACTION_PAUSE;
    } else if (event.key === '1' || event.key === '2') {
      const slot = event.key === '1' ? 'key' : 'matches';
      const owned = (slot === 'key' && world.state.hasKey) || (slot === 'matches' && world.state.hasMatches);
      if (owned) world.state.selected = world.state.selected === slot ? null : slot;
    } else if (event.key === 'r' || event.key === 'R') {
      actions |= ACTION_RESTART;
    }
  });

  function takeActions() {
    const taken = actions;
    actions = 0;
    return taken;
  }

  function takeClicks() {
    return clickQueue.splice(0, clickQueue.length);
  }

  return { takeActions, takeClicks };
}
