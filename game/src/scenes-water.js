// Water scenes: Level 2 Harbor Morning and Level 5 Beach Festival.

import {
  sky, sun, cloud, birds, ground, water, person, boat, signBoard, crate,
  umbrella, balloon, bunting, shadow, rnd, dog,
} from './paint.js';

function lighthouse(c, x, y, stripe) {
  shadow(c, x, y + 4, 52);
  c.fillStyle = '#8a93a3';
  c.beginPath();
  c.ellipse(x, y, 62, 16, 0, 0, Math.PI * 2);
  c.fill();
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 ? '#ffffff' : stripe;
    const wBottom = 34 - i * 3;
    const wTop = 34 - (i + 1) * 3;
    c.beginPath();
    c.moveTo(x - wBottom, y - i * 44);
    c.lineTo(x + wBottom, y - i * 44);
    c.lineTo(x + wTop, y - (i + 1) * 44);
    c.lineTo(x - wTop, y - (i + 1) * 44);
    c.closePath();
    c.fill();
  }
  c.fillStyle = '#33566b';
  c.fillRect(x - 24, y - 238, 48, 10);
  c.fillStyle = '#ffd94d';
  c.fillRect(x - 16, y - 266, 32, 28);
  c.strokeStyle = '#33566b';
  c.lineWidth = 3;
  c.strokeRect(x - 16, y - 266, 32, 28);
  c.fillStyle = '#a33b2e';
  c.beginPath();
  c.moveTo(x - 24, y - 266);
  c.lineTo(x, y - 292);
  c.lineTo(x + 24, y - 266);
  c.closePath();
  c.fill();
  c.fillStyle = '#33566b';
  c.fillRect(x - 9, y - 52, 18, 52);
}

