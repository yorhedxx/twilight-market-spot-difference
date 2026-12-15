// Boot, input and the animation loop for Twilight Market.
// Mouse, touch and full keyboard play; ?shot=<name> stages the four
// screenshots deterministically from the game's own code.

import {
  LEVELS, createState, startLevel, clickPanel, useHint, tick, remaining,
} from './engine.js';
import { draw, PANELS, VIEW_W, VIEW_H } from './hud.js';
import { PANEL_W, PANEL_H } from './paint.js';
import { setMuted, isMuted, playClick } from './audio.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');
const state = createState();
let buttons = [];
let lastNow = performance.now() / 1000;

function announce(text) {
  status.textContent = text;
}

function panelLocal(panelIndex, viewX, viewY) {
  const panel = PANELS[panelIndex];
  let x = viewX - panel.x;
  let y = viewY - panel.y;
  if (state.zoom.on) {
    x = state.zoom.cx + (x - PANEL_W / 2) / 1.7;
    y = state.zoom.cy + (y - PANEL_H / 2) / 1.7;
  }
  return { x, y };
}

function handleButton(id, now) {
  playClick();
  if (id === 'hint') useHint(state, now);
  else if (id === 'zoom') {
    state.zoom.on = !state.zoom.on;
    if (state.zoom.on) {
      state.zoom.cx = state.crosshair.x;
      state.zoom.cy = state.crosshair.y;
    }
    state.message = state.zoom.on
      ? 'Zoomed in on both pictures — click near an edge to look around'
      : '';
  } else if (id === 'pause') {
    if (state.screen === 'play') state.paused = !state.paused;
  } else if (id === 'menu') {
    state.screen = 'menu';
    state.paused = false;
  } else if (id === 'mute') {
    setMuted(!isMuted());
  } else if (id === 'replay') {
    startLevel(state, state.levelIndex, now);
  } else if (id === 'next') {
    startLevel(state, state.levelIndex + 1, now);
  } else if (id.startsWith('mode:')) {
    state.mode = id.slice(5);
    state.progress.mode = state.mode;
  } else if (id.startsWith('level:')) {
    startLevel(state, Number(id.slice(6)), now);
    announce(`Level ${state.levelIndex + 1}: ${LEVELS[state.levelIndex].name}. ${remaining(state)} differences to find.`);
  }
}

