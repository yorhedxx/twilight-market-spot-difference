// Town scenes: Level 1 Twilight Market and Level 6 Bakery Street.
// Each painter receives `alt`: false draws the left picture, true draws
// the right picture with that level's designed differences applied.

import {
  sky, sun, cloud, birds, ground, person, cat, lanternString, lantern,
  signBoard, crate, balloon, house, windowPane, tree, shadow, rnd,
} from './paint.js';

function awning(c, x, y, w, colour) {
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? '#fff6e3' : colour;
    const sx = x + (w / 8) * i;
    c.beginPath();
    c.moveTo(sx, y);
    c.lineTo(sx + w / 8, y);
    c.lineTo(sx + w / 8 + 8, y + 34);
    c.lineTo(sx - 4, y + 34);
    c.closePath();
    c.fill();
    c.beginPath();
    c.arc(sx + w / 16 + 2, y + 34, w / 16, 0, Math.PI);
    c.fill();
  }
  c.strokeStyle = 'rgba(90,50,20,0.35)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x - 4, y + 34);
  c.lineTo(x + w + 8, y + 34);
  c.stroke();
}

function stall(c, x, y, w, counter, posts = '#7c5233') {
  c.fillStyle = posts;
  c.fillRect(x + 6, y, 9, 150);
  c.fillRect(x + w - 15, y, 9, 150);
  c.fillStyle = counter;
  c.fillRect(x - 4, y + 108, w + 8, 52);
  c.fillStyle = 'rgba(255,255,255,0.28)';
  c.fillRect(x - 4, y + 108, w + 8, 9);
  c.strokeStyle = 'rgba(80,45,15,0.5)';
  c.lineWidth = 2;
  for (let i = 1; i < 5; i++) {
    c.beginPath();
    c.moveTo(x + (w / 5) * i, y + 116);
    c.lineTo(x + (w / 5) * i, y + 158);
    c.stroke();
  }
}

function jars(c, x, y, colours) {
  colours.forEach((colour, i) => {
    const jx = x + i * 34;
    c.fillStyle = 'rgba(255,255,255,0.75)';
    c.fillRect(jx, y - 34, 26, 34);
    c.fillStyle = colour;
    c.fillRect(jx + 3, y - 26, 20, 23);
    c.fillStyle = '#8a3b12';
    c.fillRect(jx - 2, y - 40, 30, 7);
  });
}

