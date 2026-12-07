// Boot and the one loop: input is read every frame, the world advances in
// fixed 1/60 s steps, and the renderer paints what is there. The game moves
// between four screens: title, play, paused and win.
//
// ?seed=N fixes the rain and dust. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets
// window.__shotReady for a screenshot.
import { STEP } from './config.js';
import { createRandom } from './random.js';
import { createWorld, SCREEN_PAUSED, SCREEN_PLAY, SCREEN_TITLE, SCREEN_WIN } from './world.js';
import { ACTION_CONFIRM, ACTION_PAUSE, ACTION_RESTART, createInput } from './input.js';
import { createRenderer } from './render.js';
import { stageShot } from './shots.js';
import { playSound } from './sound.js';

const MAX_FRAME = 0.25;
const BEST_KEY = 'warung-senja-best';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const random = createRandom(seed);
const world = createWorld(random);
world._random = random;
const renderer = createRenderer(canvas);

// Read-only hook for the local playtest harness (screenshots + live clicks).
window.__game = { world, score: () => world.score() };

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    renderer.draw(world.state, world.score(), scene.best);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput(canvas, world);
  let best = readBest();
  let accumulator = 0;
  let last = performance.now();

  // Screen readers (and anyone watching the page's text) hear screen changes.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    input.takeClicks(); // the click that started the game is not a game click
    world.start();
    announce('Playing. Find what the warung needs: the radio, the cat, the drawer, the lamp.');
  }

  function restartGame() {
    input.takeClicks();
    world.reset(createRandom(Math.floor(Math.random() * 4294967296)));
    world.start();
    announce('Playing again.');
  }

  function handleActions() {
    const actions = input.takeActions();
    const state = world.state;
    if (actions & ACTION_RESTART && state.screen === SCREEN_WIN) {
      restartGame();
      return;
    }
    if (actions & ACTION_PAUSE && state.screen === SCREEN_PLAY) {
      state.screen = SCREEN_PAUSED;
      announce('Paused.');
      return;
    }
    if (actions & ACTION_PAUSE && state.screen === SCREEN_PAUSED) {
      state.screen = SCREEN_PLAY;
      announce('Playing.');
      return;
    }
    if (!(actions & ACTION_CONFIRM)) return;
    if (state.screen === SCREEN_TITLE) {
      startGame();
      return;
    }
    if (state.screen === SCREEN_PAUSED) {
      input.takeClicks();
      state.screen = SCREEN_PLAY;
      announce('Playing.');
      return;
    }
    if (state.screen !== SCREEN_PLAY) return;
    const clicks = input.takeClicks();
    if (clicks.length > 0) {
      for (const click of clicks) {
        const result = world.clickAt(click.x, click.y);
        if (result && result.sound) playSound(result.sound);
        if (result) announce(result.line);
      }
    } else {
      const result = world.clickHotspot(state.focus);
      if (result && result.sound) playSound(result.sound);
      if (result) announce(result.line);
    }
    if (state.won && world.score() > best) {
      best = world.score();
      saveBest(best);
    }
  }

  function frame(now) {
    requestAnimationFrame(frame);
    accumulator += Math.min((now - last) / 1000, MAX_FRAME);
    last = now;
    handleActions();
    const state = world.state;
    if (state.screen === SCREEN_TITLE || state.screen === SCREEN_PLAY) {
      while (accumulator >= STEP && (state.screen === SCREEN_TITLE || state.screen === SCREEN_PLAY)) {
        world.step();
        accumulator -= STEP;
      }
    } else {
      accumulator = 0;
    }
    renderer.draw(state, world.score(), best);
  }

  // Leaving the tab pauses a running game rather than letting the night pass unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && world.state.screen === SCREEN_PLAY) {
      world.state.screen = SCREEN_PAUSED;
      announce('Paused.');
    }
  });

  announce('Warung Senja. Press Space or click to start.');
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
