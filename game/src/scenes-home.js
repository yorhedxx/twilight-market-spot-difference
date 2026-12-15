// Home scenes: Level 3 Warung Kitchen and Level 8 Garden Party.

import {
  sky, sun, cloud, birds, ground, person, cat, dog, tree, lanternString,
  signBoard, bunting, flowers, shadow, rnd, windowPane, balloon,
} from './paint.js';

function pot(c, x, y, w, colour, t, steam = true) {
  if (steam) {
    c.strokeStyle = 'rgba(255,255,255,0.85)';
    c.lineWidth = 4;
    c.lineCap = 'round';
    for (let i = 0; i < 3; i++) {
      const sx = x - w / 4 + i * (w / 4);
      const drift = Math.sin(t * 2.2 + i * 2.1) * 4;
      c.beginPath();
      c.moveTo(sx, y - w * 0.52);
      c.quadraticCurveTo(sx + drift, y - w * 0.78, sx - drift, y - w * 1.02);
      c.stroke();
    }
  }
  c.fillStyle = colour;
  c.beginPath();
  c.moveTo(x - w / 2, y - w * 0.42);
  c.lineTo(x + w / 2, y - w * 0.42);
  c.quadraticCurveTo(x + w / 2, y, x + w * 0.34, y);
  c.lineTo(x - w * 0.34, y);
  c.quadraticCurveTo(x - w / 2, y, x - w / 2, y - w * 0.42);
  c.closePath();
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.35)';
  c.fillRect(x - w / 2, y - w * 0.42, w, 6);
  c.strokeStyle = colour;
  c.lineWidth = 5;
  c.beginPath();
  c.arc(x - w / 2 - 4, y - w * 0.3, 9, Math.PI * 0.4, Math.PI * 1.5);
  c.arc(x + w / 2 + 4, y - w * 0.3, 9, -Math.PI * 0.5, Math.PI * 0.6);
  c.stroke();
}

