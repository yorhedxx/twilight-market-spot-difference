// Travel scenes: Level 4 Rice-Field Station and Level 7 Mountain Village.

import {
  sky, sun, cloud, birds, hills, ground, person, cat, dog, tree, house,
  windowPane, signBoard, balloon, shadow, rnd, flowers, lantern,
} from './paint.js';

function train(c, x, y, alt) {
  // locomotive
  shadow(c, x + 150, y + 6, 220);
  c.fillStyle = '#2e6b4f';
  c.fillRect(x, y - 118, 160, 86);
  c.fillStyle = '#256047';
  c.fillRect(x + 102, y - 168, 66, 136);
  c.fillStyle = '#1d4d39';
  c.fillRect(x + 94, y - 182, 82, 16);
  windowPane(c, x + 114, y - 156, 42, 44, '#fdf3d8');
  c.fillStyle = '#33302c';
  c.fillRect(x + 18, y - 158, 30, 42);
  c.fillRect(x + 10, y - 168, 46, 12);
  // steam puffs are painted by the caller so they can drift with time
  c.fillStyle = '#f2b134';
  c.beginPath();
  c.arc(x + 66, y - 132, 13, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#c94f3d';
  c.fillRect(x - 6, y - 44, 182, 16);
  // difference: the locomotive stripe colour
  c.fillStyle = alt ? '#3a86c8' : '#f2b134';
  c.fillRect(x, y - 92, 160, 13);
  // wheels
  for (const [wx, wr] of [[x + 38, 27], [x + 98, 27], [x + 146, 21]]) {
    c.fillStyle = '#33302c';
    c.beginPath();
    c.arc(wx, y - wr + 4, wr, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#c94f3d';
    c.beginPath();
    c.arc(wx, y - wr + 4, wr * 0.42, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#8a93a3';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(wx - wr + 5, y - wr + 4);
    c.lineTo(wx + wr - 5, y - wr + 4);
    c.stroke();
  }
  // carriage (difference: its colour)
  const cx = x + 186;
  c.fillStyle = alt ? '#7a4a8c' : '#c94f3d';
  c.fillRect(cx, y - 132, 150, 100);
  c.fillStyle = '#6b4423';
  c.beginPath();
  c.moveTo(cx - 8, y - 132);
  c.lineTo(cx + 75, y - 162);
  c.lineTo(cx + 158, y - 132);
  c.closePath();
  c.fill();
  for (let i = 0; i < 3; i++) {
    // difference: the middle carriage window goes dark
    const lit = alt && i === 1 ? '#5b7a99' : '#fdf3d8';
    windowPane(c, cx + 14 + i * 46, y - 116, 34, 42, lit);
  }
  c.fillStyle = 'rgba(255,255,255,0.85)';
  c.fillRect(cx, y - 58, 150, 10);
  for (const wx of [cx + 36, cx + 114]) {
    c.fillStyle = '#33302c';
    c.beginPath();
    c.arc(wx, y - 18, 22, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#8a93a3';
    c.beginPath();
    c.arc(wx, y - 18, 9, 0, Math.PI * 2);
    c.fill();
  }
}

function paintStation(c, alt, t) {
  sky(c, '#7ec8e3', '#cdeffd', '#fdf3d8');
  sun(c, 548, 62, 28);
  cloud(c, 140, 52, 0.85);
  cloud(c, 370, 40, 0.6);
  birds(c, t, 100);
  hills(c, 238, '#8fbf7a', 5, 40);
  hills(c, 282, '#6fae5e', 11, 30);
  // rice terraces
  const terraceCols = ['#a8d86e', '#8fca5e', '#b8e28a', '#7fbe54'];
  for (let i = 0; i < 4; i++) {
    c.fillStyle = terraceCols[i];
    c.fillRect(0, 300 + i * 24, 604, 24);
    c.fillStyle = 'rgba(255,255,255,0.35)';
    const r = rnd(30 + i);
    for (let j = 0; j < 26; j++) c.fillRect(r() * 604, 304 + i * 24 + r() * 14, 22, 3);
  }
  // station shelter and sign (difference: sign words)
  c.fillStyle = '#8a5a2e';
  c.fillRect(36, 300, 10, 104);
  c.fillRect(196, 300, 10, 104);
  c.fillStyle = '#a33b2e';
  c.beginPath();
  c.moveTo(18, 302);
  c.lineTo(121, 258);
  c.lineTo(224, 302);
  c.closePath();
  c.fill();
  signBoard(c, 44, 306, 154, 40, alt ? 'STASIUN SAWAH' : 'STASIUN PADI');
  // bench with a waiting passenger (difference: her hat)
  c.fillStyle = '#8a5a2e';
  c.fillRect(52, 392, 130, 12);
  c.fillRect(62, 404, 10, 30);
  c.fillRect(162, 404, 10, 30);
  person(c, 116, 434, 0.9, {
    shirt: '#e76f9a', bottom: '#38618c', skirt: true,
    hat: alt ? 'cap' : 'bun', hatColour: '#f5b301',
  });
  // suitcase (difference: its colour)
  c.fillStyle = alt ? '#2a9d8f' : '#c94f3d';
  c.fillRect(150, 404, 52, 38);
  c.strokeStyle = '#6b4423';
  c.lineWidth = 3;
  c.strokeRect(150, 404, 52, 38);
  c.beginPath();
  c.moveTo(166, 404);
  c.quadraticCurveTo(176, 388, 186, 404);
  c.stroke();
  c.fillStyle = '#f2e3c6';
  c.fillRect(150, 418, 52, 8);
  // tracks
  ground(c, 448, '#b89a76', 19, 'rgba(120,90,60,0.2)');
  c.fillStyle = '#6b4423';
  for (let x = 4; x < 604; x += 44) c.fillRect(x, 452, 30, 10);
  c.fillStyle = '#8a93a3';
  c.fillRect(0, 448, 604, 6);
  c.fillRect(0, 466, 604, 6);
  // steam drifting from the funnel (identical on both panels)
  c.fillStyle = 'rgba(255,255,255,0.9)';
  for (let i = 0; i < 4; i++) {
    const drift = Math.sin(t * 1.5 + i * 1.8) * 6;
    c.beginPath();
    c.arc(288 + drift - i * 16, 262 - i * 26, 15 + i * 6, 0, Math.PI * 2);
    c.fill();
  }
  train(c, 252, 452, alt);
  // signal post (difference: the lamp colour)
  c.fillStyle = '#33566b';
  c.fillRect(24, 330, 9, 122);
  c.fillStyle = '#2b211c';
  c.fillRect(10, 292, 38, 46);
  c.fillStyle = alt ? '#3f9e4d' : '#e2543e';
  c.beginPath();
  c.arc(29, 306, 9, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = alt ? '#e2543e' : '#3f9e4d';
  c.beginPath();
  c.arc(29, 326, 9, 0, Math.PI * 2);
  c.fill();
  // scarecrow in the field behind the train (difference: missing)
  if (!alt) {
    c.strokeStyle = '#6b4423';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(238, 348);
    c.lineTo(238, 282);
    c.moveTo(204, 300);
    c.lineTo(272, 300);
    c.stroke();
    c.fillStyle = '#3a86c8';
    c.fillRect(220, 288, 36, 42);
    c.fillStyle = '#e8c877';
    c.beginPath();
    c.arc(238, 272, 15, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.moveTo(212, 266);
    c.lineTo(238, 240);
    c.lineTo(264, 266);
    c.closePath();
    c.fill();
  }
  // child waving with a balloon (difference: balloon colour)
  person(c, 232, 492, 0.72, { shirt: '#f2b134', bottom: '#2a9d8f', armUp: true });
  balloon(c, 268, 376, 21, alt ? '#e76f9a' : '#3a86c8');
  flowers(c, 71, 470, 14, ['#ffffff', '#f5b301', '#e76f9a']);
}

function paintMountain(c, alt, t) {
  sky(c, '#8fd0ee', '#cdeffd', '#fdf3d8');
  sun(c, 82, 64, 28);
  cloud(c, 300, 46, 0.8);
  cloud(c, 510, 70, 0.58);
  birds(c, t, 108);
  // big mountain with a snow cap (difference: the cap is smaller)
  c.fillStyle = '#7a8aa3';
  c.beginPath();
  c.moveTo(120, 330);
  c.lineTo(330, 84);
  c.lineTo(540, 330);
  c.closePath();
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.18)';
  c.beginPath();
  c.moveTo(330, 84);
  c.lineTo(540, 330);
  c.lineTo(400, 330);
  c.closePath();
  c.fill();
  c.fillStyle = '#ffffff';
  const cap = alt ? 0.62 : 1;
  c.beginPath();
  c.moveTo(330 - 62 * cap, 84 + 72 * cap);
  c.lineTo(330, 84);
  c.lineTo(330 + 62 * cap, 84 + 72 * cap);
  c.lineTo(330 + 30 * cap, 84 + 52 * cap);
  c.lineTo(330 + 6 * cap, 84 + 74 * cap);
  c.lineTo(330 - 26 * cap, 84 + 50 * cap);
  c.closePath();
  c.fill();
  hills(c, 318, '#6fae5e', 23, 36);
  ground(c, 380, '#7fbe54', 29, 'rgba(40,100,40,0.18)');
  // winding path
  c.fillStyle = '#e8d8ae';
  c.beginPath();
  c.moveTo(268, 500);
  c.quadraticCurveTo(300, 430, 282, 386);
  c.lineTo(322, 386);
  c.quadraticCurveTo(348, 436, 356, 500);
  c.closePath();
  c.fill();
  // village houses (differences: a roof colour, a window lit)
  house(c, 36, 420, 132, 104, '#fff1d6', alt ? '#38618c' : '#a33b2e');
  windowPane(c, 58, 352, 36, 42);
  windowPane(c, 112, 352, 36, 42, alt ? '#ffd94d' : '#bfe6f2');
  c.fillStyle = '#7a4a2c';
  c.fillRect(84, 368, 38, 52);
  house(c, 436, 424, 140, 112, '#f7e3b8', '#2e6b4f');
  windowPane(c, 462, 350, 36, 42);
  windowPane(c, 520, 350, 36, 42);
  c.fillStyle = '#5b3a22';
  c.fillRect(492, 374, 40, 50);
  // chimney on the right house (difference: missing)
  if (!alt) {
    c.fillStyle = '#9c6a4a';
    c.fillRect(528, 238, 28, 54);
    c.fillStyle = '#7c5233';
    c.fillRect(524, 230, 36, 12);
    c.strokeStyle = 'rgba(90,55,25,0.55)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(528, 256);
    c.lineTo(556, 256);
    c.moveTo(528, 274);
    c.lineTo(556, 274);
    c.stroke();
  }
  tree(c, 186, 470, 0.92, '#2f7a4e');
  tree(c, 420, 478, 0.8, '#357a52');
  // pine trees (difference: one fewer)
  const pines = alt ? 2 : 3;
  for (let i = 0; i < pines; i++) {
    const px = 540 + i * 0 + (i - 1) * 34;
    const py = 386 + (i % 2) * 12;
    c.fillStyle = '#6b4423';
    c.fillRect(px - 4, py - 26, 8, 26);
    c.fillStyle = '#256047';
    for (let j = 0; j < 3; j++) {
      c.beginPath();
      c.moveTo(px - 26 + j * 6, py - 22 - j * 26);
      c.lineTo(px, py - 62 - j * 26);
      c.lineTo(px + 26 - j * 6, py - 22 - j * 26);
      c.closePath();
      c.fill();
    }
  }
  // well (difference: bucket colour)
  shadow(c, 330, 452, 52);
  c.fillStyle = '#9c8a76';
  c.fillRect(292, 414, 76, 38);
  c.strokeStyle = 'rgba(80,65,50,0.6)';
  c.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    c.beginPath();
    c.moveTo(292 + i * 19, 414);
    c.lineTo(292 + i * 19, 452);
    c.stroke();
  }
  c.strokeStyle = '#6b4423';
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(298, 414);
  c.lineTo(298, 356);
  c.moveTo(362, 414);
  c.lineTo(362, 356);
  c.stroke();
  c.fillStyle = '#a33b2e';
  c.beginPath();
  c.moveTo(282, 360);
  c.lineTo(330, 326);
  c.lineTo(378, 360);
  c.closePath();
  c.fill();
  c.strokeStyle = '#4a3b2c';
  c.lineWidth = 2.6;
  c.beginPath();
  c.moveTo(330, 356);
  c.lineTo(330, 392);
  c.stroke();
  c.fillStyle = alt ? '#e76f9a' : '#3a86c8';
  c.beginPath();
  c.moveTo(316, 392);
  c.lineTo(344, 392);
  c.lineTo(339, 414);
  c.lineTo(321, 414);
  c.closePath();
  c.fill();
  // villagers and animals
  person(c, 248, 492, 0.96, { shirt: '#c94f6d', bottom: '#38618c', skirt: true, hat: 'bun', basket: true });
  // difference: the man's hat
  person(c, 410, 494, 0.98, {
    shirt: '#e8e3d5', bottom: '#6b4423', hat: alt ? 'cap' : 'cone', hatColour: '#d64541',
  });
  // difference: the goat is missing (drawn as a small white dog-like goat)
  if (!alt) {
    shadow(c, 118, 494, 40);
    c.fillStyle = '#f2ede2';
    c.beginPath();
    c.ellipse(118, 466, 34, 20, 0, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(152, 446, 14, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#c9b896';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(146, 434, 9, Math.PI * 0.9, Math.PI * 1.9);
    c.stroke();
    c.fillStyle = '#f2ede2';
    for (const dx of [-24, -10, 16, 28]) c.fillRect(118 + dx, 478, 8, 16);
    c.fillStyle = '#2b211c';
    c.beginPath();
    c.arc(157, 444, 2.4, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#d9cdb2';
    c.beginPath();
    c.moveTo(150, 458);
    c.lineTo(160, 458);
    c.lineTo(155, 474);
    c.closePath();
    c.fill();
  }
  if (!alt) cat(c, 520, 492, 0.7, '#5b5b66'); // difference: cat missing
  // signpost (difference: its words)
  c.fillStyle = '#6b4423';
  c.fillRect(60, 430, 8, 62);
  signBoard(c, 18, 402, 104, 34, alt ? 'DESA ATAS' : 'DESA GUNUNG');
  lantern(c, 330, 300, 14, alt ? '#2a9d8f' : '#f5b301'); // difference: lantern colour
  flowers(c, 131, 452, 22, ['#ffffff', '#f5b301', '#e76f9a', '#c94f6d']);
}

export const travelLevels = [
  {
    id: 'station',
    name: 'Rice-Field Station',
    sub: 'the little train is leaving soon',
    paint: paintStation,
    diffs: [
      { x: 332, y: 366, r: 44, coverR: 92, kind: 'colour', label: 'The locomotive stripe changed colour' },
      { x: 513, y: 392, r: 40, coverR: 110, kind: 'colour', label: 'The carriage changed colour' },
      { x: 121, y: 326, r: 46, coverR: 88, kind: 'text', label: 'The station sign changed' },
      { x: 116, y: 340, r: 34, kind: 'detail', label: 'Her hat changed' },
      { x: 176, y: 422, r: 34, kind: 'colour', label: 'The suitcase changed colour' },
      { x: 29, y: 316, r: 32, kind: 'colour', label: 'The signal lamps swapped' },
      { x: 238, y: 292, r: 40, kind: 'missing', label: 'The scarecrow left the field' },
      { x: 268, y: 376, r: 30, kind: 'colour', label: 'The balloon changed colour' },
      { x: 515, y: 357, r: 34, kind: 'detail', label: 'A carriage window went dark' },
    ],
  },
  {
    id: 'mountain',
    name: 'Mountain Village',
    sub: 'snow cap, well and wandering goat',
    paint: paintMountain,
    diffs: [
      { x: 330, y: 126, r: 44, coverR: 80, kind: 'detail', label: 'The snow cap shrank' },
      { x: 102, y: 292, r: 44, coverR: 84, kind: 'colour', label: 'A roof changed colour' },
      { x: 130, y: 373, r: 32, kind: 'colour', label: 'A window lit up warm' },
      { x: 542, y: 262, r: 36, kind: 'missing', label: 'The chimney is gone' },
      { x: 540, y: 330, r: 42, coverR: 88, kind: 'count', label: 'A pine tree is missing' },
      { x: 330, y: 402, r: 34, kind: 'colour', label: 'The well bucket changed colour' },
      { x: 410, y: 398, r: 34, kind: 'detail', label: 'His hat changed' },
      { x: 124, y: 462, r: 42, kind: 'missing', label: 'The goat wandered off' },
      { x: 520, y: 468, r: 36, kind: 'missing', label: 'The village cat slipped away' },
      { x: 70, y: 419, r: 40, kind: 'text', label: 'The signpost changed' },
      { x: 330, y: 300, r: 30, kind: 'colour', label: 'The lantern changed colour' },
    ],
  },
];
