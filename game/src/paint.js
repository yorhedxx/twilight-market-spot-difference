// Shared brushes for every Twilight Market scene. All eight pictures are
// drawn with code on a 604x500 panel; the two panels of a level run the
// exact same painter with `alt` false (left) and true (right), so ambient
// animation is identical on both sides and only the designed differences
// ever change a pixel.

export const PANEL_W = 604;
export const PANEL_H = 500;

// Deterministic scatter: same seed, same speckles, on both panels.
export function rnd(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function sky(c, top, mid, bottom) {
  const g = c.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top);
  g.addColorStop(0.55, mid);
  g.addColorStop(1, bottom);
  c.fillStyle = g;
  c.fillRect(0, 0, PANEL_W, PANEL_H);
}

export function sun(c, x, y, r, colour = '#ffd94d') {
  const glow = c.createRadialGradient(x, y, r * 0.4, x, y, r * 3.2);
  glow.addColorStop(0, 'rgba(255,214,90,0.55)');
  glow.addColorStop(1, 'rgba(255,214,90,0)');
  c.fillStyle = glow;
  c.beginPath();
  c.arc(x, y, r * 3.2, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = colour;
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = 'rgba(214,140,20,0.8)';
  c.lineWidth = 3;
  c.stroke();
}

export function cloud(c, x, y, s, colour = 'rgba(255,255,255,0.92)') {
  c.fillStyle = colour;
  c.beginPath();
  c.ellipse(x, y, 46 * s, 17 * s, 0, 0, Math.PI * 2);
  c.ellipse(x - 30 * s, y + 5 * s, 30 * s, 13 * s, 0, 0, Math.PI * 2);
  c.ellipse(x + 32 * s, y + 5 * s, 32 * s, 14 * s, 0, 0, Math.PI * 2);
  c.ellipse(x + 2 * s, y - 12 * s, 30 * s, 15 * s, 0, 0, Math.PI * 2);
  c.fill();
}

export function birds(c, t, y, colour = '#33566b') {
  c.strokeStyle = colour;
  c.lineWidth = 2.4;
  c.lineCap = 'round';
  for (let i = 0; i < 3; i++) {
    const x = ((t * 26 + i * 190) % 760) - 80;
    const flap = Math.sin(t * 7 + i * 2.1) * 5;
    const by = y + i * 26 + Math.sin(t * 1.3 + i) * 4;
    c.beginPath();
    c.moveTo(x - 13, by + flap);
    c.quadraticCurveTo(x - 4, by - 6, x, by);
    c.quadraticCurveTo(x + 4, by - 6, x + 13, by + flap);
    c.stroke();
  }
}

export function hills(c, baseY, colour, seed, amp = 34) {
  const r = rnd(seed);
  c.fillStyle = colour;
  c.beginPath();
  c.moveTo(0, PANEL_H);
  c.lineTo(0, baseY);
  for (let x = 0; x <= PANEL_W; x += 76) {
    c.quadraticCurveTo(x + 38, baseY - amp - r() * amp, x + 76, baseY - r() * 14);
  }
  c.lineTo(PANEL_W, PANEL_H);
  c.closePath();
  c.fill();
}

export function ground(c, y, colour, seed, speckle = 'rgba(0,0,0,0.10)') {
  c.fillStyle = colour;
  c.fillRect(0, y, PANEL_W, PANEL_H - y);
  const r = rnd(seed);
  c.fillStyle = speckle;
  for (let i = 0; i < 130; i++) {
    const x = r() * PANEL_W;
    const gy = y + 6 + r() * (PANEL_H - y - 12);
    c.beginPath();
    c.ellipse(x, gy, 3 + r() * 7, 1.6 + r() * 2.4, 0, 0, Math.PI * 2);
    c.fill();
  }
}

export function shadow(c, x, y, rx) {
  c.fillStyle = 'rgba(60,35,10,0.20)';
  c.beginPath();
  c.ellipse(x, y, rx, rx * 0.24, 0, 0, Math.PI * 2);
  c.fill();
}

// A market-goer: head, hair or hat, torso, skirt or trousers, arms.
export function person(c, x, y, s, opt = {}) {
  const skin = opt.skin || '#c98a5a';
  const shirt = opt.shirt || '#d64541';
  const bottom = opt.bottom || '#2e5f8a';
  const hair = opt.hair || '#2b211c';
  shadow(c, x, y + 2, 26 * s);
  // legs / skirt
  if (opt.skirt) {
    c.fillStyle = bottom;
    c.beginPath();
    c.moveTo(x - 13 * s, y - 52 * s);
    c.lineTo(x + 13 * s, y - 52 * s);
    c.lineTo(x + 20 * s, y - 4 * s);
    c.lineTo(x - 20 * s, y - 4 * s);
    c.closePath();
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = -1; i <= 1; i++) c.fillRect(x + i * 11 * s - 1.6 * s, y - 48 * s, 3.2 * s, 42 * s);
  } else {
    c.fillStyle = bottom;
    c.fillRect(x - 13 * s, y - 54 * s, 10 * s, 52 * s);
    c.fillRect(x + 3 * s, y - 54 * s, 10 * s, 52 * s);
  }
  // shoes
  c.fillStyle = '#3a2a20';
  c.beginPath();
  c.ellipse(x - 8 * s, y - 2 * s, 8 * s, 3.4 * s, 0, 0, Math.PI * 2);
  c.ellipse(x + 9 * s, y - 2 * s, 8 * s, 3.4 * s, 0, 0, Math.PI * 2);
  c.fill();
  // torso
  c.fillStyle = shirt;
  c.beginPath();
  c.moveTo(x - 16 * s, y - 52 * s);
  c.quadraticCurveTo(x - 18 * s, y - 96 * s, x - 9 * s, y - 102 * s);
  c.lineTo(x + 9 * s, y - 102 * s);
  c.quadraticCurveTo(x + 18 * s, y - 96 * s, x + 16 * s, y - 52 * s);
  c.closePath();
  c.fill();
  if (opt.stripes) {
    c.save();
    c.clip();
    c.fillStyle = 'rgba(255,255,255,0.75)';
    for (let i = 0; i < 4; i++) c.fillRect(x - 18 * s, y - (94 - i * 12) * s, 36 * s, 4.6 * s);
    c.restore();
  }
  // arms
  c.strokeStyle = skin;
  c.lineWidth = 7.5 * s;
  c.lineCap = 'round';
  const lift = opt.armUp ? -34 * s : 0;
  c.beginPath();
  c.moveTo(x - 14 * s, y - 94 * s);
  c.quadraticCurveTo(x - 26 * s, y - 72 * s, x - 21 * s, y - 50 * s + lift);
  c.moveTo(x + 14 * s, y - 94 * s);
  c.quadraticCurveTo(x + 26 * s, y - 72 * s, x + 21 * s, y - 50 * s - lift * 0.4);
  c.stroke();
  // sleeves
  c.strokeStyle = shirt;
  c.lineWidth = 10 * s;
  c.beginPath();
  c.moveTo(x - 14 * s, y - 94 * s);
  c.lineTo(x - 21 * s, y - 78 * s);
  c.moveTo(x + 14 * s, y - 94 * s);
  c.lineTo(x + 21 * s, y - 78 * s);
  c.stroke();
  // head
  c.fillStyle = skin;
  c.beginPath();
  c.arc(x, y - 116 * s, 14.5 * s, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#2b211c';
  c.beginPath();
  c.arc(x - 5 * s, y - 117 * s, 1.7 * s, 0, Math.PI * 2);
  c.arc(x + 5 * s, y - 117 * s, 1.7 * s, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = '#7c4a2d';
  c.lineWidth = 1.8 * s;
  c.beginPath();
  c.arc(x, y - 110 * s, 5.5 * s, 0.25, Math.PI - 0.25);
  c.stroke();
  if (opt.hat === 'cap') {
    c.fillStyle = opt.hatColour || '#f5b301';
    c.beginPath();
    c.arc(x, y - 122 * s, 15 * s, Math.PI, 0);
    c.fill();
    c.fillRect(x, y - 124 * s, 24 * s, 4.5 * s);
  } else if (opt.hat === 'cone') {
    c.fillStyle = '#e8c877';
    c.beginPath();
    c.moveTo(x - 26 * s, y - 124 * s);
    c.lineTo(x, y - 152 * s);
    c.lineTo(x + 26 * s, y - 124 * s);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(150,110,40,0.7)';
    c.lineWidth = 1.6 * s;
    c.stroke();
  } else if (opt.hat === 'bun') {
    c.fillStyle = hair;
    c.beginPath();
    c.arc(x, y - 122 * s, 14.5 * s, Math.PI * 0.95, Math.PI * 2.05);
    c.fill();
    c.beginPath();
    c.arc(x, y - 136 * s, 7 * s, 0, Math.PI * 2);
    c.fill();
  } else {
    c.fillStyle = hair;
    c.beginPath();
    c.arc(x, y - 121 * s, 14.5 * s, Math.PI * 0.92, Math.PI * 2.08);
    c.fill();
  }
  if (opt.basket) {
    c.fillStyle = '#b07a3f';
    c.beginPath();
    c.moveTo(x + 12 * s, y - 56 * s);
    c.lineTo(x + 40 * s, y - 56 * s);
    c.lineTo(x + 35 * s, y - 32 * s);
    c.lineTo(x + 17 * s, y - 32 * s);
    c.closePath();
    c.fill();
    c.strokeStyle = 'rgba(90,55,20,0.65)';
    c.lineWidth = 1.6 * s;
    for (let i = 0; i < 3; i++) {
      c.beginPath();
      c.moveTo(x + (14 + i * 2) * s, y - (50 - i * 7) * s);
      c.lineTo(x + (38 - i * 2) * s, y - (50 - i * 7) * s);
      c.stroke();
    }
    c.fillStyle = '#e2543e';
    c.beginPath();
    c.arc(x + 21 * s, y - 58 * s, 6 * s, 0, Math.PI * 2);
    c.arc(x + 32 * s, y - 59 * s, 6 * s, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = '#3f9e4d';
    c.beginPath();
    c.arc(x + 26 * s, y - 63 * s, 5.5 * s, 0, Math.PI * 2);
    c.fill();
  }
}

export function cat(c, x, y, s, colour = '#e8913a') {
  shadow(c, x, y + 2, 30 * s);
  c.strokeStyle = colour;
  c.lineWidth = 7 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x + 26 * s, y - 14 * s);
  c.quadraticCurveTo(x + 48 * s, y - 30 * s, x + 40 * s, y - 56 * s);
  c.stroke();
  c.fillStyle = colour;
  c.beginPath();
  c.ellipse(x, y - 20 * s, 32 * s, 19 * s, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(x - 30 * s, y - 38 * s, 16 * s, 0, Math.PI * 2);
  c.fill();
  for (const dx of [-42, -20]) {
    c.beginPath();
    c.moveTo(x + dx * s, y - 48 * s);
    c.lineTo(x + (dx + 5) * s, y - 64 * s);
    c.lineTo(x + (dx + 12) * s, y - 47 * s);
    c.closePath();
    c.fill();
  }
  c.strokeStyle = 'rgba(120,60,10,0.55)';
  c.lineWidth = 3.4 * s;
  for (let i = 0; i < 3; i++) {
    c.beginPath();
    c.moveTo(x + (-6 + i * 13) * s, y - 37 * s);
    c.lineTo(x + (-3 + i * 13) * s, y - 22 * s);
    c.stroke();
  }
  c.fillStyle = '#2b211c';
  c.beginPath();
  c.arc(x - 36 * s, y - 40 * s, 2.2 * s, 0, Math.PI * 2);
  c.arc(x - 24 * s, y - 40 * s, 2.2 * s, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#c94f6d';
  c.beginPath();
  c.moveTo(x - 33 * s, y - 33 * s);
  c.lineTo(x - 27 * s, y - 33 * s);
  c.lineTo(x - 30 * s, y - 29 * s);
  c.closePath();
  c.fill();
  c.fillStyle = colour;
  c.fillRect(x - 24 * s, y - 12 * s, 9 * s, 12 * s);
  c.fillRect(x + 14 * s, y - 12 * s, 9 * s, 12 * s);
}

export function dog(c, x, y, s, colour = '#a9744f') {
  shadow(c, x, y + 2, 34 * s);
  c.strokeStyle = colour;
  c.lineWidth = 7 * s;
  c.lineCap = 'round';
  c.beginPath();
  c.moveTo(x - 32 * s, y - 34 * s);
  c.quadraticCurveTo(x - 52 * s, y - 52 * s, x - 44 * s, y - 68 * s);
  c.stroke();
  c.fillStyle = colour;
  c.beginPath();
  c.ellipse(x, y - 32 * s, 36 * s, 21 * s, 0, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.arc(x + 38 * s, y - 52 * s, 17 * s, 0, Math.PI * 2);
  c.fill();
  c.beginPath();
  c.ellipse(x + 54 * s, y - 44 * s, 12 * s, 8 * s, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#7c5233';
  c.beginPath();
  c.ellipse(x + 30 * s, y - 62 * s, 8 * s, 15 * s, 0.5, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = '#2b211c';
  c.beginPath();
  c.arc(x + 43 * s, y - 55 * s, 2.4 * s, 0, Math.PI * 2);
  c.arc(x + 64 * s, y - 46 * s, 3.4 * s, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = colour;
  for (const dx of [-26, -12, 16, 28]) c.fillRect(x + dx * s, y - 22 * s, 9 * s, 22 * s);
  c.fillStyle = '#d64541';
  c.fillRect(x + 24 * s, y - 44 * s, 16 * s, 6 * s);
}

export function tree(c, x, y, s, leaf = '#2f8f5b', trunk = '#7c5233') {
  shadow(c, x, y + 2, 44 * s);
  c.fillStyle = trunk;
  c.beginPath();
  c.moveTo(x - 8 * s, y);
  c.quadraticCurveTo(x - 5 * s, y - 70 * s, x - 16 * s, y - 104 * s);
  c.lineTo(x - 6 * s, y - 108 * s);
  c.quadraticCurveTo(x, y - 78 * s, x + 4 * s, y - 108 * s);
  c.lineTo(x + 14 * s, y - 102 * s);
  c.quadraticCurveTo(x + 6 * s, y - 66 * s, x + 9 * s, y);
  c.closePath();
  c.fill();
  const blobs = [[0, -138, 52], [-42, -112, 38], [42, -112, 40], [-18, -162, 36], [22, -160, 34]];
  for (const [dx, dy, r] of blobs) {
    c.fillStyle = leaf;
    c.beginPath();
    c.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
    c.fill();
  }
  c.fillStyle = 'rgba(255,255,255,0.16)';
  for (const [dx, dy, r] of blobs) {
    c.beginPath();
    c.arc(x + (dx - r * 0.3) * s, y + (dy - r * 0.3) * s, r * 0.55 * s, 0, Math.PI * 2);
    c.fill();
  }
}

export function lanternString(c, x1, y1, x2, y2, count, t, colours) {
  const sag = 34;
  c.strokeStyle = 'rgba(70,45,25,0.85)';
  c.lineWidth = 2.2;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag * 2, x2, y2);
  c.stroke();
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + sag * 2) + u * u * y2;
    const sway = Math.sin(t * 1.8 + i * 1.3) * 3;
    lantern(c, x + sway, y + 14, 11, colours[i % colours.length]);
  }
}

export function lantern(c, x, y, r, colour) {
  const glow = c.createRadialGradient(x, y, 2, x, y, r * 2.6);
  glow.addColorStop(0, 'rgba(255,205,90,0.5)');
  glow.addColorStop(1, 'rgba(255,205,90,0)');
  c.fillStyle = glow;
  c.beginPath();
  c.arc(x, y, r * 2.6, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = 'rgba(70,45,25,0.9)';
  c.lineWidth = 1.8;
  c.beginPath();
  c.moveTo(x, y - r - 9);
  c.lineTo(x, y - r + 2);
  c.stroke();
  c.fillStyle = colour;
  c.beginPath();
  c.ellipse(x, y, r * 0.82, r, 0, 0, Math.PI * 2);
  c.fill();
  c.strokeStyle = 'rgba(120,50,10,0.55)';
  c.lineWidth = 1.4;
  for (const f of [-0.5, 0, 0.5]) {
    c.beginPath();
    c.ellipse(x, y, Math.abs(f) * r * 1.2 + 2, r, 0, 0, Math.PI * 2);
    c.stroke();
  }
  c.fillStyle = '#8a5a1e';
  c.fillRect(x - r * 0.4, y - r - 3, r * 0.8, 4);
  c.fillRect(x - r * 0.4, y + r - 1, r * 0.8, 4);
}

export function bunting(c, x1, y1, x2, y2, count, colours) {
  c.strokeStyle = 'rgba(70,45,25,0.8)';
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + 56, x2, y2);
  c.stroke();
  for (let i = 0; i < count; i++) {
    const u = (i + 0.5) / count;
    const x = (1 - u) * (1 - u) * x1 + 2 * (1 - u) * u * ((x1 + x2) / 2) + u * u * x2;
    const y = (1 - u) * (1 - u) * y1 + 2 * (1 - u) * u * (Math.max(y1, y2) + 56) + u * u * y2;
    c.fillStyle = colours[i % colours.length];
    c.beginPath();
    c.moveTo(x - 13, y);
    c.lineTo(x + 13, y);
    c.lineTo(x, y + 30);
    c.closePath();
    c.fill();
  }
}

export function signBoard(c, x, y, w, h, text, bg = '#fff3d6', fg = '#8a3b12') {
  c.fillStyle = 'rgba(60,35,10,0.25)';
  c.fillRect(x + 3, y + 4, w, h);
  c.fillStyle = bg;
  c.fillRect(x, y, w, h);
  c.strokeStyle = '#8a5a1e';
  c.lineWidth = 3;
  c.strokeRect(x, y, w, h);
  c.fillStyle = fg;
  let size = Math.min(30, h * 0.58);
  c.font = `bold ${size}px Georgia, serif`;
  while (c.measureText(text).width > w - 14 && size > 11) {
    size -= 1.5;
    c.font = `bold ${size}px Georgia, serif`;
  }
  c.textAlign = 'center';
  c.textBaseline = 'middle';
  c.fillText(text, x + w / 2, y + h / 2 + 1);
}

export function crate(c, x, y, w, h, fruit, count) {
  c.fillStyle = '#a9743f';
  c.fillRect(x, y, w, h);
  c.strokeStyle = 'rgba(80,48,16,0.7)';
  c.lineWidth = 2;
  c.strokeRect(x, y, w, h);
  c.beginPath();
  c.moveTo(x, y + h / 2);
  c.lineTo(x + w, y + h / 2);
  c.stroke();
  const r = rnd(x * 7 + y);
  for (let i = 0; i < count; i++) {
    const fx = x + 12 + (i % 5) * ((w - 24) / 4) + (r() - 0.5) * 4;
    const fy = y - 6 - Math.floor(i / 5) * 15;
    c.fillStyle = fruit;
    c.beginPath();
    c.arc(fx, fy, 10, 0, Math.PI * 2);
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)';
    c.beginPath();
    c.arc(fx - 3, fy - 3, 3.4, 0, Math.PI * 2);
    c.fill();
  }
}

export function flowers(c, seed, y, count, colours) {
  const r = rnd(seed);
  for (let i = 0; i < count; i++) {
    const x = 14 + r() * (PANEL_W - 28);
    const fy = y + r() * (PANEL_H - y - 16);
    const col = colours[i % colours.length];
    c.strokeStyle = '#2f8f5b';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, fy + 10);
    c.lineTo(x, fy);
    c.stroke();
    c.fillStyle = col;
    for (let p = 0; p < 5; p++) {
      const a = (p / 5) * Math.PI * 2;
      c.beginPath();
      c.arc(x + Math.cos(a) * 4.6, fy + Math.sin(a) * 4.6, 3.8, 0, Math.PI * 2);
      c.fill();
    }
    c.fillStyle = '#ffd94d';
    c.beginPath();
    c.arc(x, fy, 3, 0, Math.PI * 2);
    c.fill();
  }
}

export function water(c, y, colour, t, seed) {
  c.fillStyle = colour;
  c.fillRect(0, y, PANEL_W, PANEL_H - y);
  const r = rnd(seed);
  c.strokeStyle = 'rgba(255,255,255,0.55)';
  c.lineWidth = 2.4;
  c.lineCap = 'round';
  for (let i = 0; i < 42; i++) {
    const x = r() * PANEL_W;
    const wy = y + 12 + r() * (PANEL_H - y - 24);
    const w = 16 + r() * 34;
    const drift = Math.sin(t * 1.6 + i * 1.7) * 5;
    c.beginPath();
    c.moveTo(x + drift, wy);
    c.quadraticCurveTo(x + drift + w / 2, wy - 4, x + drift + w, wy);
    c.stroke();
  }
}

export function boat(c, x, y, s, hull, sail) {
  shadow(c, x, y + 16 * s, 74 * s);
  c.strokeStyle = '#6b4423';
  c.lineWidth = 5 * s;
  c.beginPath();
  c.moveTo(x, y - 118 * s);
  c.lineTo(x, y - 6 * s);
  c.stroke();
  c.fillStyle = sail;
  c.beginPath();
  c.moveTo(x + 4 * s, y - 114 * s);
  c.quadraticCurveTo(x + 58 * s, y - 72 * s, x + 46 * s, y - 26 * s);
  c.lineTo(x + 4 * s, y - 26 * s);
  c.closePath();
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.85)';
  c.beginPath();
  c.moveTo(x - 4 * s, y - 104 * s);
  c.quadraticCurveTo(x - 44 * s, y - 70 * s, x - 36 * s, y - 26 * s);
  c.lineTo(x - 4 * s, y - 26 * s);
  c.closePath();
  c.fill();
  c.fillStyle = hull;
  c.beginPath();
  c.moveTo(x - 78 * s, y - 22 * s);
  c.lineTo(x + 78 * s, y - 22 * s);
  c.lineTo(x + 54 * s, y + 14 * s);
  c.lineTo(x - 54 * s, y + 14 * s);
  c.closePath();
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.8)';
  c.fillRect(x - 78 * s, y - 22 * s, 156 * s, 7 * s);
}

export function house(c, x, y, w, h, wall, roof) {
  shadow(c, x + w / 2, y + 3, w * 0.56);
  c.fillStyle = wall;
  c.fillRect(x, y - h, w, h);
  c.fillStyle = roof;
  c.beginPath();
  c.moveTo(x - 14, y - h);
  c.lineTo(x + w / 2, y - h - h * 0.52);
  c.lineTo(x + w + 14, y - h);
  c.closePath();
  c.fill();
  c.strokeStyle = 'rgba(90,40,20,0.45)';
  c.lineWidth = 2;
  for (let i = 1; i < 4; i++) {
    const yy = y - h - (h * 0.52 * i) / 4;
    const inset = (w / 2 + 14) * (i / 4);
    c.beginPath();
    c.moveTo(x - 14 + inset, yy);
    c.lineTo(x + w + 14 - inset, yy);
    c.stroke();
  }
}

export function windowPane(c, x, y, w, h, lit = '#bfe6f2') {
  c.fillStyle = '#6b4423';
  c.fillRect(x - 3, y - 3, w + 6, h + 6);
  c.fillStyle = lit;
  c.fillRect(x, y, w, h);
  c.strokeStyle = '#6b4423';
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(x + w / 2, y);
  c.lineTo(x + w / 2, y + h);
  c.moveTo(x, y + h / 2);
  c.lineTo(x + w, y + h / 2);
  c.stroke();
  c.fillStyle = 'rgba(255,255,255,0.5)';
  c.beginPath();
  c.moveTo(x + 4, y + h - 4);
  c.lineTo(x + w * 0.45, y + 4);
  c.lineTo(x + w * 0.68, y + 4);
  c.lineTo(x + 16, y + h - 4);
  c.closePath();
  c.fill();
}

export function balloon(c, x, y, r, colour) {
  c.strokeStyle = 'rgba(70,45,25,0.8)';
  c.lineWidth = 1.8;
  c.beginPath();
  c.moveTo(x, y + r);
  c.quadraticCurveTo(x + 8, y + r + 26, x - 2, y + r + 52);
  c.stroke();
  c.fillStyle = colour;
  c.beginPath();
  c.ellipse(x, y, r * 0.84, r, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.45)';
  c.beginPath();
  c.ellipse(x - r * 0.32, y - r * 0.36, r * 0.24, r * 0.38, -0.5, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = colour;
  c.beginPath();
  c.moveTo(x - 5, y + r - 2);
  c.lineTo(x + 5, y + r - 2);
  c.lineTo(x, y + r + 7);
  c.closePath();
  c.fill();
}

export function umbrella(c, x, y, s, colour, stripe = '#ffffff') {
  c.strokeStyle = '#6b4423';
  c.lineWidth = 5 * s;
  c.beginPath();
  c.moveTo(x, y);
  c.lineTo(x, y - 92 * s);
  c.stroke();
  for (let i = 0; i < 6; i++) {
    c.fillStyle = i % 2 ? stripe : colour;
    c.beginPath();
    c.moveTo(x, y - 118 * s);
    const a1 = Math.PI + (i / 6) * Math.PI;
    const a2 = Math.PI + ((i + 1) / 6) * Math.PI;
    c.arc(x, y - 84 * s, 96 * s, a1, a2);
    c.closePath();
    c.fill();
  }
  c.fillStyle = colour;
  c.beginPath();
  c.arc(x, y - 120 * s, 6 * s, 0, Math.PI * 2);
  c.fill();
}
