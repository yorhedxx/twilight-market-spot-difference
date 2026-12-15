// Rendering for Twilight Market: header with the big remaining counter,
// the two picture panels with numbered gold markers, menus and overlays.
// Buttons are collected while drawing so main.js can route clicks.

import { PANEL_W, PANEL_H } from './paint.js';
import { LEVELS, MODES, level, remaining, formatTime } from './engine.js';
import { isMuted } from './audio.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANELS = [
  { x: 24, y: 122, w: PANEL_W, h: PANEL_H },
  { x: 652, y: 122, w: PANEL_W, h: PANEL_H },
];

const INK = '#173f3e';
const PAPER = '#fdf6e0';
const GOLD = '#f5b301';

export function roundRect(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.lineTo(x + w - r, y);
  c.quadraticCurveTo(x + w, y, x + w, y + r);
  c.lineTo(x + w, y + h - r);
  c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  c.lineTo(x + r, y + h);
  c.quadraticCurveTo(x, y + h, x, y + h - r);
  c.lineTo(x, y + r);
  c.quadraticCurveTo(x, y, x + r, y);
  c.closePath();
}

function pill(c, x, y, w, h, fill, stroke) {
  roundRect(c, x, y, w, h, h / 2);
  c.fillStyle = fill;
  c.fill();
  if (stroke) {
    c.strokeStyle = stroke;
    c.lineWidth = 2.4;
    c.stroke();
  }
}

function button(c, buttons, id, x, y, w, h, label, opt = {}) {
  pill(c, x, y, w, h, opt.fill || '#ffffff', opt.stroke || 'rgba(23,63,62,0.35)');
  c.fillStyle = opt.fg || INK;
  c.font = `bold ${opt.size || 19}px Georgia, serif`;
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(label, x + w / 2, y + h / 2 + 1);
  buttons.push({ id, x, y, w, h });
}

function drawHeader(c, state, buttons) {
  const grad = c.createLinearGradient(0, 0, 0, 112);
  grad.addColorStop(0, '#1d5c5a');
  grad.addColorStop(1, '#14403f');
  c.fillStyle = grad;
  c.fillRect(0, 0, VIEW_W, 112);
  c.fillStyle = GOLD;
  c.fillRect(0, 108, VIEW_W, 4);
  const lv = level(state);
  c.textAlign = 'left';
  c.textBaseline = 'middle';
  c.fillStyle = '#ffd94d';
  c.font = 'bold 30px Georgia, serif';
  c.fillText(`Level ${state.levelIndex + 1} · ${lv.name}`, 28, 36);
  c.fillStyle = 'rgba(253,246,224,0.85)';
  c.font = 'italic 19px Georgia, serif';
  c.fillText(lv.sub, 28, 70);
  // the big remaining counter, readable even on a contact sheet
  const left = remaining(state);
  pill(c, 520, 14, 240, 66, '#e2543e', '#ffd94d');
  c.fillStyle = '#ffffff';
  c.font = 'bold 44px Georgia, serif';
  c.textAlign = 'center';
  c.fillText(`${left} LEFT`, 640, 49);
  c.font = 'bold 16px Georgia, serif';
  c.fillStyle = 'rgba(253,246,224,0.9)';
  c.fillText(`found ${state.found.size} of ${lv.diffs.length}`, 640, 96);
  // score, timer, hints on the right
  c.textAlign = 'right';
  c.fillStyle = '#fdf6e0';
  c.font = 'bold 25px Georgia, serif';
  const clock = state.timeTotal > 0 ? formatTime(state.timeLeft) : 'no timer';
  c.fillText(`Score ${state.score}   ${clock}`, 1252, 34);
  c.font = '19px Georgia, serif';
  c.fillStyle = 'rgba(253,246,224,0.9)';
  const combo = state.combo > 1 ? `   combo x${state.combo}` : '';
  c.fillText(`${MODES[state.mode].name} · hints ${state.hintsLeft}${combo}`, 1252, 66);
  button(c, buttons, 'hint', 884, 78, 86, 30, 'Hint (H)', { size: 16 });
  button(c, buttons, 'zoom', 978, 78, 86, 30, state.zoom.on ? 'Zoom on' : 'Zoom (Z)', { size: 16 });
  button(c, buttons, 'pause', 1072, 78, 86, 30, state.paused ? 'Resume' : 'Pause', { size: 16 });
  button(c, buttons, 'menu', 1166, 78, 86, 30, 'Levels', { size: 16 });
  // timer bar
  if (state.timeTotal > 0) {
    const frac = Math.max(0, state.timeLeft / state.timeTotal);
    c.fillStyle = 'rgba(255,255,255,0.22)';
    c.fillRect(28, 90, 430, 10);
    c.fillStyle = frac > 0.45 ? '#7ed491' : frac > 0.2 ? '#f5b301' : '#e2543e';
    c.fillRect(28, 90, 430 * frac, 10);
  }
}