function paintMarket(c, alt, t) {
  sky(c, '#7ec8e3', '#f7c873', '#f29b5c');
  sun(c, 86, 74, 30);
  cloud(c, 250, 52, 0.8, 'rgba(255,244,220,0.9)');
  cloud(c, 500, 40, 0.62, 'rgba(255,244,220,0.85)');
  birds(c, t, 66, '#7a4a35');
  // distant rooftops
  c.fillStyle = '#c96f4a';
  for (const [x, w, h] of [[-10, 130, 92], [120, 110, 76], [386, 120, 84], [500, 120, 98]]) {
    c.fillRect(x, 238 - h, w, h);
    c.fillStyle = '#9c4a30';
    c.beginPath();
    c.moveTo(x - 8, 238 - h);
    c.lineTo(x + w / 2, 238 - h - 34);
    c.lineTo(x + w + 8, 238 - h);
    c.closePath();
    c.fill();
    c.fillStyle = '#c96f4a';
  }
  ground(c, 360, '#e8b06e', 41, 'rgba(150,90,40,0.16)');
  c.fillStyle = '#d99a55';
  c.fillRect(0, 360, 604, 12);
  lanternString(c, 8, 26, 596, 18, 9, t, ['#e2543e', '#f5b301', '#2a9d8f', '#e76f9a']);
  // centre back stall with the noodle sign (difference: sign text)
  stall(c, 222, 196, 164, '#8a5a2e');
  awning(c, 214, 176, 180, '#2a9d8f');
  signBoard(c, 232, 116, 144, 42, alt ? 'MIE REBUS' : 'MIE GORENG');
  person(c, 304, 356, 0.82, { shirt: '#f2e3c6', bottom: '#5b7a99', hat: 'cone' });
  jars(c, 238, 306, ['#e2543e', '#f5b301', '#3f9e4d']);
  // left satay stall
  stall(c, 26, 226, 176, '#a35a2c');
  awning(c, 18, 204, 192, '#d64541');
  signBoard(c, 52, 150, 124, 40, 'SATE AYAM');
  person(c, 116, 382, 0.9, { shirt: '#38618c', bottom: '#4a3b2c' });
  // skewers on the grill
  c.fillStyle = '#4a3b2c';
  c.fillRect(36, 322, 96, 16);
  for (let i = 0; i < 6; i++) {
    c.strokeStyle = '#d9b06c';
    c.lineWidth = 2.4;
    c.beginPath();
    c.moveTo(46 + i * 15, 338);
    c.lineTo(52 + i * 15, 306);
    c.stroke();
    c.fillStyle = '#a35a2c';
    for (let j = 0; j < 3; j++) {
      c.beginPath();
      c.arc(50 + i * 15, 314 + j * 8, 4.6, 0, Math.PI * 2);
      c.fill();
    }
  }
  // right drinks stall (difference: awning colour)
  stall(c, 404, 226, 176, '#7a6a35');
  awning(c, 396, 204, 192, alt ? '#2a9d8f' : '#e76f9a');
  signBoard(c, 438, 150, 112, 40, 'ES TEH');
  person(c, 492, 382, 0.9, { shirt: '#7a4a8c', bottom: '#2e5f8a', hat: 'bun' });
  jars(c, 420, 336, ['#f29b5c', '#a8d86e', '#e76f9a', '#7ec8e3']);
  // one big hanging lantern (difference: its colour)
  lantern(c, 548, 96, 21, alt ? '#3a86c8' : '#e2543e');
  lantern(c, 44, 104, 17, '#f5b301');
  // shoppers
  // difference: the woman's blouse changes colour
  person(c, 150, 478, 1.02, {
    shirt: alt ? '#12808a' : '#8e44ad', bottom: '#c94f6d', skirt: true, hat: 'bun', basket: true,
  });
  // difference: the boy's cap changes colour
  person(c, 352, 482, 0.78, {
    shirt: '#3f9e4d', bottom: '#38618c', hat: 'cap', hatColour: alt ? '#2a9d8f' : '#f5b301', armUp: true,
  });
  person(c, 252, 486, 0.66, { shirt: '#e76f9a', bottom: '#f2e3c6', skirt: true, hat: 'bun' });
  // difference: the girl's balloon is gone on the right
  if (!alt) balloon(c, 252, 330, 24, '#e76f9a');
  person(c, 560, 486, 0.94, { shirt: '#e8e3d5', bottom: '#6b4423', hat: 'cone' });
  // difference: fewer oranges in the crate
  crate(c, 28, 446, 104, 40, '#f28c28', alt ? 5 : 10);
  crate(c, 404, 452, 92, 36, '#c94f3d', 8);
  // difference: the market cat vanishes (in front of the crate, clearly seen)
  if (!alt) cat(c, 424, 494, 0.95, '#8a93a3');
  else shadow(c, 424, 496, 30);
}

function bicycle(c, x, y, colour) {
  c.strokeStyle = '#33302c';
  c.lineWidth = 4;
  for (const dx of [-42, 42]) {
    c.beginPath();
    c.arc(x + dx, y - 26, 26, 0, Math.PI * 2);
    c.stroke();
    c.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI;
      c.beginPath();
      c.moveTo(x + dx - Math.cos(a) * 24, y - 26 - Math.sin(a) * 24);
      c.lineTo(x + dx + Math.cos(a) * 24, y - 26 + Math.sin(a) * 24);
      c.stroke();
    }
    c.lineWidth = 4;
  }
  c.strokeStyle = colour;
  c.lineWidth = 5;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 42, y - 26);
  c.lineTo(x - 8, y - 62);
  c.lineTo(x + 34, y - 60);
  c.lineTo(x + 42, y - 26);
  c.moveTo(x - 8, y - 62);
  c.lineTo(x + 2, y - 26);
  c.lineTo(x + 34, y - 60);
  c.stroke();
  c.strokeStyle = '#33302c';
  c.lineWidth = 4;
  c.beginPath();
  c.moveTo(x - 18, y - 68);
  c.lineTo(x + 2, y - 68);
  c.moveTo(x + 34, y - 60);
  c.lineTo(x + 40, y - 74);
  c.quadraticCurveTo(x + 52, y - 78, x + 54, y - 68);
  c.stroke();
  c.fillStyle = '#b07a3f';
  c.fillRect(x + 38, y - 66, 30, 22);
}