function gull(c, x, y, s) {
  c.fillStyle = '#ffffff';
  c.beginPath();
  c.ellipse(x, y, 20 * s, 11 * s, -0.15, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(x + 18 * s, y - 9 * s, 8 * s, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#d7e3ea';
  c.beginPath();
  c.ellipse(x - 2 * s, y - 4 * s, 15 * s, 7 * s, -0.35, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#f28c28';
  c.beginPath();
  c.moveTo(x + 25 * s, y - 10 * s);
  c.lineTo(x + 37 * s, y - 7 * s);
  c.lineTo(x + 25 * s, y - 4 * s);
  c.closePath();
  c.fill();
  c.strokeStyle = '#f28c28';
  c.lineWidth = 2.4 * s;
  c.beginPath();
  c.moveTo(x - 4 * s, y + 10 * s);
  c.lineTo(x - 4 * s, y + 20 * s);
  c.moveTo(x + 6 * s, y + 10 * s);
  c.lineTo(x + 6 * s, y + 20 * s);
  c.stroke();
}

function paintHarbor(c, alt, t) {
  sky(c, '#7ec8e3', '#bfe6f2', '#fdf3d8');
  sun(c, 92, 70, 29);
  cloud(c, 300, 50, 0.8);
  cloud(c, 510, 84, 0.58);
  birds(c, t, 118, '#33566b');
  // far headland
  c.fillStyle = '#7fb08a';
  c.beginPath();
  c.moveTo(0, 300);
  c.quadraticCurveTo(140, 238, 300, 292);
  c.quadraticCurveTo(460, 330, 604, 286);
  c.lineTo(604, 340);
  c.lineTo(0, 340);
  c.closePath();
  c.fill();
  water(c, 318, '#3a9bc2', t, 31);
  c.fillStyle = 'rgba(255,244,200,0.35)';
  c.fillRect(58, 318, 70, 182);
  // difference: lighthouse stripes change colour
  lighthouse(c, 516, 348, alt ? '#38618c' : '#d64541');
  // boats (difference: the big sail changes colour)
  boat(c, 262, 400, 1.0, '#a35a2c', alt ? '#e76f9a' : '#f2b134');
  boat(c, 372, 356, 0.62, '#38618c', '#ffffff');
  // difference: a small boat is missing
  if (!alt) boat(c, 452, 424, 0.5, '#2a9d8f', '#fdf3d8');
  // wooden pier
  c.fillStyle = '#8a5a2e';
  c.fillRect(0, 428, 330, 18);
  c.fillStyle = '#a9743f';
  for (let i = 0; i < 9; i++) c.fillRect(i * 38 + 2, 428, 32, 18);
  c.fillStyle = '#6b4423';
  for (const x of [24, 110, 196, 282]) c.fillRect(x, 446, 14, 54);
  // fish crates (difference: fewer fish)
  crate(c, 112, 392, 96, 36, '#bcd9e8', alt ? 4 : 9);
  crate(c, 238, 396, 84, 32, '#f28c28', 7);
  // sign on the pier (difference: its words)
  c.fillStyle = '#6b4423';
  c.fillRect(92, 330, 8, 98);
  signBoard(c, 36, 292, 124, 40, alt ? 'IKAN ASIN' : 'IKAN SEGAR');
  // fisher with a rod; difference: his hat colour
  person(c, 196, 428, 0.92, {
    shirt: '#e8e3d5', bottom: '#38618c', hat: 'cap', hatColour: alt ? '#d64541' : '#2a9d8f',
  });
  c.strokeStyle = '#6b4423';
  c.lineWidth = 3.4;
  c.beginPath();
  c.moveTo(214, 372);
  c.quadraticCurveTo(272, 322, 322, 330);
  c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.8)';
  c.lineWidth = 1.6;
  c.beginPath();
  c.moveTo(322, 330);
  c.lineTo(322, 386 + Math.sin(t * 2) * 3);
  c.stroke();
  c.fillStyle = '#e2543e';
  c.beginPath();
  c.arc(322, 390 + Math.sin(t * 2) * 3, 5, 0, Math.PI * 2);
  c.fill();
  person(c, 84, 428, 0.88, { shirt: '#c94f6d', bottom: '#f2e3c6', skirt: true, hat: 'bun', basket: true });
  // difference: a gull on the post is missing
  c.fillStyle = '#6b4423';
  c.fillRect(306, 392, 12, 40);
  if (!alt) gull(c, 312, 378, 0.9);
  // barrels (difference: one barrel fewer)
  const barrels = alt ? 2 : 3;
  for (let i = 0; i < barrels; i++) {
    const bx = 486 + i * 42;
    c.fillStyle = '#a9743f';
    c.beginPath();
    c.ellipse(bx, 462, 19, 26, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = '#6b4423';
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(bx - 18, 448);
    c.lineTo(bx + 18, 448);
    c.moveTo(bx - 19, 462);
    c.lineTo(bx + 19, 462);
    c.moveTo(bx - 18, 476);
    c.lineTo(bx + 18, 476);
    c.stroke();
  }
  // coiled rope
  c.strokeStyle = '#c9a35f';
  c.lineWidth = 5;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.ellipse(392, 470, 30 - i * 7, 11 - i * 2.4, 0, 0, Math.PI * 2);
    c.stroke();
  }
}

function roundShade(c, x, y) {
  c.beginPath();
  c.ellipse(x + 10, y + 8, 13, 10, 0, 0, Math.PI * 2);
  c.fill();
}

function palm(c, x, y, s, flip = 1) {
  shadow(c, x, y + 2, 40 * s);
  c.strokeStyle = '#8a5a2e';
  c.lineWidth = 11 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x, y);
  c.quadraticCurveTo(x + 14 * s * flip, y - 90 * s, x + 34 * s * flip, y - 150 * s);
  c.stroke();
  const tx = x + 34 * s * flip;
  const ty = y - 150 * s;
  c.strokeStyle = '#2f8f5b';
  c.lineWidth = 7 * s;
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.08 + i * 0.14);
    c.beginPath();
    c.moveTo(tx, ty);
    c.quadraticCurveTo(
      tx + Math.cos(a) * 62 * s, ty - Math.sin(a) * 44 * s - 14 * s,
      tx + Math.cos(a) * 96 * s, ty - Math.sin(a) * 30 * s + 26 * s,
    );
    c.stroke();
  }
  c.fillStyle = '#6b8e3e';
  for (const dx of [-10, 8]) {
    c.beginPath();
    c.arc(tx + dx * s, ty + 10 * s, 9 * s, 0, Math.PI * 2);
    c.fill();
  }
}