function pointerToView(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

canvas.addEventListener('pointerdown', (event) => {
  canvas.focus();
  const now = performance.now() / 1000;
  const { x, y } = pointerToView(event);
  const hit = [...buttons].reverse().find(
    (b) => x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h,
  );
  if (hit) {
    handleButton(hit.id, now);
    return;
  }
  if (state.screen !== 'play' || state.paused) return;
  for (let i = 0; i < 2; i++) {
    const panel = PANELS[i];
    if (x >= panel.x && x <= panel.x + panel.w && y >= panel.y && y <= panel.y + panel.h) {
      const local = panelLocal(i, x, y);
      state.crosshair = { panel: i, x: local.x, y: local.y, visible: false };
      if (state.zoom.on) {
        // clicking while zoomed recentres both pictures on the click,
        // unless the click itself found a difference
        const before = state.found.size;
        clickPanel(state, i, local.x, local.y, now);
        if (state.found.size === before) {
          state.zoom.cx = Math.max(120, Math.min(PANEL_W - 120, local.x));
          state.zoom.cy = Math.max(100, Math.min(PANEL_H - 100, local.y));
        }
      } else {
        clickPanel(state, i, local.x, local.y, now);
      }
      announce(state.lastLabel || state.message || `${remaining(state)} left.`);
      return;
    }
  }
});

canvas.addEventListener('keydown', (event) => {
  const now = performance.now() / 1000;
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 34 : 14;
  const cross = state.crosshair;
  if (key === 'tab') {
    event.preventDefault();
    cross.panel = 1 - cross.panel;
    cross.visible = true;
  } else if (key === 'arrowleft' || key === 'a') {
    cross.x = Math.max(8, cross.x - step);
    cross.visible = true;
    event.preventDefault();
  } else if (key === 'arrowright' || key === 'd') {
    cross.x = Math.min(PANEL_W - 8, cross.x + step);
    cross.visible = true;
    event.preventDefault();
  } else if (key === 'arrowup' || key === 'w') {
    cross.y = Math.max(8, cross.y - step);
    cross.visible = true;
    event.preventDefault();
  } else if (key === 'arrowdown' || key === 's') {
    cross.y = Math.min(PANEL_H - 8, cross.y + step);
    cross.visible = true;
    event.preventDefault();
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    if (state.screen === 'play' && !state.paused) {
      clickPanel(state, cross.panel, cross.x, cross.y, now);
      announce(state.lastLabel || state.message || `${remaining(state)} left.`);
    }
  } else if (key === 'h') {
    useHint(state, now);
  } else if (key === 'z') {
    handleButton('zoom', now);
  } else if (key === 'p' || key === 'escape') {
    if (state.screen === 'play') state.paused = !state.paused;
  } else if (key === 'm') {
    setMuted(!isMuted());
    state.message = isMuted() ? 'Sound off' : 'Sound on';
  } else if (key === 'r') {
    if (state.screen !== 'menu') startLevel(state, state.levelIndex, now);
  }
  if (state.zoom.on && cross.visible) {
    state.zoom.cx = Math.max(120, Math.min(PANEL_W - 120, cross.x));
    state.zoom.cy = Math.max(100, Math.min(PANEL_H - 100, cross.y));
  }
});

// Deterministic screenshot staging: real gameplay state, frozen clock.
const SHOTS = {
  cover: { level: 0, found: 3, score: 600, combo: 3, timeLeft: 118, hintsLeft: 2 },
  harbor: { level: 1, found: 3, score: 600, combo: 3, timeLeft: 104, hintsLeft: 3 },
  kitchen: { level: 2, found: 4, score: 1000, combo: 4, timeLeft: 96, hintsLeft: 2 },
  garden: { level: 7, found: 5, score: 1500, combo: 5, timeLeft: 72, hintsLeft: 2 },
  menu: null,
};

function stageShot(name) {
  const shot = SHOTS[name];
  if (!shot) return;
  const now = performance.now() / 1000;
  state.mode = 'classic';
  startLevel(state, shot.level, now);
  for (let i = 0; i < shot.found; i++) state.found.add(i);
  state.score = shot.score;
  state.combo = shot.combo;
  state.timeLeft = shot.timeLeft;
  state.hintsLeft = shot.hintsLeft;
  state.lastLabel = LEVELS[shot.level].diffs[shot.found - 1].label;
  state.frozenAt = 2.4;
}

const params = new URLSearchParams(location.search);
const shotName = params.get('shot');
if (shotName) stageShot(shotName);
const levelParam = params.get('level');
if (levelParam !== null && LEVELS[Number(levelParam)]) {
  state.mode = 'classic';
  startLevel(state, Number(levelParam), performance.now() / 1000);
  state.frozenAt = 2.4;
}

function frame() {
  const now = performance.now() / 1000;
  const dt = Math.min(0.05, now - lastNow);
  lastNow = now;
  tick(state, dt, now);
  const t = state.frozenAt !== null ? state.frozenAt : now;
  buttons = draw(ctx, state, t, state.frozenAt !== null ? 10 : now);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);

// Hooks for the maker's verifier: render one panel offscreen and drive
// real clicks, so fairness checks exercise the shipped code paths.
window.__twilight = {
  state,
  LEVELS,
  startLevel: (index) => startLevel(state, index, performance.now() / 1000),
  clickPanel: (panel, x, y) => clickPanel(state, panel, x, y, performance.now() / 1000),
  useHint: () => useHint(state, performance.now() / 1000),
  renderPanel(levelIndex, alt, t) {
    const off = document.createElement('canvas');
    off.width = PANEL_W;
    off.height = PANEL_H;
    LEVELS[levelIndex].paint(off.getContext('2d'), alt, t);
    return off;
  },
};