function drawMarker(c, x, y, r, number, now) {
  const pulse = 1 + Math.sin(now * 3.2 + number) * 0.035;
  c.save();
  c.translate(x, y);
  c.scale(pulse, pulse);
  c.strokeStyle = 'rgba(90,50,0,0.9)';
  c.lineWidth = 8;
  c.beginPath();
  c.arc(0, 0, r, 0, Math.PI * 2);
  c.stroke();
  c.strokeStyle = GOLD;
  c.lineWidth = 5;
  c.beginPath();
  c.arc(0, 0, r, 0, Math.PI * 2);
  c.stroke();
  // numbered badge at the top of the ring
  c.fillStyle = '#e2543e';
  c.beginPath();
  c.arc(0, -r, 15, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#ffffff';
  c.lineWidth = 2.6;
  c.stroke();
  c.fillStyle = '#ffffff';
  c.font = 'bold 18px Georgia, serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(String(number), 0, -r + 1);
  c.restore();
}

function drawPanel(c, state, panelIndex, t, now) {
  const panel = PANELS[panelIndex];
  const lv = level(state);
  let shakeX = 0;
  if (state.shakePanel === panelIndex && now < state.shakeUntil) {
    shakeX = Math.sin(now * 90) * 5 * (state.shakeUntil - now);
  }
  c.save();
  roundRect(c, panel.x - 5, panel.y - 5, panel.w + 10, panel.h + 10, 14);
  c.fillStyle = '#ffffff';
  c.shadowColor = 'rgba(0,0,0,0.35)';
  c.shadowBlur = 18;
  c.shadowOffsetY = 6;
  c.fill();
  c.restore();
  c.save();
  roundRect(c, panel.x, panel.y, panel.w, panel.h, 9);
  c.clip();
  c.translate(panel.x + shakeX, panel.y);
  if (state.zoom.on) {
    const scale = 1.7;
    c.translate(PANEL_W / 2, PANEL_H / 2);
    c.scale(scale, scale);
    c.translate(-state.zoom.cx, -state.zoom.cy);
  }
  lv.paint(c, panelIndex === 1, t);
  c.restore();
  // markers and effects live in panel space, above the picture
  c.save();
  roundRect(c, panel.x, panel.y, panel.w, panel.h, 9);
  c.clip();
  c.translate(panel.x + shakeX, panel.y);
  const zoomScale = state.zoom.on ? 1.7 : 1;
  const toView = (x, y) => state.zoom.on
    ? [PANEL_W / 2 + (x - state.zoom.cx) * zoomScale, PANEL_H / 2 + (y - state.zoom.cy) * zoomScale]
    : [x, y];
  let number = 0;
  lv.diffs.forEach((diff, i) => {
    if (!state.found.has(i)) return;
    number += 1;
    const [mx, my] = toView(diff.x, diff.y);
    drawMarker(c, mx, my, Math.max(27, Math.min(46, diff.r * 0.78)) * (state.zoom.on ? 1.25 : 1), number, now);
  });
  if (state.screen === 'lose') {
    lv.diffs.forEach((diff, i) => {
      if (state.found.has(i)) return;
      const [mx, my] = toView(diff.x, diff.y);
      c.strokeStyle = 'rgba(226,84,62,0.95)';
      c.lineWidth = 3.4;
      c.setLineDash([8, 6]);
      c.beginPath();
      c.arc(mx, my, Math.max(27, Math.min(46, diff.r * 0.78)), 0, Math.PI * 2);
      c.stroke();
      c.setLineDash([]);
    });
  }
  if (state.hintStage > 0 && state.hintIndex >= 0) {
    const diff = lv.diffs[state.hintIndex];
    const [hx, hy] = toView(diff.x, diff.y);
    const pulse = 0.65 + Math.sin(now * 6) * 0.35;
    c.strokeStyle = `rgba(58,134,200,${pulse})`;
    c.lineWidth = 5;
    if (state.hintStage === 1) {
      const zx = diff.x < PANEL_W / 2 ? 8 : PANEL_W / 2 + 8;
      const zy = diff.y < PANEL_H / 2 ? 8 : PANEL_H / 2 + 8;
      roundRect(c, zx, zy, PANEL_W / 2 - 16, PANEL_H / 2 - 16, 16);
      c.stroke();
    } else {
      c.beginPath();
      c.arc(hx, hy, diff.r + 12 + Math.sin(now * 6) * 5, 0, Math.PI * 2);
      c.stroke();
    }
  }
  for (const e of state.effects) {
    const age = now - e.born;
    const frac = age / e.life;
    if (e.kind === 'particle') {
      const [px, py] = toView(e.x + e.vx * age, e.y + e.vy * age + 130 * age * age);
      c.globalAlpha = 1 - frac;
      c.fillStyle = e.colour;
      c.beginPath();
      c.arc(px, py, 4.6 * (1 - frac) + 1.4, 0, Math.PI * 2);
      c.fill();
      c.globalAlpha = 1;
    } else if (e.kind === 'miss' && e.panel === panelIndex) {
      const [mx, my] = toView(e.x, e.y);
      c.globalAlpha = 1 - frac * 0.6;
      c.strokeStyle = '#e2543e';
      c.lineWidth = 6;
      c.lineCap = 'round';
      const s = 17;
      c.beginPath();
      c.moveTo(mx - s, my - s);
      c.lineTo(mx + s, my + s);
      c.moveTo(mx + s, my - s);
      c.lineTo(mx - s, my + s);
      c.stroke();
      c.globalAlpha = 1;
    } else if (e.kind === 'floater' && e.panel === panelIndex) {
      const [fx, fy] = toView(e.x, e.y - age * 46);
      c.globalAlpha = 1 - frac;
      c.font = 'bold 30px Georgia, serif';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.lineWidth = 5;
      c.strokeStyle = 'rgba(90,50,0,0.85)';
      c.strokeText(e.text, fx, fy);
      c.fillStyle = '#ffd94d';
      c.fillText(e.text, fx, fy);
      c.globalAlpha = 1;
    }
  }
  if (state.crosshair.visible && state.crosshair.panel === panelIndex) {
    const [cx, cy] = toView(state.crosshair.x, state.crosshair.y);
    c.strokeStyle = '#173f3e';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(cx, cy, 22, 0, Math.PI * 2);
    c.stroke();
    c.strokeStyle = GOLD;
    c.lineWidth = 2;
    c.beginPath();
    c.arc(cx, cy, 22, 0, Math.PI * 2);
    c.stroke();
    c.fillStyle = '#e2543e';
    c.beginPath();
    c.arc(cx, cy, 3.4, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#173f3e';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(cx - 32, cy);
    c.lineTo(cx - 14, cy);
    c.moveTo(cx + 14, cy);
    c.lineTo(cx + 32, cy);
    c.moveTo(cx, cy - 32);
    c.lineTo(cx, cy - 14);
    c.moveTo(cx, cy + 14);
    c.lineTo(cx, cy + 32);
    c.stroke();
  }
  c.restore();
  // picture tag
  pill(c, panel.x + 14, panel.y + 12, 118, 30, 'rgba(23,63,62,0.82)');
  c.fillStyle = '#fdf6e0';
  c.font = 'bold 16px Georgia, serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(panelIndex === 0 ? 'ORIGINAL' : 'CHANGED', panel.x + 73, panel.y + 28);
}

function drawBottom(c, state) {
  c.fillStyle = '#14403f';
  c.fillRect(0, 634, VIEW_W, 86);
  c.fillStyle = GOLD;
  c.fillRect(0, 634, VIEW_W, 4);
  const text = state.message || state.lastLabel
    || 'Click a difference on either picture — the gold ring marks it on both.';
  pill(c, 290, 646, 700, 42, '#fdf6e0');
  c.fillStyle = INK;
  c.font = 'bold 21px Georgia, serif';
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, 640, 668);
  c.fillStyle = 'rgba(253,246,224,0.82)';
  c.font = '16px Georgia, serif';
  c.fillText(
    'Mouse or arrows + Enter · Tab switches picture · H hint · Z zoom · P pause · M mute · R restart',
    640, 704,
  );
}

function stars(c, x, y, earned, size = 17) {
  for (let i = 0; i < 3; i++) {
    const sx = x + i * (size * 2 + 5);
    c.fillStyle = i < earned ? GOLD : 'rgba(23,63,62,0.22)';
    c.beginPath();
    for (let p = 0; p < 10; p++) {
      const a = (p / 10) * Math.PI * 2 - Math.PI / 2;
      const rad = p % 2 ? size * 0.46 : size;
      const px = sx + Math.cos(a) * rad;
      const py = y + Math.sin(a) * rad;
      if (p === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
  }
}

function drawMenu(c, state, t, buttons) {
  const grad = c.createLinearGradient(0, 0, 0, VIEW_H);
  grad.addColorStop(0, '#7ec8e3');
  grad.addColorStop(0.55, '#f7c873');
  grad.addColorStop(1, '#f29b5c');
  c.fillStyle = grad;
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  // a living preview of the market behind the title card
  c.save();
  c.globalAlpha = 0.5;
  c.translate(338, 150);
  LEVELS[0].paint(c, false, t);
  c.restore();
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = INK;
  c.font = 'bold 76px Georgia, serif';
  c.fillText('Twilight Market', 640, 84);
  c.font = 'italic 30px Georgia, serif';
  c.fillStyle = '#7a3b12';
  c.fillText('spot the difference · eight scenes · seventy-seven changes', 640, 140);
  // mode picker
  const modes = Object.keys(MODES);
  modes.forEach((mode, i) => {
    const active = state.mode === mode;
    button(c, buttons, `mode:${mode}`, 440 + i * 140, 176, 128, 42, MODES[mode].name, {
      fill: active ? '#e2543e' : '#ffffff',
      fg: active ? '#ffffff' : INK,
      size: 20,
    });
  });
  // level cards
  LEVELS.forEach((lv, i) => {
    const x = 84 + (i % 4) * 286;
    const y = 244 + Math.floor(i / 4) * 168;
    roundRect(c, x, y, 262, 148, 16);
    c.fillStyle = 'rgba(253,246,224,0.96)';
    c.fill();
    c.strokeStyle = 'rgba(122,59,18,0.45)';
    c.lineWidth = 2.4;
    c.stroke();
    c.fillStyle = '#e2543e';
    c.font = 'bold 21px Georgia, serif';
    c.textAlign = 'left';
    c.fillText(`Level ${i + 1}`, x + 20, y + 30);
    c.fillStyle = INK;
    c.font = 'bold 25px Georgia, serif';
    c.fillText(lv.name, x + 20, y + 64);
    c.font = '18px Georgia, serif';
    c.fillStyle = '#6b5a43';
    c.fillText(`${lv.diffs.length} differences`, x + 20, y + 94);
    stars(c, x + 38, y + 124, state.progress.stars[i] || 0, 14);
    buttons.push({ id: `level:${i}`, x, y, w: 262, h: 148 });
  });
  const totalStars = state.progress.stars.reduce((a, b) => a + b, 0);
  c.textAlign = 'center';
  c.fillStyle = INK;
  c.font = 'bold 22px Georgia, serif';
  c.fillText(
    totalStars > 0 ? `Stars earned: ${totalStars} of 24 — pick a scene to play` : 'Pick a scene to play',
    640, 618,
  );
  c.font = '17px Georgia, serif';
  c.fillStyle = '#5b4632';
  c.fillText('Relaxed has no timer · Classic is the market at dusk · Expert shrinks your click and the clock', 640, 652);
  button(c, buttons, 'mute', 1150, 664, 104, 38, isMuted() ? 'Sound off' : 'Sound on', { size: 16 });
}

function drawOverlayCard(c, state, buttons, title, lines, actions) {
  c.fillStyle = 'rgba(20,45,44,0.55)';
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  roundRect(c, 390, 196, 500, 330, 22);
  c.fillStyle = PAPER;
  c.fill();
  c.strokeStyle = GOLD;
  c.lineWidth = 4;
  c.stroke();
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillStyle = INK;
  c.font = 'bold 44px Georgia, serif';
  c.fillText(title, 640, 248);
  if (state.screen === 'win') stars(c, 582, 302, state.starsEarned || 1, 24);
  c.font = '22px Georgia, serif';
  c.fillStyle = '#4a3b2c';
  lines.forEach((line, i) => c.fillText(line, 640, 348 + i * 32));
  actions.forEach((action, i) => {
    button(c, buttons, action.id, 640 - actions.length * 86 + i * 172, 452, 160, 50, action.label, {
      fill: action.primary ? '#e2543e' : '#ffffff',
      fg: action.primary ? '#ffffff' : INK,
      size: 20,
    });
  });
}

export function draw(c, state, t, now) {
  const buttons = [];
  if (state.screen === 'menu') {
    drawMenu(c, state, t, buttons);
    return buttons;
  }
  c.fillStyle = '#e9dcc0';
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  drawHeader(c, state, buttons);
  drawPanel(c, state, 0, t, now);
  drawPanel(c, state, 1, t, now);
  drawBottom(c, state);
  if (state.paused && state.screen === 'play') {
    drawOverlayCard(c, state, buttons, 'Paused', [
      'The market waits for you.',
      `Score ${state.score} · ${remaining(state)} still hiding`,
    ], [
      { id: 'pause', label: 'Resume', primary: true },
      { id: 'menu', label: 'Levels' },
    ]);
  } else if (state.screen === 'win') {
    const last = state.levelIndex === LEVELS.length - 1;
    drawOverlayCard(c, state, buttons, last ? 'Market Champion!' : 'Scene Complete!', [
      `Score ${state.score}${state.timeBonus ? ` (time bonus +${state.timeBonus})` : ''}`,
      `Mistakes ${state.mistakes} · hints used ${state.hintsUsed}`,
      last ? 'Every scene solved — replay for three stars everywhere.' : 'The next scene hides even subtler changes.',
    ], last
      ? [{ id: 'replay', label: 'Replay' }, { id: 'menu', label: 'Levels', primary: true }]
      : [
        { id: 'replay', label: 'Replay' },
        { id: 'next', label: 'Next Scene', primary: true },
        { id: 'menu', label: 'Levels' },
      ]);
    for (const e of state.effects) {
      if (e.kind !== 'confetti') continue;
      const age = now - e.born;
      c.save();
      c.translate(e.x + e.vx * age, e.y + e.vy * age);
      c.rotate(age * 4 + e.x);
      c.fillStyle = e.colour;
      c.fillRect(-6, -3, 12, 6);
      c.restore();
    }
  } else if (state.screen === 'lose') {
    drawOverlayCard(c, state, buttons, 'Time Up!', [
      `${remaining(state)} differences were still hiding —`,
      'they are ringed in dashed red on both pictures.',
      `Score ${state.score} · found ${state.found.size} of ${level(state).diffs.length}`,
    ], [
      { id: 'replay', label: 'Try Again', primary: true },
      { id: 'menu', label: 'Levels' },
    ]);
  }
  return buttons;
}