function paintBeach(c, alt, t) {
  sky(c, '#6fc3e8', '#bfe6f2', '#fdf3d8');
  sun(c, 84, 66, 30);
  if (alt) {
    // difference: the sun puts on sunglasses
    c.fillStyle = '#2b211c';
    roundShade(c, 58, 56);
    roundShade(c, 88, 56);
    c.fillRect(78, 62, 12, 5);
  }
  cloud(c, 280, 46, 0.75);
  cloud(c, 500, 60, 0.6);
  birds(c, t, 104);
  water(c, 238, '#2e9bc2', t, 53);
  c.fillStyle = 'rgba(255,255,255,0.75)';
  c.beginPath();
  c.ellipse(302, 344, 330, 17, 0, 0, Math.PI);
  c.fill();
  ground(c, 348, '#f6dd9e', 67, 'rgba(190,150,80,0.18)');
  // distant sailboat (difference: its sail colour)
  boat(c, 452, 292, 0.55, '#c94f3d', alt ? '#38618c' : '#ffffff');
  boat(c, 150, 276, 0.42, '#38618c', '#f2b134');
  bunting(c, 10, 120, 594, 104, 11, ['#e2543e', '#f5b301', '#2a9d8f', '#e76f9a', '#3a86c8']);
  palm(c, 52, 452, 1.0, 1);
  palm(c, 566, 446, 0.9, -1);
  // lifeguard tower; difference: the sign word
  c.strokeStyle = '#8a5a2e';
  c.lineWidth = 8;
  c.beginPath();
  c.moveTo(478, 448);
  c.lineTo(496, 330);
  c.moveTo(548, 448);
  c.lineTo(532, 330);
  c.moveTo(486, 396);
  c.lineTo(540, 396);
  c.stroke();
  c.fillStyle = '#fff3d6';
  c.fillRect(472, 272, 84, 62);
  c.fillStyle = '#d64541';
  c.beginPath();
  c.moveTo(462, 272);
  c.lineTo(514, 236);
  c.lineTo(566, 272);
  c.closePath();
  c.fill();
  signBoard(c, 480, 288, 68, 32, alt ? 'AMAN' : 'JAGA', '#d64541', '#ffffff');
  // umbrellas (difference: the big umbrella colour)
  umbrella(c, 196, 452, 1.0, alt ? '#2a9d8f' : '#e2543e');
  umbrella(c, 392, 438, 0.78, '#f5b301');
  // beach towels (difference: towel stripes become plain teal)
  c.save();
  c.translate(150, 470);
  c.rotate(-0.06);
  c.fillStyle = alt ? '#2a9d8f' : '#e76f9a';
  c.fillRect(-62, -14, 124, 30);
  if (!alt) {
    c.fillStyle = '#ffffff';
    for (let i = 0; i < 4; i++) c.fillRect(-62 + i * 32, -14, 13, 30);
  }
  c.restore();
  c.save();
  c.translate(392, 472);
  c.rotate(0.05);
  c.fillStyle = '#3a86c8';
  c.fillRect(-54, -13, 108, 28);
  c.fillStyle = '#ffffff';
  for (let i = 0; i < 3; i++) c.fillRect(-54 + i * 36, -13, 12, 28);
  c.restore();
  // people
  person(c, 262, 478, 0.9, { shirt: '#f2b134', bottom: '#d64541', hat: 'cap', hatColour: '#ffffff', armUp: true });
  person(c, 330, 484, 0.72, { shirt: '#2a9d8f', bottom: '#f2e3c6', skirt: true, hat: 'bun' });
  // difference: the child's balloon is gone
  if (!alt) balloon(c, 330, 356, 21, '#3a86c8');
  person(c, 96, 486, 0.86, { shirt: '#ffffff', bottom: '#38618c', stripes: true });
  // sandcastle (difference: its flag colour)
  shadow(c, 452, 492, 58);
  c.fillStyle = '#e8c877';
  c.fillRect(408, 446, 88, 44);
  c.fillRect(400, 420, 34, 70);
  c.fillRect(470, 420, 34, 70);
  for (const tx of [400, 470]) {
    for (let i = 0; i < 3; i++) c.fillRect(tx + i * 12, 410, 8, 12);
  }
  c.fillStyle = '#c9a35f';
  c.beginPath();
  c.arc(452, 490, 15, Math.PI, 0);
  c.fill();
  c.strokeStyle = '#8a5a2e';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(452, 446);
  c.lineTo(452, 404);
  c.stroke();
  c.fillStyle = alt ? '#2a9d8f' : '#e2543e';
  c.beginPath();
  c.moveTo(452, 404);
  c.lineTo(482, 412);
  c.lineTo(452, 421);
  c.closePath();
  c.fill();
  // beach ball (difference: missing)
  if (!alt) {
    c.fillStyle = '#ffffff';
    c.beginPath();
    c.arc(292, 468, 19, 0, Math.PI * 2);
    c.fill();
    const cols = ['#e2543e', '#f5b301', '#2a9d8f'];
    cols.forEach((col, i) => {
      c.fillStyle = col;
      c.beginPath();
      c.moveTo(292, 468);
      c.arc(292, 468, 19, i * 2.1, i * 2.1 + 1.05);
      c.closePath();
      c.fill();
    });
  }
  // crab (difference: missing)
  if (!alt) {
    c.fillStyle = '#e2543e';
    c.beginPath();
    c.ellipse(540, 478, 17, 11, 0, 0, Math.PI * 2);
    c.fill();
    for (const dx of [-22, 22]) {
      c.beginPath();
      c.arc(540 + dx, 466, 8, 0, Math.PI * 2);
      c.fill();
    }
    c.strokeStyle = '#c94f3d';
    c.lineWidth = 3;
    for (const dx of [-14, -6, 6, 14]) {
      c.beginPath();
      c.moveTo(540 + dx, 486);
      c.lineTo(540 + dx * 1.7, 494);
      c.stroke();
    }
    c.fillStyle = '#2b211c';
    c.beginPath();
    c.arc(534, 470, 2.4, 0, Math.PI * 2);
    c.arc(546, 470, 2.4, 0, Math.PI * 2);
    c.fill();
  }
  // starfish and shells (difference: one starfish fewer)
  const stars = alt ? 2 : 3;
  const r = rnd(21);
  for (let i = 0; i < stars; i++) {
    const sx = 60 + i * 150 + r() * 30;
    const sy = 492 - r() * 8;
    c.fillStyle = '#f28c28';
    c.beginPath();
    for (let p = 0; p < 10; p++) {
      const a = (p / 10) * Math.PI * 2 - Math.PI / 2;
      const rad = p % 2 ? 6 : 14;
      const px = sx + Math.cos(a) * rad;
      const py = sy + Math.sin(a) * rad * 0.7;
      if (p === 0) c.moveTo(px, py); else c.lineTo(px, py);
    }
    c.closePath();
    c.fill();
  }
  dog(c, 168, 430, 0.62, '#e8e3d5');
}

