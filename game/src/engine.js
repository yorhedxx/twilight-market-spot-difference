// Game rules for Twilight Market: levels, modes, finds, misses, hints,
// timer, combo scoring and stars. Rendering lives in hud.js; this file
// only decides what a click means.

import { townLevels } from './scenes-town.js';
import { waterLevels } from './scenes-water.js';
import { homeLevels } from './scenes-home.js';
import { travelLevels } from './scenes-travel.js';
import { playFind, playMiss, playHint, playWin, playLose } from './audio.js';

// Difficulty rises by difference count: 8, 8, 9, 9, 10, 10, 11, 12.
export const LEVELS = [
  townLevels[0],   // 1 Twilight Market, 8
  waterLevels[0],  // 2 Harbor Morning, 8
  homeLevels[0],   // 3 Warung Kitchen, 9
  travelLevels[0], // 4 Rice-Field Station, 9
  waterLevels[1],  // 5 Beach Festival, 10
  townLevels[1],   // 6 Bakery Street, 10
  travelLevels[1], // 7 Mountain Village, 11
  homeLevels[1],   // 8 Garden Party, 12
];

export const MODES = {
  relaxed: { name: 'Relaxed', time: () => 0, radius: 1.15, missPenalty: 0 },
  classic: { name: 'Classic', time: (i) => 150 - i * 6, radius: 1.0, missPenalty: 5 },
  expert: { name: 'Expert', time: (i) => 100 - i * 4, radius: 0.82, missPenalty: 5 },
};

const SAVE_KEY = 'twilight-market-progress-v1';

export function loadProgress() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.stars)) return parsed;
    }
  } catch {
    // file:// or private mode: progress simply does not persist
  }
  return { stars: LEVELS.map(() => 0), mode: 'classic' };
}

export function saveProgress(progress) {
  try {
    localStorage.setItem(SAVE_KEY, JSON.stringify(progress));
  } catch {
    // storage unavailable; the game still plays
  }
}

export function createState() {
  const progress = loadProgress();
  return {
    screen: 'menu', // menu | play | win | lose
    paused: false,
    mode: MODES[progress.mode] ? progress.mode : 'classic',
    levelIndex: 0,
    found: new Set(),
    score: 0,
    combo: 0,
    mistakes: 0,
    missStreak: 0,
    hintsLeft: 3,
    hintsUsed: 0,
    hintStage: 0, // 0 none, 1 zone shown, 2 exact ring shown
    hintIndex: -1,
    hintUntil: 0,
    timeLeft: 0,
    timeTotal: 0,
    lastLabel: '',
    message: '',
    effects: [], // particles, floaters, miss crosses
    zoom: { on: false, cx: 302, cy: 250 },
    crosshair: { panel: 0, x: 302, y: 250, visible: false },
    shakeUntil: 0,
    shakePanel: -1,
    lastMissAt: -10,
    frozenAt: null, // screenshot staging freezes the ambient clock
    progress,
    startedAt: 0,
  };
}

export function level(state) {
  return LEVELS[state.levelIndex];
}

export function remaining(state) {
  return level(state).diffs.length - state.found.size;
}

export function startLevel(state, index, now) {
  state.levelIndex = Math.max(0, Math.min(LEVELS.length - 1, index));
  state.screen = 'play';
  state.paused = false;
  state.found = new Set();
  state.score = 0;
  state.combo = 0;
  state.mistakes = 0;
  state.missStreak = 0;
  state.hintsLeft = 3;
  state.hintsUsed = 0;
  state.hintStage = 0;
  state.hintIndex = -1;
  state.timeTotal = MODES[state.mode].time(state.levelIndex);
  state.timeLeft = state.timeTotal;
  state.lastLabel = '';
  state.message = '';
  state.effects = [];
  state.zoom = { on: false, cx: 302, cy: 250 };
  state.crosshair = { panel: 0, x: 302, y: 250, visible: false };
  state.startedAt = now;
}

function burst(state, x, y, now) {
  for (let i = 0; i < 16; i++) {
    const angle = (i / 16) * Math.PI * 2;
    state.effects.push({
      kind: 'particle', x, y,
      vx: Math.cos(angle) * (46 + (i % 4) * 16),
      vy: Math.sin(angle) * (46 + (i % 3) * 18) - 26,
      born: now, life: 0.75,
      colour: ['#ffd94d', '#f5b301', '#ffffff', '#7ec8e3'][i % 4],
    });
  }
}