function paintBakery(c, alt, t) {
  sky(c, '#8fd0ee', '#cdeffd', '#fdf3d8');
  sun(c, 540, 62, 27);
  cloud(c, 130, 54, 0.85);
  cloud(c, 360, 38, 0.6);
  birds(c, t, 92);
  ground(c, 408, '#cbb59a', 77, 'rgba(120,90,60,0.16)');
  c.fillStyle = '#b89a76';
  c.fillRect(0, 408, 604, 10);
  const r = rnd(9);
  c.strokeStyle = 'rgba(120,90,60,0.35)';
  c.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    c.beginPath();
    c.moveTo(i * 92 + r() * 10, 418);
    c.lineTo(i * 92 - 26, 500);
    c.stroke();
  }
  // left house
  house(c, 8, 410, 150, 196, '#f7e3b8', '#b5533c');
  windowPane(c, 34, 262, 42, 52);
  windowPane(c, 96, 262, 42, 52, alt ? '#ffd94d' : '#bfe6f2'); // lit window
  c.fillStyle = '#7a4a2c';
  c.fillRect(58, 326, 48, 84);
  c.fillStyle = '#f5b301';
  c.beginPath();
  c.arc(98, 370, 4, 0, Math.PI * 2);
  c.fill();
  // right house
  house(c, 448, 410, 148, 210, '#d9ecf7', '#38618c');
  windowPane(c, 476, 248, 42, 52);
  windowPane(c, 534, 248, 42, 52);
  // difference: flower box under the right window changes colour
  c.fillStyle = '#8a5a2e';
  c.fillRect(528, 306, 56, 14);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = alt ? '#f5b301' : '#e2543e';
    c.beginPath();
    c.arc(536 + i * 11, 302, 6, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = alt ? '#2a9d8f' : '#c94f6d'; // difference: door colour
  c.fillRect(492, 326, 50, 84);
  windowPane(c, 502, 338, 30, 34);
  // the bakery in the middle
  c.fillStyle = '#fff1d6';
  c.fillRect(168, 196, 268, 214);
  c.fillStyle = '#a33b2e';
  c.beginPath();
  c.moveTo(154, 196);
  c.lineTo(302, 116);
  c.lineTo(450, 196);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(90,30,20,0.5)';
  c.lineWidth = 2.4;
  for (let i = 1; i < 4; i++) {
    c.beginPath();
    c.moveTo(154 + i * 37, 196 - i * 20);
    c.lineTo(450 - i * 37, 196 - i * 20);
    c.stroke();
  }
  // chimney with drifting smoke (identical on both panels)
  c.fillStyle = '#9c6a4a';
  c.fillRect(392, 108, 30, 52);
  c.fillStyle = 'rgba(255,255,255,0.85)';
  for (let i = 0; i < 3; i++) {
    const drift = Math.sin(t * 1.2 + i * 2) * 5;
    c.beginPath();
    c.arc(407 + drift + i * 9, 92 - i * 20, 11 + i * 4, 0, Math.PI * 2);
    c.fill();
  }
  // difference: the bakery sign word
  signBoard(c, 202, 206, 200, 46, alt ? 'KUE & ROTI' : 'ROTI SEGAR', '#8a3b12', '#fff3d6');
  awning(c, 182, 262, 240, '#c94f3d');
  // shop window with loaves (difference: one loaf fewer)
  c.fillStyle = '#6b4423';
  c.fillRect(186, 306, 150, 88);
  c.fillStyle = '#f7e8c8';
  c.fillRect(192, 312, 138, 76);
  const loaves = alt ? 5 : 6;
  for (let i = 0; i < loaves; i++) {
    const lx = 214 + (i % 3) * 46;
    const ly = 348 + Math.floor(i / 3) * 32;
    c.fillStyle = '#d99a55';
    c.beginPath();
    c.ellipse(lx, ly, 19, 11, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#a35a2c';
    c.lineWidth = 2.2;
    for (let j = -1; j <= 1; j++) {
      c.beginPath();
      c.moveTo(lx + j * 9 - 4, ly - 7);
      c.lineTo(lx + j * 9 + 2, ly - 1);
      c.stroke();
    }
  }
  // difference: the cat in the bakery doorway vanishes
  c.fillStyle = '#5b7a99';
  c.fillRect(356, 306, 62, 104);
  windowPane(c, 366, 318, 42, 44);
  if (!alt) cat(c, 387, 404, 0.62, '#5b5b66');
  // difference: poster word on the wall
  signBoard(c, 176, 150, 64, 34, alt ? 'TUTUP' : 'BUKA', '#fff3d6', '#38618c');
  // street lamp (difference: lamp colour)
  c.strokeStyle = '#33566b';
  c.lineWidth = 6;
  c.beginPath();
  c.moveTo(128, 470);
  c.lineTo(128, 330);
  c.quadraticCurveTo(128, 312, 148, 310);
  c.stroke();
  c.fillStyle = alt ? '#7ec8e3' : '#ffd94d';
  c.beginPath();
  c.arc(154, 316, 13, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#33566b';
  c.lineWidth = 3;
  c.stroke();
  tree(c, 566, 478, 0.72);
  // people and the bicycle (difference: bicycle colour)
  bicycle(c, 262, 484, alt ? '#2a9d8f' : '#d64541');
  person(c, 448, 484, 0.94, { shirt: '#f2b134', bottom: '#38618c', hat: 'bun', basket: true });
  person(c, 92, 486, 0.8, { shirt: '#7ec8e3', bottom: '#c94f6d', skirt: true });
  // difference: a pigeon on the pavement is missing
  if (!alt) {
    c.fillStyle = '#8a93a3';
    c.beginPath();
    c.ellipse(516, 462, 17, 11, -0.3, 0, Math.PI * 2);
    c.fill();
    c.beginPath();
    c.arc(531, 450, 7.5, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#5b7a99';
    c.beginPath();
    c.moveTo(500, 458);
    c.lineTo(482, 450);
    c.lineTo(502, 468);
    c.closePath();
    c.fill();
    c.fillStyle = '#f28c28';
    c.beginPath();
    c.moveTo(538, 450);
    c.lineTo(546, 453);
    c.lineTo(538, 456);
    c.closePath();
    c.fill();
  }
}

export const townLevels = [
  {
    id: 'market',
    name: 'Twilight Market',
    sub: 'pasar senja — find the changes',
    paint: paintMarket,
    diffs: [
      { x: 304, y: 137, r: 44, kind: 'text', label: 'The noodle sign changed its words' },
      { x: 424, y: 468, r: 38, kind: 'missing', label: 'The market cat vanished' },
      { x: 150, y: 392, r: 36, kind: 'colour', label: 'Her blouse changed colour' },
      { x: 548, y: 96, r: 30, kind: 'colour', label: 'The big lantern changed colour' },
      { x: 80, y: 438, r: 36, kind: 'count', label: 'Oranges went missing from the crate' },
      { x: 352, y: 398, r: 32, kind: 'colour', label: "The boy's cap changed colour" },
      { x: 492, y: 222, r: 42, coverR: 142, kind: 'colour', label: 'The drinks awning changed colour' },
      { x: 252, y: 330, r: 32, coverR: 80, kind: 'missing', label: "The girl's balloon floated away" },
    ],
  },
  {
    id: 'bakery',
    name: 'Bakery Street',
    sub: 'fresh loaves and quiet clues',
    paint: paintBakery,
    diffs: [
      { x: 302, y: 229, r: 48, coverR: 126, kind: 'text', label: 'The bakery sign changed' },
      { x: 117, y: 288, r: 32, kind: 'colour', label: 'A window lit up warm' },
      { x: 556, y: 304, r: 32, kind: 'colour', label: 'The window flowers changed colour' },
      { x: 517, y: 368, r: 36, coverR: 62, kind: 'colour', label: 'The front door changed colour' },
      { x: 262, y: 356, r: 44, coverR: 84, kind: 'count', label: 'A loaf is missing from the window' },
      { x: 387, y: 384, r: 34, kind: 'missing', label: 'The doorway cat slipped away' },
      { x: 208, y: 167, r: 36, kind: 'text', label: 'The little poster changed its word' },
      { x: 154, y: 316, r: 28, kind: 'colour', label: 'The street lamp changed colour' },
      { x: 262, y: 452, r: 44, coverR: 84, kind: 'colour', label: 'The bicycle changed colour' },
      { x: 516, y: 456, r: 30, kind: 'missing', label: 'The pigeon flew off' },
    ],
  },
];