export const waterLevels = [
  {
    id: 'harbor',
    name: 'Harbor Morning',
    sub: 'boats, gulls and fresh fish',
    paint: paintHarbor,
    diffs: [
      { x: 516, y: 240, r: 44, coverR: 124, kind: 'colour', label: 'The lighthouse stripes changed colour' },
      { x: 286, y: 330, r: 40, kind: 'colour', label: 'The big sail changed colour' },
      { x: 452, y: 398, r: 38, kind: 'missing', label: 'A little boat sailed away' },
      { x: 160, y: 384, r: 38, kind: 'count', label: 'Fish went missing from the crate' },
      { x: 98, y: 312, r: 42, kind: 'text', label: 'The fish sign changed its words' },
      { x: 196, y: 316, r: 30, kind: 'colour', label: "The fisher's cap changed colour" },
      { x: 312, y: 376, r: 32, kind: 'missing', label: 'The gull left its post' },
      { x: 528, y: 462, r: 40, kind: 'count', label: 'A barrel rolled away' },
    ],
  },
  {
    id: 'beach',
    name: 'Beach Festival',
    sub: 'umbrellas, castles and crabs',
    paint: paintBeach,
    diffs: [
      { x: 452, y: 252, r: 38, kind: 'colour', label: 'The far sail changed colour' },
      { x: 514, y: 304, r: 38, kind: 'text', label: 'The tower sign changed its word' },
      { x: 196, y: 368, r: 48, coverR: 138, kind: 'colour', label: 'The big umbrella changed colour' },
      { x: 150, y: 470, r: 40, coverR: 90, kind: 'pattern', label: 'The towel lost its stripes' },
      { x: 330, y: 356, r: 30, coverR: 82, kind: 'missing', label: "The child's balloon floated away" },
      { x: 464, y: 412, r: 30, kind: 'colour', label: 'The castle flag changed colour' },
      { x: 292, y: 468, r: 30, kind: 'missing', label: 'The beach ball rolled away' },
      { x: 540, y: 474, r: 32, kind: 'missing', label: 'The crab scuttled off' },
      { x: 368, y: 486, r: 36, kind: 'count', label: 'A starfish washed away' },
      { x: 84, y: 66, r: 34, kind: 'detail', label: 'The sun put on sunglasses' },
    ],
  },
];