function finishLevel(state, now) {
  state.screen = 'win';
  const timeBonus = state.timeTotal > 0 ? Math.round(state.timeLeft) * 5 : 0;
  state.score += timeBonus;
  state.timeBonus = timeBonus;
  let stars = 1;
  if (state.mistakes <= 3 && state.hintsUsed <= 1) stars = 2;
  if (state.mistakes === 0 && state.hintsUsed === 0) stars = 3;
  if (state.mode === 'relaxed') stars = Math.min(stars, 2);
  state.starsEarned = stars;
  if (stars > (state.progress.stars[state.levelIndex] || 0)) {
    state.progress.stars[state.levelIndex] = stars;
  }
  state.progress.mode = state.mode;
  saveProgress(state.progress);
  playWin();
  for (let i = 0; i < 42; i++) {
    state.effects.push({
      kind: 'confetti',
      x: 120 + (i * 53) % 1040,
      y: -20 - (i % 7) * 26,
      vx: ((i * 29) % 41) - 20,
      vy: 90 + (i % 5) * 26,
      born: now, life: 2.6,
      colour: ['#e2543e', '#f5b301', '#2a9d8f', '#e76f9a', '#3a86c8'][i % 5],
    });
  }
}

// A click at panel-local coordinates (604x500 space) on either picture.
export function clickPanel(state, panel, x, y, now) {
  if (state.screen !== 'play' || state.paused) return 'ignored';
  const diffs = level(state).diffs;
  const radiusScale = MODES[state.mode].radius;
  let best = -1;
  let bestDist = Infinity;
  diffs.forEach((diff, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(x - diff.x, y - diff.y);
    if (dist <= diff.r * radiusScale && dist < bestDist) {
      best = i;
      bestDist = dist;
    }
  });
  if (best >= 0) {
    state.found.add(best);
    state.combo += 1;
    state.missStreak = 0;
    const points = 100 * state.combo;
    state.score += points;
    state.lastLabel = diffs[best].label;
    state.message = '';
    if (state.hintIndex === best) {
      state.hintStage = 0;
      state.hintIndex = -1;
    }
    burst(state, diffs[best].x, diffs[best].y, now);
    state.effects.push({
      kind: 'floater', x: diffs[best].x, y: diffs[best].y - 44,
      text: `+${points}`, born: now, life: 1.1, panel,
    });
    playFind(state.combo);
    if (remaining(state) === 0) finishLevel(state, now);
    return 'found';
  }
  // A miss: red cross, small shake, time penalty, combo broken. Rapid
  // repeat clicks inside the grace window do not stack penalties.
  if (now - state.lastMissAt < 0.9) return 'grace';
  state.lastMissAt = now;
  state.mistakes += 1;
  state.missStreak += 1;
  state.combo = 0;
  const penalty = MODES[state.mode].missPenalty;
  if (penalty > 0 && state.timeTotal > 0) {
    state.timeLeft = Math.max(0, state.timeLeft - penalty);
  }
  state.effects.push({ kind: 'miss', x, y, panel, born: now, life: 0.8 });
  state.shakeUntil = now + 0.32;
  state.shakePanel = panel;
  state.message = penalty > 0 ? `Not there — minus ${penalty} seconds` : 'Not there — keep looking';
  playMiss();
  if (state.missStreak >= 3 && state.hintsLeft > 0) {
    state.missStreak = 0;
    useHint(state, now, true);
    state.message = 'Three misses — a free hint lights the way';
  }
  if (state.timeTotal > 0 && state.timeLeft <= 0) {
    state.screen = 'lose';
    playLose();
  }
  return 'miss';
}

// Two-stage hint: first press rings the quadrant, second press rings the
// exact difference. One hint token covers both stages of one target.
export function useHint(state, now, free = false) {
  if (state.screen !== 'play' || state.paused) return false;
  const open = level(state).diffs
    .map((diff, i) => i)
    .filter((i) => !state.found.has(i));
  if (open.length === 0) return false;
  if (state.hintStage === 1 && state.hintIndex >= 0 && !state.found.has(state.hintIndex)) {
    state.hintStage = 2;
    state.hintUntil = now + 2.4;
    playHint();
    return true;
  }
  if (!free && state.hintsLeft <= 0) {
    state.message = 'No hints left on this level';
    return false;
  }
  if (!free) {
    state.hintsLeft -= 1;
    state.hintsUsed += 1;
    state.score = Math.max(0, state.score - 150);
  }
  state.hintIndex = open[0];
  state.hintStage = 1;
  state.hintUntil = now + 2.4;
  state.message = 'Hint: look inside the glowing zone — press H again to pinpoint';
  playHint();
  return true;
}

export function tick(state, dt, now) {
  state.effects = state.effects.filter((e) => now - e.born < e.life);
  if (state.hintStage > 0 && now > state.hintUntil) {
    state.hintStage = 0;
    state.hintIndex = -1;
  }
  if (state.screen !== 'play' || state.paused || state.frozenAt !== null) return;
  if (state.timeTotal > 0) {
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      state.screen = 'lose';
      playLose();
    }
  }
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