function paintKitchen(c, alt, t) {
  // warm tiled wall and floor
  c.fillStyle = '#f7e3b8';
  c.fillRect(0, 0, 604, 500);
  c.strokeStyle = 'rgba(190,140,80,0.35)';
  c.lineWidth = 2;
  for (let x = 0; x <= 604; x += 52) {
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, 372);
    c.stroke();
  }
  for (let y = 0; y <= 372; y += 46) {
    c.beginPath();
    c.moveTo(0, y);
    c.lineTo(604, y);
    c.stroke();
  }
  ground(c, 372, '#c98a5a', 83, 'rgba(120,70,35,0.18)');
  c.fillStyle = '#a9743f';
  c.fillRect(0, 372, 604, 10);
  // window with a view (difference: the sun outside is missing)
  c.fillStyle = '#6b4423';
  c.fillRect(428, 36, 140, 150);
  c.save();
  c.beginPath();
  c.rect(436, 44, 124, 134);
  c.clip();
  c.fillStyle = '#bfe6f2';
  c.fillRect(436, 44, 124, 134);
  if (!alt) sun(c, 520, 84, 20);
  cloud(c, 478, 76, 0.42);
  c.fillStyle = '#7fb08a';
  c.beginPath();
  c.moveTo(436, 178);
  c.quadraticCurveTo(498, 128, 560, 166);
  c.lineTo(560, 178);
  c.closePath();
  c.fill();
  c.restore();
  c.strokeStyle = '#6b4423';
  c.lineWidth = 5;
  c.beginPath();
  c.moveTo(498, 44);
  c.lineTo(498, 178);
  c.moveTo(436, 111);
  c.lineTo(560, 111);
  c.stroke();
  // wall clock (difference: the hands tell another time)
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.arc(84, 82, 42, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#8a3b12';
  c.lineWidth = 6;
  c.stroke();
  c.fillStyle = '#33566b';
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2;
    c.beginPath();
    c.arc(84 + Math.cos(a) * 33, 82 + Math.sin(a) * 33, 2.6, 0, Math.PI * 2);
    c.fill();
  }
  c.strokeStyle = '#2b211c';
  c.lineWidth = 5;
  c.lineCap = 'round';
  const hourA = alt ? -Math.PI / 2 + 2.6 : -Math.PI / 2 + 0.9;
  const minA = alt ? -Math.PI / 2 + 5.2 : -Math.PI / 2 + 3.6;
  c.beginPath();
  c.moveTo(84, 82);
  c.lineTo(84 + Math.cos(hourA) * 20, 82 + Math.sin(hourA) * 20);
  c.moveTo(84, 82);
  c.lineTo(84 + Math.cos(minA) * 30, 82 + Math.sin(minA) * 30);
  c.stroke();
  // hanging pans (difference: one pan fewer)
  c.fillStyle = '#8a5a2e';
  c.fillRect(150, 44, 240, 10);
  const pans = alt ? 3 : 4;
  const panCols = ['#5b7a99', '#c94f3d', '#3a86c8', '#2a9d8f'];
  for (let i = 0; i < pans; i++) {
    const px = 186 + i * 58;
    c.strokeStyle = '#4a3b2c';
    c.lineWidth = 4;
    c.beginPath();
    c.moveTo(px, 54);
    c.lineTo(px, 84);
    c.stroke();
    c.fillStyle = panCols[i];
    c.beginPath();
    c.arc(px, 108, 25, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.4)';
    c.beginPath();
    c.arc(px - 8, 100, 9, 0, Math.PI * 2);
    c.fill();
  }
  // shelf with jars (difference: a jar colour)
  c.fillStyle = '#8a5a2e';
  c.fillRect(28, 196, 220, 12);
  const jarCols = ['#e2543e', alt ? '#3a86c8' : '#f5b301', '#3f9e4d', '#e76f9a', '#f28c28'];
  jarCols.forEach((colour, i) => {
    const jx = 44 + i * 42;
    c.fillStyle = 'rgba(255,255,255,0.8)';
    c.fillRect(jx, 158, 32, 38);
    c.fillStyle = colour;
    c.fillRect(jx + 4, 168, 24, 24);
    c.fillStyle = '#8a3b12';
    c.fillRect(jx - 2, 150, 36, 9);
  });
  // plates and a garlic braid on the wall
  for (let i = 0; i < 3; i++) {
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(300 + i * 44, 196, 19, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#3a86c8';
    c.lineWidth = 3;
    c.beginPath();
    c.arc(300 + i * 44, 196, 13, 0, Math.PI * 2);
    c.stroke();
  }
  c.strokeStyle = '#7a9a4e';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(560, 210);
  c.lineTo(560, 268);
  c.stroke();
  for (let i = 0; i < 4; i++) {
    c.fillStyle = '#f2e3c6';
    c.beginPath();
    c.ellipse(552 + (i % 2) * 16, 226 + i * 15, 9, 12, 0.3, 0, Math.PI * 2);
    c.fill();
  }
  // menu board (difference: its words)
  signBoard(c, 36, 238, 150, 44, alt ? 'NASI UDUK' : 'NASI RAMES', '#33566b', '#fdf3d8');
  // woven rug on the floor and a hanging lamp over the stove
  c.fillStyle = '#c94f6d';
  c.beginPath();
  c.ellipse(302, 478, 190, 20, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#e88ca0';
  c.beginPath();
  c.ellipse(302, 478, 150, 14, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#6b4423';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(302, 0);
  c.lineTo(302, 44);
  c.stroke();
  c.fillStyle = '#2a9d8f';
  c.beginPath();
  c.moveTo(268, 78);
  c.lineTo(302, 42);
  c.lineTo(336, 78);
  c.closePath();
  c.fill();
  c.fillStyle = '#ffd94d';
  c.beginPath();
  c.arc(302, 82, 11, 0, Math.PI * 2);
  c.fill();
  // a little framed picture of a fish
  c.fillStyle = '#6b4423';
  c.fillRect(404, 232, 84, 62);
  c.fillStyle = '#bfe6f2';
  c.fillRect(410, 238, 72, 50);
  c.fillStyle = '#f28c28';
  c.beginPath();
  c.ellipse(442, 263, 22, 11, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.moveTo(462, 263);
  c.lineTo(478, 252);
  c.lineTo(478, 274);
  c.closePath();
  c.fill();
  c.fillStyle = '#2b211c';
  c.beginPath();
  c.arc(432, 260, 2.6, 0, Math.PI * 2);
  c.fill();
  // stove and big pots (difference: the big pot colour)
  c.fillStyle = '#5b5b66';
  c.fillRect(210, 372, 250, 96);
  c.fillStyle = '#4a4a52';
  c.fillRect(210, 372, 250, 14);
  for (const bx of [262, 392]) {
    c.fillStyle = '#33302c';
    c.beginPath();
    c.ellipse(bx, 379, 42, 8, 0, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#f28c28';
    c.beginPath();
    c.ellipse(bx, 377, 30, 5.5, 0, 0, Math.PI * 2);
    c.fill();
  }
  pot(c, 262, 374, 104, alt ? '#2a9d8f' : '#c94f3d', t);
  pot(c, 392, 374, 84, '#5b7a99', t + 1.4);
  // cook (difference: her apron colour) and helper
  person(c, 150, 488, 1.04, { shirt: alt ? '#f2b134' : '#e76f9a', bottom: '#38618c', skirt: true, hat: 'bun' });
  c.fillStyle = 'rgba(255,255,255,0.9)';
  c.beginPath();
  c.moveTo(132, 408);
  c.lineTo(168, 408);
  c.lineTo(176, 472);
  c.lineTo(124, 472);
  c.closePath();
  c.fill();
  person(c, 520, 488, 0.94, { shirt: '#3f9e4d', bottom: '#6b4423', hat: 'cap', hatColour: '#e2543e', basket: true });
  // chilli string (difference: missing)
  if (!alt) {
    c.strokeStyle = '#7a9a4e';
    c.lineWidth = 2.6;
    c.beginPath();
    c.moveTo(196, 238);
    c.lineTo(196, 316);
    c.stroke();
    for (let i = 0; i < 6; i++) {
      c.fillStyle = '#d64541';
      c.beginPath();
      c.ellipse(188 + (i % 2) * 16, 252 + i * 12, 6, 13, (i % 2 ? -0.5 : 0.5), 0, Math.PI * 2);
      c.fill();
    }
  }
  // the kitchen cat waits under the table on both pictures
  c.fillStyle = '#8a5a2e';
  c.fillRect(36, 420, 120, 12);
  c.fillRect(46, 432, 10, 56);
  c.fillRect(136, 432, 10, 56);
  cat(c, 96, 490, 0.72, '#5b5b66');
  // vegetables on the table (difference: fewer tomatoes)
  const tomatoes = alt ? 2 : 5;
  for (let i = 0; i < tomatoes; i++) {
    c.fillStyle = '#e2543e';
    c.beginPath();
    c.arc(58 + i * 22, 410, 10, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#3f9e4d';
    c.beginPath();
    c.arc(58 + i * 22, 401, 4, 0, Math.PI * 2);
    c.fill();
  }
}

function paintGarden(c, alt, t) {
  sky(c, '#8a7ec2', '#e88ca0', '#f7c873');
  sun(c, 302, 150, alt ? 25 : 34, '#ffb84d'); // difference: the sun shrinks
  cloud(c, 120, 60, 0.8, 'rgba(255,230,220,0.92)');
  cloud(c, 486, 48, 0.66, 'rgba(255,230,220,0.9)');
  birds(c, t, 96, '#5b4a6b');
  // fence and hedge
  c.fillStyle = '#3f7a4e';
  c.fillRect(0, 252, 604, 66);
  const r = rnd(15);
  c.fillStyle = 'rgba(255,255,255,0.14)';
  for (let i = 0; i < 60; i++) {
    c.beginPath();
    c.arc(r() * 604, 258 + r() * 54, 7 + r() * 10, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = '#f2e3c6';
  for (let x = 6; x < 604; x += 42) {
    c.fillRect(x, 286, 16, 62);
    c.beginPath();
    c.moveTo(x, 286);
    c.lineTo(x + 8, 272);
    c.lineTo(x + 16, 286);
    c.closePath();
    c.fill();
  }
  c.fillRect(0, 306, 604, 9);
  c.fillRect(0, 332, 604, 9);
  ground(c, 348, '#5da85e', 97, 'rgba(30,90,40,0.18)');
  tree(c, 58, 420, 1.05, '#2f7a4e');
  tree(c, 552, 414, 0.95, '#357a52');
  lanternString(c, 40, 84, 564, 74, 8, t, ['#f5b301', '#e76f9a', '#7ec8e3', '#a8d86e']);
  bunting(c, 60, 168, 544, 158, 10, ['#e2543e', '#f5b301', '#2a9d8f', '#e76f9a']);
  // guests stand behind the table, so the cake and teapot stay in front
  person(c, 196, 398, 0.92, { shirt: '#f2b134', bottom: '#c94f6d', skirt: true, hat: 'bun', armUp: true });
  // difference: the man's shirt stripes vanish
  person(c, 408, 398, 0.94, { shirt: '#3a86c8', bottom: '#33566b', stripes: !alt });
  // party table with cloth (difference: cloth colour)
  shadow(c, 302, 492, 190);
  c.fillStyle = alt ? '#7ec8e3' : '#e76f9a';
  c.beginPath();
  c.moveTo(150, 396);
  c.lineTo(454, 396);
  c.lineTo(438, 488);
  c.lineTo(166, 488);
  c.closePath();
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.85)';
  c.fillRect(146, 386, 312, 16);
  for (let i = 0; i < 7; i++) {
    c.beginPath();
    c.arc(168 + i * 45, 402, 20, 0, Math.PI);
    c.fill();
  }
  // the cake (difference: one candle fewer)
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.ellipse(302, 388, 62, 10, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#f7c8d8';
  c.fillRect(254, 348, 96, 38);
  c.fillStyle = '#ffffff';
  c.fillRect(268, 318, 68, 32);
  c.fillStyle = '#e2543e';
  for (let i = 0; i < 5; i++) {
    c.beginPath();
    c.arc(264 + i * 19, 352, 6, 0, Math.PI * 2);
    c.fill();
  }
  const candles = alt ? 2 : 3;
  for (let i = 0; i < candles; i++) {
    const cx = 284 + i * 18 + (alt ? 9 : 0);
    c.fillStyle = '#3a86c8';
    c.fillRect(cx - 3, 292, 6, 26);
    c.fillStyle = '#ffd94d';
    c.beginPath();
    c.ellipse(cx, 284 + Math.sin(t * 6 + i * 2) * 1.6, 4.6, 8, 0, 0, Math.PI * 2);
    c.fill();
  }
  // teapot and cups (difference: teapot colour)
  c.fillStyle = alt ? '#2a9d8f' : '#c94f3d';
  c.beginPath();
  c.ellipse(196, 372, 27, 20, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.moveTo(220, 364);
  c.lineTo(244, 352);
  c.lineTo(224, 378);
  c.closePath();
  c.fill();
  c.strokeStyle = alt ? '#2a9d8f' : '#c94f3d';
  c.lineWidth = 6;
  c.beginPath();
  c.arc(168, 370, 13, Math.PI * 0.5, Math.PI * 1.6);
  c.stroke();
  c.fillStyle = '#8a3b12';
  c.beginPath();
  c.arc(196, 350, 6, 0, Math.PI * 2);
  c.fill();
  for (const cx of [150, 404, 440]) {
    c.fillStyle = '#ffffff';
    c.fillRect(cx - 13, 372, 26, 16);
    c.fillStyle = '#a35a2c';
    c.fillRect(cx - 13, 372, 26, 5);
  }
  // fruit bowl (difference: fewer oranges)
  c.fillStyle = '#38618c';
  c.beginPath();
  c.arc(404, 356, 30, 0.15, Math.PI - 0.15);
  c.fill();
  const oranges = alt ? 3 : 5;
  for (let i = 0; i < oranges; i++) {
    c.fillStyle = '#f28c28';
    c.beginPath();
    c.arc(384 + (i % 3) * 20, 338 - Math.floor(i / 3) * 16, 11, 0, Math.PI * 2);
    c.fill();
  }
  // guests beside the table
  person(c, 104, 492, 0.98, { shirt: '#2a9d8f', bottom: '#f2e3c6', skirt: true, hat: 'bun', basket: true });
  person(c, 508, 492, 1.0, {
    shirt: alt ? '#8e44ad' : '#e8e3d5', bottom: '#6b4423', hat: 'cone',
  }); // difference: his shirt colour
  person(c, 302, 500, 0.68, { shirt: '#e76f9a', bottom: '#38618c', hat: 'cap', hatColour: '#f5b301', armUp: true });
  // difference: a balloon bunch loses one balloon
  balloon(c, 84, 268, 22, alt ? '#3a86c8' : '#e2543e'); // difference: balloon colour
  balloon(c, 118, 246, 20, '#f5b301');
  if (!alt) balloon(c, 100, 222, 21, '#2a9d8f');
  balloon(c, 524, 258, 21, '#e76f9a');
  balloon(c, 494, 234, 19, '#3a86c8');
  // difference: the garden sign word
  signBoard(c, 238, 206, 128, 38, alt ? 'SELAMAT' : 'PESTA TAMAN', '#fff3d6', '#a33b2e');
  // difference: the dog is missing
  if (!alt) dog(c, 176, 496, 0.72);
  // difference: a flower pot colour / missing cat on the fence
  if (!alt) cat(c, 452, 292, 0.58, '#e8913a');
  flowers(c, 123, 430, 26, ['#e76f9a', '#f5b301', '#ffffff', '#c94f6d']);
}

export const homeLevels = [
  {
    id: 'kitchen',
    name: 'Warung Kitchen',
    sub: 'steam, spices and a hungry cat',
    paint: paintKitchen,
    diffs: [
      { x: 520, y: 84, r: 34, kind: 'missing', label: 'The sun left the window view' },
      { x: 84, y: 82, r: 40, kind: 'detail', label: 'The clock tells a different time' },
      { x: 360, y: 108, r: 36, kind: 'count', label: 'A hanging pan is missing' },
      { x: 102, y: 176, r: 32, kind: 'colour', label: 'A spice jar changed colour' },
      { x: 111, y: 260, r: 42, coverR: 86, kind: 'text', label: 'The menu board changed' },
      { x: 262, y: 346, r: 44, coverR: 98, kind: 'colour', label: 'The big pot changed colour' },
      { x: 150, y: 392, r: 36, kind: 'colour', label: "The cook's blouse changed colour" },
      { x: 196, y: 278, r: 34, kind: 'missing', label: 'The chilli string is gone' },
      { x: 96, y: 410, r: 38, kind: 'count', label: 'Tomatoes went missing from the table' },
    ],
  },
  {
    id: 'garden',
    name: 'Garden Party',
    sub: 'cake at dusk, twelve little changes',
    paint: paintGarden,
    diffs: [
      { x: 212, y: 450, r: 48, coverR: 248, kind: 'colour', label: 'The tablecloth changed colour' },
      { x: 302, y: 306, r: 34, kind: 'count', label: 'A birthday candle is missing' },
      { x: 196, y: 368, r: 36, kind: 'colour', label: 'The teapot changed colour' },
      { x: 404, y: 340, r: 36, kind: 'count', label: 'Oranges went missing from the bowl' },
      { x: 408, y: 330, r: 36, kind: 'pattern', label: 'His shirt lost its stripes' },
      { x: 100, y: 222, r: 32, kind: 'count', label: 'A balloon left the bunch' },
      { x: 302, y: 225, r: 44, kind: 'text', label: 'The party sign changed' },
      { x: 176, y: 468, r: 40, kind: 'missing', label: 'The dog wandered off' },
      { x: 452, y: 268, r: 34, kind: 'missing', label: 'The fence cat slipped away' },
      { x: 302, y: 150, r: 38, coverR: 118, kind: 'detail', label: 'The setting sun shrank' },
      { x: 84, y: 268, r: 30, kind: 'colour', label: 'A balloon changed colour' },
      { x: 508, y: 404, r: 36, kind: 'colour', label: 'His shirt changed colour' },
    ],
  },
];
