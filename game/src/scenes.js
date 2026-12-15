// The five hand-drawn scenes. Each draw function paints one 560x420 panel;
// `v` is 0 for the left picture and 1 for the right, and every place the two
// differ is a branch on `v` whose centre and radius are listed in `diffs`,
// so what the player must find is exactly what the art changes.

import {
  rng, rr, circ, ell, poly, line, grad, star, sparkle, flower, leaf, cloud,
  pine, lampPost, bookRow, jar, gear, cat, gull, butterfly, stringLights,
  awning, crate, text,
} from './art.js';

export const PANEL_W = 560;
export const PANEL_H = 420;

// ---------------------------------------------------------------- workshop
function drawWorkshop(c, v) {
  grad(c, 0, 0, PANEL_W, PANEL_H, [[0, '#3d2c4e'], [0.62, '#5b3d5e'], [1, '#2e2138']]);
  // wallpaper diamonds
  c.fillStyle = 'rgba(255,220,170,0.07)';
  for (let y = 18; y < 300; y += 42) {
    for (let x = 20 + ((y / 42) % 2) * 21; x < PANEL_W; x += 42) {
      poly(c, [[x, y - 7], [x + 7, y], [x, y + 7], [x - 7, y]], 'rgba(255,220,170,0.07)');
    }
  }
  // floor + rug
  c.fillStyle = '#4a2f22';
  c.fillRect(0, 330, PANEL_W, 90);
  c.strokeStyle = 'rgba(0,0,0,0.35)';
  c.lineWidth = 2;
  for (let x = 30; x < PANEL_W; x += 74) line(c, x, 330, x - 26, 420, 'rgba(0,0,0,0.35)', 2);
  ell(c, 280, 386, 205, 30, '#7e2f3d');
  ell(c, 280, 386, 178, 23, '#93394a');
  ell(c, 280, 386, 120, 15, '#7e2f3d');
  for (let i = 0; i < 9; i++) circ(c, 120 + i * 40, 386, 4, '#e8b45a');

  // arched window with night sky (diff: the bright star by the moon)
  rr(c, 36, 34, 132, 190, 60);
  c.fillStyle = '#1b2447';
  c.fill();
  c.save();
  rr(c, 36, 34, 132, 190, 60);
  c.clip();
  const r = rng(77);
  for (let i = 0; i < 46; i++) circ(c, 40 + r() * 124, 38 + r() * 180, 1 + r() * 1.6, 'rgba(255,255,255,0.85)');
  circ(c, 128, 84, 24, '#f6e7bd');
  circ(c, 138, 76, 20, '#1b2447');
  if (v === 0) sparkle(c, 66, 70, 11, '#ffe9a8');
  else sparkle(c, 66, 70, 5, 'rgba(255,233,168,0.45)');
  poly(c, [[30, 224], [84, 168], [128, 204], [172, 160], [176, 224]], '#141c38');
  c.restore();
  rr(c, 36, 34, 132, 190, 60);
  c.strokeStyle = '#c9974f';
  c.lineWidth = 7;
  c.stroke();
  line(c, 102, 40, 102, 224, '#c9974f', 5);
  line(c, 38, 132, 166, 132, '#c9974f', 5);
  // curtains
  poly(c, [[30, 30], [66, 30], [52, 150], [34, 236], [24, 236]], '#8e3049');
  poly(c, [[174, 30], [138, 30], [152, 150], [170, 236], [180, 236]], '#8e3049');
  circ(c, 48, 168, 7, '#e8b45a');
  circ(c, 156, 168, 7, '#e8b45a');

  // poster of a gear (diff: teeth count / colour)
  rr(c, 196, 44, 92, 116, 4);
  c.fillStyle = '#f4e7cf';
  c.fill();
  c.strokeStyle = '#8a5a33';
  c.lineWidth = 5;
  c.stroke();
  gear(c, 242, 96, 30, v === 0 ? 9 : 7, v === 0 ? '#b07a3f' : '#7d8aa0');
  text(c, 'TEMPVS', 242, 146, 15, '#6b4a2a');

  // the great wall clock (diff: the time)
  circ(c, 392, 104, 66, '#6b4423');
  circ(c, 392, 104, 57, '#f7ecd2');
  circ(c, 392, 104, 57, null);
  c.strokeStyle = '#c9974f';
  c.lineWidth = 3;
  c.beginPath(); c.arc(392, 104, 57, 0, Math.PI * 2); c.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    const big = i % 3 === 0;
    line(c, 392 + Math.sin(a) * (big ? 44 : 49), 104 - Math.cos(a) * (big ? 44 : 49),
      392 + Math.sin(a) * 53, 104 - Math.cos(a) * 53, '#5a3d24', big ? 4 : 2);
  }
  const hourA = v === 0 ? (10.17 / 12) * Math.PI * 2 : (4.83 / 12) * Math.PI * 2;
  const minA = v === 0 ? (10 / 60) * Math.PI * 2 : (50 / 60) * Math.PI * 2;
  line(c, 392, 104, 392 + Math.sin(hourA) * 32, 104 - Math.cos(hourA) * 32, '#33241a', 6);
  line(c, 392, 104, 392 + Math.sin(minA) * 46, 104 - Math.cos(minA) * 46, '#33241a', 4);
  circ(c, 392, 104, 6, '#b07a3f');
  // pendulum case
  rr(c, 372, 168, 40, 74, 8);
  c.fillStyle = 'rgba(90,60,35,0.9)';
  c.fill();
  line(c, 392, 176, 405, 224, '#c9974f', 3);
  circ(c, 406, 228, 11, '#e8b45a');

  // shelf with jars and books (diff: middle jar colour)
  c.fillStyle = '#6b4423';
  c.fillRect(472, 128, 80, 9);
  c.fillRect(472, 208, 80, 9);
  jar(c, 478, 128, 26, 44, '#7fb069');
  jar(c, 508, 128, 26, 52, v === 0 ? '#e07a5f' : '#4d96c9');
  jar(c, 478, 208, 24, 38, '#f2cc8f');
  bookRow(c, 506, 208, 3, 31, ['#9b3d54', '#3d6e9b', '#5f8d4e']);
  // hanging keys
  line(c, 492, 218, 492, 244, '#c9974f', 3);
  circ(c, 492, 252, 8, null);
  c.strokeStyle = '#e8b45a'; c.lineWidth = 4;
  c.beginPath(); c.arc(492, 252, 8, 0, Math.PI * 2); c.stroke();
  line(c, 492, 260, 492, 282, '#e8b45a', 4);
  line(c, 492, 274, 502, 274, '#e8b45a', 4);
  line(c, 492, 282, 500, 282, '#e8b45a', 4);

  // workbench
  c.fillStyle = '#7a4e2a';
  c.fillRect(56, 292, 448, 18);
  c.fillStyle = '#5f3b1f';
  c.fillRect(72, 310, 18, 66);
  c.fillRect(470, 310, 18, 66);
  c.fillRect(56, 310, 448, 10);
  // drawers with knobs
  for (let i = 0; i < 3; i++) {
    rr(c, 120 + i * 118, 326, 104, 40, 4);
    c.fillStyle = '#6b4423';
    c.fill();
    circ(c, 172 + i * 118, 346, 6, '#e8b45a');
  }
  // open book + spectacles
  poly(c, [[150, 292], [196, 282], [196, 262], [150, 272]], '#f7ecd2');
  poly(c, [[242, 292], [196, 282], [196, 262], [242, 272]], '#efe0c2');
  c.strokeStyle = 'rgba(90,60,35,0.55)';
  c.lineWidth = 2;
  for (let i = 0; i < 3; i++) {
    line(c, 158, 276 + i * 5, 188, 269 + i * 5, 'rgba(90,60,35,0.55)', 2);
    line(c, 204, 269 + i * 5, 234, 276 + i * 5, 'rgba(90,60,35,0.55)', 2);
  }
  // scattered gears and a pocket watch on the bench
  gear(c, 286, 282, 15, 8, '#c9974f', '#7a4e2a');
  gear(c, 316, 286, 10, 7, '#9aa7ba', '#7a4e2a');
  circ(c, 352, 284, 13, '#e8b45a');
  circ(c, 352, 284, 9, '#f7ecd2');
  line(c, 352, 284, 352, 277, '#33241a', 2);
  line(c, 352, 284, 358, 287, '#33241a', 2);
  // teapot and mug (diff: mug colour)
  ell(c, 108, 280, 24, 16, '#4d96c9');
  poly(c, [[128, 272], [146, 262], [132, 284]], '#4d96c9');
  c.beginPath(); c.arc(86, 278, 11, Math.PI * 0.5, Math.PI * 1.5);
  c.strokeStyle = '#4d96c9'; c.lineWidth = 5; c.stroke();
  circ(c, 108, 262, 5, '#35648c');
  rr(c, 392, 268, 24, 24, 4);
  c.fillStyle = v === 0 ? '#c94f6d' : '#3fa08a';
  c.fill();
  c.beginPath(); c.arc(420, 280, 8, -Math.PI / 2, Math.PI / 2);
  c.strokeStyle = v === 0 ? '#c94f6d' : '#3fa08a'; c.lineWidth = 4; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.65)';
  c.lineWidth = 2.5;
  c.beginPath(); c.moveTo(400, 260); c.quadraticCurveTo(396, 250, 401, 242); c.stroke();

  // desk lamp (diff: shade colour)
  line(c, 462, 292, 452, 238, '#2c3242', 6);
  line(c, 452, 238, 428, 218, '#2c3242', 6);
  ell(c, 462, 294, 20, 6, '#2c3242');
  const g = c.createRadialGradient(424, 226, 4, 424, 226, 86);
  g.addColorStop(0, 'rgba(255,220,150,0.5)');
  g.addColorStop(1, 'rgba(255,220,150,0)');
  circ(c, 424, 226, 86, g);
  poly(c, [[402, 238], [446, 238], [436, 206], [412, 206]], v === 0 ? '#2e7d6b' : '#b03a5b');
  circ(c, 424, 240, 7, '#ffe3a1');

  // plant on the bench (diff: number of blooms)
  poly(c, [[66, 292], [98, 292], [92, 264], [72, 264]], '#b0563a');
  c.fillStyle = '#8e4430';
  c.fillRect(63, 258, 38, 9);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.42;
    leaf(c, 82, 260, 34, a, i % 2 ? '#4e9a51' : '#3c7d44');
  }
  flower(c, 62, 232, 9, '#e87ea1');
  flower(c, 104, 228, 9, '#f2a65a');
  if (v === 0) flower(c, 83, 216, 10, '#c94f6d');

  // the workshop cat (diff: eyes open / asleep)
  cat(c, 486, 402, 0.95, '#e09a4e', v === 0, true);
  // toolbox on the floor
  rr(c, 36, 376, 74, 34, 5);
  c.fillStyle = '#9b3d54';
  c.fill();
  c.beginPath(); c.arc(73, 376, 20, Math.PI, 0);
  c.strokeStyle = '#6e2a3c'; c.lineWidth = 6; c.stroke();
  circ(c, 73, 392, 6, '#e8b45a');
}

// ------------------------------------------------------------------ market
function drawMarket(c, v) {
  grad(c, 0, 0, PANEL_W, PANEL_H, [[0, '#141b3d'], [0.55, '#2c2a5e'], [1, '#1d1836']]);
  const r = rng(1234);
  for (let i = 0; i < 90; i++) circ(c, r() * PANEL_W, r() * 190, 0.8 + r() * 1.7, 'rgba(255,255,255,0.85)');
  circ(c, 496, 56, 27, '#f6e7bd');
  circ(c, 484, 48, 6, '#e8d5a8');
  circ(c, 506, 66, 4.5, '#e8d5a8');
  cloud(c, 96, 52, 0.9, 'rgba(70,70,120,0.8)');
  cloud(c, 330, 36, 0.7, 'rgba(70,70,120,0.7)');
  // rooftops silhouette
  poly(c, [[0, 210], [0, 150], [70, 118], [140, 150], [140, 210]], '#1a1f42');
  poly(c, [[400, 210], [400, 142], [478, 108], [560, 146], [560, 210]], '#1a1f42');
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 3 === 0 ? '#ffd98a' : 'rgba(255,217,138,0.35)';
    c.fillRect(24 + (i % 4) * 30, 156 + Math.floor(i / 4) * 30, 13, 17);
    c.fillRect(428 + (i % 4) * 30, 150 + Math.floor(i / 4) * 30, 13, 17);
  }
  // cobbled ground
  grad(c, 0, 330, PANEL_W, 90, [[0, '#33305c'], [1, '#211d40']]);
  c.strokeStyle = 'rgba(160,160,220,0.18)';
  c.lineWidth = 2;
  const r2 = rng(55);
  for (let i = 0; i < 34; i++) {
    c.beginPath();
    c.ellipse(r2() * PANEL_W, 338 + r2() * 74, 20 + r2() * 22, 6 + r2() * 5, 0, 0, Math.PI * 2);
    c.stroke();
  }
  // string lights (diff: one bulb dark on the right string)
  stringLights(c, -6, 66, 286, 44, 74, 9, ['#ffcf6e', '#ff8fa3', '#7fd1c0', '#f2a65a']);
  stringLights(c, 286, 44, 566, 78, 70, 9, ['#7fd1c0', '#ffcf6e', '#f2a65a', '#ff8fa3'], v === 0 ? -1 : 5);

  // left stall: fruit
  c.fillStyle = '#5f3b1f';
  c.fillRect(44, 196, 10, 150);
  c.fillRect(226, 196, 10, 150);
  awning(c, 30, 168, 224, 34, v === 0 ? ['#c94f6d', '#f7ecd2'] : ['#3d6e9b', '#f7ecd2']);
  c.fillStyle = '#7a4e2a';
  c.fillRect(36, 306, 208, 14);
  c.fillRect(44, 320, 192, 40);
  c.fillStyle = '#66431f';
  for (let i = 0; i < 5; i++) c.fillRect(56 + i * 40, 320, 4, 40);
  crate(c, 48, 272, 84, 34, '#e8543f', 9);
  crate(c, 142, 272, 84, 34, '#f29c38', 12);
  // hanging sign (diff: symbol)
  line(c, 86, 202, 86, 218, '#c9974f', 3);
  line(c, 118, 202, 118, 218, '#c9974f', 3);
  rr(c, 66, 218, 72, 40, 6);
  c.fillStyle = '#f4e7cf';
  c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 3; c.stroke();
  if (v === 0) { circ(c, 102, 240, 11, '#e8543f'); leaf(c, 102, 230, 15, -0.7, '#4e9a51'); }
  else { ell(c, 102, 242, 13, 10, '#f29c38'); leaf(c, 102, 233, 14, -0.7, '#4e9a51'); }
  // lanterns on the stall posts (diff: left lantern colour)
  for (const [lx, col] of [[49, v === 0 ? '#ff8fa3' : '#7fd1c0'], [231, '#ffcf6e']]) {
    const g = c.createRadialGradient(lx, 232, 2, lx, 232, 40);
    g.addColorStop(0, 'rgba(255,220,150,0.45)');
    g.addColorStop(1, 'rgba(255,220,150,0)');
    circ(c, lx, 232, 40, g);
    ell(c, lx, 232, 13, 17, col);
    c.strokeStyle = 'rgba(0,0,0,0.25)';
    c.lineWidth = 1.6;
    for (const dx of [-8, 0, 8]) {
      c.beginPath(); c.ellipse(lx, 232, Math.abs(dx) + 3, 17, 0, 0, Math.PI * 2); c.stroke();
    }
    c.fillStyle = '#8a5a33';
    c.fillRect(lx - 7, 212, 14, 5);
    line(c, lx, 249, lx, 262, '#e8b45a', 3);
    circ(c, lx, 266, 4, '#e8b45a');
  }

  // right stall: pottery and cloth
  c.fillStyle = '#5f3b1f';
  c.fillRect(322, 196, 10, 150);
  c.fillRect(504, 196, 10, 150);
  awning(c, 308, 168, 224, 34, ['#2e7d6b', '#f7ecd2']);
  c.fillStyle = '#7a4e2a';
  c.fillRect(314, 306, 208, 14);
  c.fillRect(322, 320, 192, 40);
  // pots on the counter (diff: tall vase pattern)
  const pot = (x, h, col, stripe) => {
    c.beginPath();
    c.moveTo(x - 15, 306);
    c.quadraticCurveTo(x - 19, 306 - h * 0.55, x - 8, 306 - h);
    c.lineTo(x + 8, 306 - h);
    c.quadraticCurveTo(x + 19, 306 - h * 0.55, x + 15, 306);
    c.closePath();
    c.fillStyle = col;
    c.fill();
    if (stripe) {
      c.fillStyle = 'rgba(255,255,255,0.75)';
      c.fillRect(x - 14, 306 - h * 0.45, 28, 6);
    }
    ell(c, x, 306 - h, 9, 3.5, 'rgba(0,0,0,0.3)');
  };
  pot(400, 52, '#4d96c9', v === 0);
  pot(440, 38, '#c94f6d', true);
  pot(474, 62, '#e8b45a', false);
  pot(508, 44, '#7fb069', true);
  // folded cloth stack (diff: top cloth colour)
  const clothCols = [v === 0 ? '#9b5de5' : '#00b4a2', '#f15bb5', '#fee440', '#00bbf9'];
  clothCols.forEach((col, i) => {
    rr(c, 322, 292 - i * 13, 52, 13, 4);
    c.fillStyle = col;
    c.fill();
  });
  // bunting between stalls (diff: missing flag)
  c.beginPath();
  c.moveTo(238, 190);
  c.quadraticCurveTo(280, 216, 324, 190);
  c.strokeStyle = 'rgba(255,255,255,0.5)';
  c.lineWidth = 2;
  c.stroke();
  const flagCols = ['#ff8fa3', '#ffcf6e', '#7fd1c0', '#f2a65a', '#9b5de5'];
  for (let i = 0; i < 5; i++) {
    if (v === 1 && i === 2) continue;
    const t = (i + 0.5) / 5;
    const x = (1 - t) * (1 - t) * 238 + 2 * (1 - t) * t * 280 + t * t * 324;
    const y = (1 - t) * (1 - t) * 190 + 2 * (1 - t) * t * 216 + t * t * 190;
    poly(c, [[x - 10, y], [x + 10, y], [x, y + 20]], flagCols[i]);
  }
  // balloons tied to a crate (diff: one balloon gone)
  crate(c, 252, 356, 66, 34, '#8e6cc9', 21);
  const balloons = [[268, 268, '#ff8fa3'], [296, 244, '#7fd1c0'], [322, 272, '#ffcf6e']];
  balloons.forEach(([bx, by, col], i) => {
    if (v === 1 && i === 1) return;
    c.beginPath();
    c.moveTo(285, 356);
    c.quadraticCurveTo(bx + 8, (by + 356) / 2, bx, by + 26);
    c.strokeStyle = 'rgba(255,255,255,0.55)';
    c.lineWidth = 1.6;
    c.stroke();
    ell(c, bx, by, 21, 26, col);
    ell(c, bx - 7, by - 9, 6, 10, 'rgba(255,255,255,0.5)', -0.4);
    poly(c, [[bx - 4, by + 26], [bx + 4, by + 26], [bx, by + 33]], col);
  });
  // market cat asleep on a cushion (diff: tail)
  ell(c, 96, 392, 52, 14, '#9b3d54');
  ell(c, 96, 386, 46, 12, '#b04a63');
  cat(c, 84, 388, 0.72, '#8d99ae', false, true);
  // barrels
  for (const bx of [462, 510]) {
    rr(c, bx, 344, 40, 52, 9);
    c.fillStyle = '#7a4e2a';
    c.fill();
    c.fillStyle = '#4a2f22';
    c.fillRect(bx, 356, 40, 5);
    c.fillRect(bx, 380, 40, 5);
    ell(c, bx + 20, 346, 20, 6, '#96683c');
  }
}

// ------------------------------------------------------------------- cove
function drawCove(c, v) {
  grad(c, 0, 0, PANEL_W, 250, [[0, '#f7b267'], [0.55, '#f4845f'], [1, '#e65c6e']]);
  circ(c, 118, 196, 40, '#ffe3a1');
  circ(c, 118, 196, 52, 'rgba(255,227,161,0.25)');
  cloud(c, 120, 66, 1.05, 'rgba(255,214,190,0.9)');
  cloud(c, 356, 46, 0.8, 'rgba(255,196,178,0.85)');
  cloud(c, 478, 104, 0.65, 'rgba(255,214,190,0.8)');
  // gulls (diff: one gull missing)
  gull(c, 238, 84, 1, 'rgba(90,40,60,0.8)');
  gull(c, 300, 116, 0.75, 'rgba(90,40,60,0.7)');
  if (v === 0) gull(c, 196, 128, 0.6, 'rgba(90,40,60,0.65)');
  gull(c, 428, 150, 0.7, 'rgba(90,40,60,0.7)');
  // distant headland
  poly(c, [[0, 252], [0, 216], [120, 196], [236, 232], [300, 252]], '#7a4460');
  // sea
  grad(c, 0, 248, PANEL_W, 172, [[0, '#2e7d9b'], [1, '#17536e']]);
  const r = rng(4242);
  c.strokeStyle = 'rgba(255,255,255,0.4)';
  c.lineWidth = 2.4;
  for (let i = 0; i < 42; i++) {
    const x = r() * PANEL_W;
    const y = 258 + r() * 148;
    const w = 14 + r() * 30;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + w / 2, y - 5, x + w, y);
    c.stroke();
  }
  // sun glitter path
  const r3 = rng(99);
  c.fillStyle = 'rgba(255,220,150,0.75)';
  for (let i = 0; i < 26; i++) {
    const y = 256 + i * 6;
    const w = 12 + r3() * (18 + i * 1.6);
    rr(c, 118 - w / 2 + (r3() - 0.5) * 22, y, w, 3.4, 2);
    c.fill();
  }
  // rocky point + lighthouse (diff: stripe colour)
  poly(c, [[372, 420], [404, 300], [452, 262], [516, 286], [560, 340], [560, 420]], '#4c3a52');
  poly(c, [[404, 300], [452, 262], [486, 278], [440, 330], [398, 356]], '#5d4964');
  const stripe = v === 0 ? '#d64550' : '#2e7d6b';
  poly(c, [[448, 268], [492, 268], [486, 150], [454, 150]], '#f7f2e4');
  c.save();
  poly(c, [[448, 268], [492, 268], [486, 150], [454, 150]], '#f7f2e4');
  c.clip();
  c.fillStyle = stripe;
  c.fillRect(444, 196, 56, 30);
  c.fillRect(444, 150, 56, 22);
  c.fillRect(444, 244, 56, 24);
  c.restore();
  // lamp room + beam (diff: beam on/off at dusk)
  if (v === 0) {
    const g = c.createLinearGradient(470, 128, 180, 84);
    g.addColorStop(0, 'rgba(255,236,170,0.5)');
    g.addColorStop(1, 'rgba(255,236,170,0)');
    poly(c, [[466, 118], [180, 66], [196, 108], [466, 140]], g);
  }
  rr(c, 452, 116, 36, 34, 3);
  c.fillStyle = '#ffe9a8';
  c.fill();
  c.strokeStyle = '#33302e'; c.lineWidth = 3; c.stroke();
  line(c, 470, 116, 470, 150, '#33302e', 3);
  poly(c, [[446, 116], [494, 116], [470, 92]], '#33302e');
  circ(c, 470, 88, 4.5, '#33302e');
  // keeper's cottage (diff: window lit)
  rr(c, 384, 300, 76, 52, 3);
  c.fillStyle = '#f2e4c8';
  c.fill();
  poly(c, [[376, 302], [468, 302], [422, 268]], '#8e4430');
  rr(c, 414, 318, 18, 34, 3);
  c.fillStyle = '#6b4423';
  c.fill();
  circ(c, 428, 336, 2.6, '#e8b45a');
  rr(c, 392, 312, 16, 16, 2);
  c.fillStyle = v === 0 ? '#ffd98a' : '#5a6b7d';
  c.fill();
  c.strokeStyle = '#6b4423'; c.lineWidth = 2.4; c.stroke();
  line(c, 400, 312, 400, 328, '#6b4423', 2);
  rr(c, 440, 312, 14, 14, 2);
  c.fillStyle = '#ffd98a';
  c.fill();
  c.stroke();
  // flag on the cottage (diff: flag colour)
  line(c, 422, 268, 422, 240, '#5a3d24', 3);
  poly(c, [[422, 240], [446, 247], [422, 255]], v === 0 ? '#e8b45a' : '#4d96c9');
  // fishing boat (diff: sail emblem)
  poly(c, [[150, 348], [252, 348], [232, 376], [172, 376]], '#8e4430');
  c.fillStyle = '#6e3423';
  c.fillRect(150, 342, 102, 9);
  line(c, 202, 342, 202, 252, '#5a3d24', 5);
  poly(c, [[208, 258], [208, 336], [248, 336]], '#f7f2e4');
  poly(c, [[196, 266], [196, 336], [162, 336]], '#f2e4c8');
  if (v === 0) star(c, 222, 306, 13, '#d64550');
  else circ(c, 222, 306, 11, '#2e7d9b');
  poly(c, [[202, 252], [224, 258], [202, 266]], '#d64550');
  circ(c, 182, 360, 5, '#f7f2e4');
  circ(c, 204, 360, 5, '#f7f2e4');
  circ(c, 226, 360, 5, '#f7f2e4');
  ell(c, 202, 384, 62, 7, 'rgba(255,255,255,0.35)');
  // buoy (diff: colour)
  poly(c, [[310, 392], [342, 392], [334, 362], [318, 362]], v === 0 ? '#e8543f' : '#f2b138');
  c.fillStyle = '#f7f2e4';
  c.fillRect(314, 374, 24, 8);
  circ(c, 326, 356, 6, v === 0 ? '#e8543f' : '#f2b138');
  ell(c, 326, 396, 30, 5, 'rgba(255,255,255,0.35)');
  // foreground rocks + starfish (diff: starfish present)
  poly(c, [[0, 420], [0, 378], [66, 360], [128, 392], [150, 420]], '#3d2f45');
  poly(c, [[30, 392], [76, 372], [112, 396], [70, 412]], '#4c3a52');
  if (v === 0) star(c, 82, 398, 13, '#f29c38', -0.4);
  circ(c, 40, 404, 7, '#e87ea1');
  circ(c, 118, 406, 6, '#f2cc8f');
}

// -------------------------------------------------------------- glasshouse
function drawGlasshouse(c, v) {
  grad(c, 0, 0, PANEL_W, PANEL_H, [[0, '#cfe8d8'], [0.6, '#a8d5ba'], [1, '#7fb98e']]);
  // glass panes + arch ribs
  c.strokeStyle = 'rgba(255,255,255,0.55)';
  c.lineWidth = 3;
  for (let x = 40; x < PANEL_W; x += 74) line(c, x, 0, x - 30, 330, 'rgba(255,255,255,0.4)', 3);
  for (let y = 52; y < 330; y += 66) line(c, 0, y, PANEL_W, y - 14, 'rgba(255,255,255,0.35)', 3);
  c.strokeStyle = '#3f6b4f';
  c.lineWidth = 7;
  c.beginPath(); c.arc(280, 330, 300, Math.PI, 0); c.stroke();
  c.beginPath(); c.arc(280, 330, 238, Math.PI, 0); c.stroke();
  line(c, 280, 28, 280, 330, '#3f6b4f', 6);
  // sunbeams
  poly(c, [[90, 0], [190, 0], [330, 330], [210, 330]], 'rgba(255,246,200,0.20)');
  poly(c, [[330, 0], [400, 0], [500, 330], [420, 330]], 'rgba(255,246,200,0.16)');
  // floor tiles + path
  c.fillStyle = '#8a6a4a';
  c.fillRect(0, 330, PANEL_W, 90);
  c.strokeStyle = 'rgba(0,0,0,0.22)';
  c.lineWidth = 2;
  for (let x = 0; x <= PANEL_W; x += 56) line(c, x, 330, x - 18, 420, 'rgba(0,0,0,0.22)', 2);
  line(c, 0, 362, PANEL_W, 362, 'rgba(0,0,0,0.22)', 2);
  line(c, 0, 394, PANEL_W, 394, 'rgba(0,0,0,0.22)', 2);
  poly(c, [[238, 420], [322, 420], [300, 330], [260, 330]], '#d9c49a');

  // big monstera left (diff: one leaf missing)
  const monstera = (x, y, s, skip) => {
    for (let i = 0; i < 8; i++) {
      if (i === skip) continue;
      const a = -Math.PI / 2 + (i - 3.5) * 0.36;
      const len = (86 + (i % 3) * 22) * s;
      line(c, x, y, x + Math.cos(a) * len * 0.7, y + Math.sin(a) * len * 0.7, '#2f6b3a', 4 * s);
      leaf(c, x + Math.cos(a) * len * 0.62, y + Math.sin(a) * len * 0.62, len * 0.55, a, i % 2 ? '#3c8a4c' : '#2f7a42');
    }
  };
  poly(c, [[52, 352], [118, 352], [108, 300], [62, 300]], '#b0563a');
  c.fillStyle = '#8e4430';
  c.fillRect(48, 292, 74, 12);
  monstera(85, 296, 1.05, v === 0 ? -1 : 2);
  // palm right
  poly(c, [[452, 352], [518, 352], [508, 300], [462, 300]], '#4d7a96');
  c.fillStyle = '#3a5f75';
  c.fillRect(448, 292, 74, 12);
  line(c, 485, 296, 478, 196, '#6b4a2a', 9);
  for (let i = 0; i < 7; i++) {
    const a = -Math.PI / 2 + (i - 3) * 0.44;
    c.beginPath();
    c.moveTo(478, 196);
    c.quadraticCurveTo(478 + Math.cos(a) * 62, 196 + Math.sin(a) * 62 - 18,
      478 + Math.cos(a) * 104, 196 + Math.sin(a) * 88 + 26);
    c.strokeStyle = i % 2 ? '#3c8a4c' : '#2f7a42';
    c.lineWidth = 7;
    c.lineCap = 'round';
    c.stroke();
  }
  // hanging planters (diff: middle planter blooms)
  for (const [hx, hy] of [[150, 96], [280, 66], [410, 96]]) {
    line(c, hx, 0, hx, hy - 22, '#3f6b4f', 3);
    poly(c, [[hx - 26, hy], [hx + 26, hy], [hx + 18, hy + 30], [hx - 18, hy + 30]], '#c97b4a');
    for (let i = 0; i < 6; i++) {
      const a = Math.PI * (0.15 + i * 0.14);
      leaf(c, hx, hy + 2, 34, a, i % 2 ? '#4e9a51' : '#3c7d44');
    }
  }
  flower(c, 150, 92, 9, '#e87ea1');
  flower(c, 410, 92, 9, '#f2a65a');
  if (v === 0) flower(c, 280, 60, 10, '#c94f6d');
  // fountain centre (diff: top droplet / spout)
  ell(c, 280, 348, 86, 20, '#7fa8b8');
  ell(c, 280, 342, 80, 17, '#a8ccd8');
  c.fillStyle = '#6b93a5';
  c.fillRect(268, 282, 24, 58);
  ell(c, 280, 284, 46, 11, '#7fa8b8');
  ell(c, 280, 280, 40, 9, '#a8ccd8');
  c.fillRect(274, 240, 12, 42);
  circ(c, 280, 234, 10, '#7fa8b8');
  c.strokeStyle = 'rgba(190,230,245,0.9)';
  c.lineWidth = 3.4;
  for (const dx of [-34, -17, 17, 34]) {
    c.beginPath();
    c.moveTo(280, 238);
    c.quadraticCurveTo(280 + dx * 1.5, 258, 280 + dx * 1.9, 282);
    c.stroke();
  }
  for (const dx of [-58, -30, 30, 58]) {
    c.beginPath();
    c.moveTo(280 + dx * 0.6, 286);
    c.quadraticCurveTo(280 + dx * 1.15, 310, 280 + dx * 1.25, 340);
    c.stroke();
  }
  if (v === 0) {
    c.beginPath(); c.moveTo(280, 224); c.lineTo(280, 206); c.stroke();
    circ(c, 280, 200, 5, 'rgba(190,230,245,0.95)');
  }
  // flower beds (diff: tulip colour on the left bed)
  const bed = (x, cols, seed) => {
    ell(c, x + 62, 386, 72, 22, '#5a4028');
    const r = rng(seed);
    for (let i = 0; i < 11; i++) {
      const fx = x + 8 + r() * 108;
      const fy = 356 + r() * 26;
      line(c, fx, fy + 18, fx, fy + 4, '#2f7a42', 3);
      flower(c, fx, fy, 8.5, cols[i % cols.length]);
    }
  };
  bed(18, v === 0 ? ['#e8543f', '#f2a65a', '#e87ea1'] : ['#9b5de5', '#f2a65a', '#e87ea1'], 7);
  bed(418, ['#f7d154', '#e87ea1', '#ffffff'], 13);
  // watering can (diff: colour)
  const canCol = v === 0 ? '#3fa08a' : '#e07a5f';
  rr(c, 176, 352, 46, 36, 7);
  c.fillStyle = canCol;
  c.fill();
  poly(c, [[222, 360], [252, 340], [258, 350], [226, 374]], canCol);
  circ(c, 256, 344, 8, canCol);
  c.beginPath(); c.arc(199, 352, 17, Math.PI, 0);
  c.strokeStyle = canCol; c.lineWidth = 6; c.stroke();
  // bench + book + teacup (diff: book cover)
  c.fillStyle = '#6b4a2a';
  c.fillRect(330, 356, 92, 9);
  c.fillRect(330, 330, 92, 8);
  c.fillRect(336, 365, 9, 30);
  c.fillRect(407, 365, 9, 30);
  c.fillRect(336, 338, 8, 20);
  c.fillRect(408, 338, 8, 20);
  rr(c, 348, 342, 34, 13, 3);
  c.fillStyle = v === 0 ? '#9b3d54' : '#3d6e9b';
  c.fill();
  c.fillStyle = '#f7ecd2';
  c.fillRect(352, 345, 26, 4);
  rr(c, 394, 340, 18, 14, 3);
  c.fillStyle = '#ffffff';
  c.fill();
  // butterfly (diff: wing colour) and bird (diff: crest)
  butterfly(c, 168, 196, 1.05, v === 0 ? '#9b5de5' : '#f29c38');
  butterfly(c, 404, 238, 0.75, '#4d96c9');
  const bird = (x, y, crest) => {
    ell(c, x, y, 20, 14, '#5aa7c9', -0.25);
    circ(c, x + 17, y - 11, 10, '#6fb8d8');
    poly(c, [[x + 26, y - 12], [x + 38, y - 8], [x + 26, y - 5]], '#f2a65a');
    circ(c, x + 20, y - 13, 2.6, '#20301f');
    if (crest) {
      line(c, x + 13, y - 19, x + 8, y - 32, '#d64550', 4);
      line(c, x + 17, y - 20, x + 16, y - 34, '#d64550', 4);
      line(c, x + 21, y - 19, x + 25, y - 31, '#d64550', 4);
    }
    ell(c, x - 2, y - 2, 13, 8, '#3d84a8', -0.4);
    poly(c, [[x - 18, y + 2], [x - 36, y - 6], [x - 34, y + 8]], '#3d84a8');
    ell(c, x + 4, y + 8, 11, 7, '#f2e4c8', -0.2);
  };
  bird(120, 262, true);
  line(c, 84, 282, 158, 272, '#6b4a2a', 6);
  leaf(c, 150, 273, 26, -0.5, '#4e9a51');
  leaf(c, 92, 280, 24, 2.8, '#3c7d44');
  // sign (diff: arrow direction)
  c.fillStyle = '#6b4a2a';
  c.fillRect(492, 236, 8, 64);
  rr(c, 448, 206, 96, 34, 6);
  c.fillStyle = '#f4e7cf';
  c.fill();
  c.strokeStyle = '#8a5a33'; c.lineWidth = 3; c.stroke();
  text(c, 'FERNS', 486, 224, 16, '#4a5d3a');
  if (v === 0) poly(c, [[520, 216], [536, 224], [520, 232]], '#4a5d3a');
  else poly(c, [[472, 216], [456, 224], [472, 232]], '#4a5d3a');
}

// ----------------------------------------------------------------- station
function drawStation(c, v) {
  grad(c, 0, 0, PANEL_W, PANEL_H, [[0, '#a8c6e0'], [0.5, '#d7e6f2'], [1, '#eef4fa']]);
  circ(c, 84, 62, 30, '#fff3cf');
  circ(c, 84, 62, 44, 'rgba(255,243,207,0.4)');
  cloud(c, 220, 54, 0.95, 'rgba(255,255,255,0.92)');
  cloud(c, 448, 40, 0.75, 'rgba(255,255,255,0.88)');
  // mountains
  poly(c, [[0, 236], [110, 108], [220, 236]], '#7d94b8');
  poly(c, [[110, 108], [142, 146], [122, 158], [104, 140], [84, 152]], '#ffffff');
  poly(c, [[150, 236], [300, 84], [450, 236]], '#6883ab');
  poly(c, [[300, 84], [344, 132], [318, 146], [296, 124], [272, 140]], '#ffffff');
  poly(c, [[380, 236], [486, 130], [560, 200], [560, 236]], '#7d94b8');
  poly(c, [[486, 130], [514, 162], [494, 172], [476, 156], [460, 166]], '#ffffff');
  // pine forest band
  const r = rng(2024);
  for (let i = 0; i < 16; i++) {
    pine(c, 14 + i * 36 + r() * 10, 252, 44 + r() * 30, '#2f5d50', '#3c7462');
  }
  // snow ground + platform
  c.fillStyle = '#f4f8fc';
  c.fillRect(0, 248, PANEL_W, 172);
  c.fillStyle = '#c9d6e4';
  c.fillRect(0, 330, PANEL_W, 90);
  c.strokeStyle = 'rgba(90,110,140,0.35)';
  c.lineWidth = 2;
  for (let x = 0; x <= PANEL_W; x += 70) line(c, x, 330, x - 14, 420, 'rgba(90,110,140,0.35)', 2);
  line(c, 0, 374, PANEL_W, 374, 'rgba(90,110,140,0.35)', 2);
  c.fillStyle = '#e8b45a';
  c.fillRect(0, 336, PANEL_W, 6);
  // rails in front of the platform edge
  c.fillStyle = '#8fa3b8';
  c.fillRect(0, 316, PANEL_W, 5);
  c.fillStyle = '#5a4a3a';
  for (let x = 8; x < PANEL_W; x += 34) c.fillRect(x, 308, 18, 7);

  // the train (diff: one window lit, chimney smoke)
  rr(c, 96, 196, 300, 96, 14);
  c.fillStyle = '#2e6b7a';
  c.fill();
  c.fillStyle = '#24555f';
  c.fillRect(96, 262, 300, 30);
  rr(c, 88, 182, 316, 22, 10);
  c.fillStyle = '#d64550';
  c.fill();
  c.fillStyle = '#f2cc8f';
  c.fillRect(96, 252, 300, 7);
  for (let i = 0; i < 6; i++) {
    const wx = 116 + i * 46;
    rr(c, wx, 216, 34, 32, 6);
    c.fillStyle = i === 2 && v === 1 ? '#ffd98a' : '#cfe6f2';
    c.fill();
    c.strokeStyle = '#1d3f47'; c.lineWidth = 3; c.stroke();
    if (i % 2 === 0) circ(c, wx + 17, 238, 7, 'rgba(70,90,110,0.55)');
  }
  rr(c, 368, 210, 22, 82, 5);
  c.fillStyle = '#24555f';
  c.fill();
  circ(c, 384, 254, 3.4, '#e8b45a');
  // locomotive nose + chimney
  rr(c, 396, 214, 66, 78, 12);
  c.fillStyle = '#2e6b7a';
  c.fill();
  rr(c, 404, 228, 34, 30, 6);
  c.fillStyle = '#cfe6f2';
  c.fill();
  c.strokeStyle = '#1d3f47'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#33302e';
  c.fillRect(438, 186, 18, 32);
  c.fillRect(432, 178, 30, 11);
  circ(c, 452, 268, 11, '#ffe3a1');
  circ(c, 452, 268, 17, 'rgba(255,227,161,0.35)');
  if (v === 0) {
    cloud(c, 452, 146, 0.62, 'rgba(255,255,255,0.95)');
    cloud(c, 478, 118, 0.8, 'rgba(255,255,255,0.9)');
    cloud(c, 512, 88, 1.0, 'rgba(255,255,255,0.85)');
  } else {
    cloud(c, 452, 146, 0.62, 'rgba(255,255,255,0.95)');
  }
  for (const wx of [140, 210, 300, 366, 428]) {
    circ(c, wx, 300, 17, '#33302e');
    circ(c, wx, 300, 8, '#8fa3b8');
  }
  text(c, 'NORTHLIGHT', 246, 206, 15, '#f2cc8f');

  // station sign + clock (diff: clock time)
  c.fillStyle = '#4a3a2c';
  c.fillRect(38, 128, 9, 210);
  c.fillRect(150, 128, 9, 210);
  rr(c, 22, 96, 154, 40, 7);
  c.fillStyle = '#24555f';
  c.fill();
  c.strokeStyle = '#f2cc8f'; c.lineWidth = 3; c.stroke();
  text(c, 'PINEHOLLOW', 99, 117, 19, '#f7ecd2');
  circ(c, 99, 176, 30, '#4a3a2c');
  circ(c, 99, 176, 25, '#f7ecd2');
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    circ(c, 99 + Math.sin(a) * 20, 176 - Math.cos(a) * 20, i % 3 === 0 ? 2.6 : 1.5, '#5a3d24');
  }
  const hA = v === 0 ? (7 / 12) * Math.PI * 2 : (7.5 / 12) * Math.PI * 2;
  const mA = v === 0 ? 0 : Math.PI;
  line(c, 99, 176, 99 + Math.sin(hA) * 14, 176 - Math.cos(hA) * 14, '#33241a', 4);
  line(c, 99, 176, 99 + Math.sin(mA) * 20, 176 - Math.cos(mA) * 20, '#33241a', 3);
  circ(c, 99, 176, 3.6, '#b07a3f');

  // decorated pine (diff: star on top / ornament)
  pine(c, 516, 398, 168, '#2f5d50', '#3c7462');
  const r4 = rng(8);
  const ornCols = ['#d64550', '#e8b45a', '#4d96c9', '#e87ea1'];
  for (let i = 0; i < 14; i++) {
    const t = r4();
    const y = 398 - 20 - t * 128;
    const spread = (1 - t) * 34;
    circ(c, 516 + (r4() - 0.5) * 2 * spread, y, 5, ornCols[i % 4]);
  }
  if (v === 0) star(c, 516, 222, 15, '#ffd94d');
  else circ(c, 516, 222, 8, '#d64550');
  // snowman (diff: scarf colour)
  circ(c, 66, 386, 30, '#ffffff');
  circ(c, 66, 344, 21, '#ffffff');
  circ(c, 66, 314, 15, '#ffffff');
  c.strokeStyle = 'rgba(140,170,200,0.6)';
  c.lineWidth = 2;
  c.beginPath(); c.arc(66, 386, 30, 0, Math.PI * 2); c.stroke();
  circ(c, 60, 311, 2.6, '#33302e');
  circ(c, 72, 311, 2.6, '#33302e');
  poly(c, [[66, 316], [88, 320], [66, 322]], '#f29c38');
  circ(c, 66, 342, 3, '#33302e');
  circ(c, 66, 356, 3, '#33302e');
  const scarf = v === 0 ? '#d64550' : '#2e7d6b';
  rr(c, 48, 326, 36, 11, 5);
  c.fillStyle = scarf;
  c.fill();
  rr(c, 72, 334, 12, 30, 4);
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.5)';
  c.fillRect(72, 356, 12, 4);
  line(c, 48, 348, 20, 330, '#6b4a2a', 4);
  line(c, 84, 348, 110, 334, '#6b4a2a', 4);
  // top hat
  c.fillStyle = '#33302e';
  c.fillRect(50, 300, 32, 6);
  c.fillRect(56, 276, 20, 26);
  c.fillStyle = '#d64550';
  c.fillRect(56, 294, 20, 6);
  // suitcases (diff: stripe on the big case)
  rr(c, 150, 356, 76, 52, 8);
  c.fillStyle = '#9a5a3a';
  c.fill();
  if (v === 0) { c.fillStyle = '#f2cc8f'; c.fillRect(182, 356, 12, 52); }
  c.strokeStyle = '#6e3f26'; c.lineWidth = 3;
  rr(c, 150, 356, 76, 52, 8); c.stroke();
  c.beginPath(); c.arc(188, 356, 16, Math.PI, 0); c.stroke();
  rr(c, 232, 374, 58, 36, 7);
  c.fillStyle = '#3d6e9b';
  c.fill();
  c.strokeStyle = '#2a4d6e';
  rr(c, 232, 374, 58, 36, 7); c.stroke();
  star(c, 261, 392, 9, '#f2cc8f');
  // lamp (diff: lit or not)
  lampPost(c, 330, 404, 104, v === 0);
  // bench with a robin (diff: robin present)
  c.fillStyle = '#6b4a2a';
  c.fillRect(368, 366, 96, 9);
  c.fillRect(368, 340, 96, 8);
  c.fillRect(376, 375, 9, 28);
  c.fillRect(447, 375, 9, 28);
  c.fillRect(376, 348, 8, 20);
  c.fillRect(448, 348, 8, 20);
  if (v === 0) {
    ell(c, 416, 328, 15, 12, '#8a6a4a', -0.2);
    circ(c, 429, 319, 9, '#9a7a54');
    ell(c, 424, 326, 8, 9, '#d64550', -0.2);
    poly(c, [[437, 318], [447, 321], [437, 324]], '#f2a65a');
    circ(c, 431, 317, 2.2, '#20301f');
    poly(c, [[402, 332], [386, 340], [404, 340]], '#6e543a');
  }
  // falling snow
  const r5 = rng(314);
  for (let i = 0; i < 70; i++) circ(c, r5() * PANEL_W, r5() * 330, 1.6 + r5() * 2.2, 'rgba(255,255,255,0.9)');
}

export const SCENES = [
  {
    id: 'workshop', name: "The Clockmaker's Workshop", draw: drawWorkshop,
    blurb: 'Eight things changed while the kettle boiled.',
    diffs: [
      { x: 66, y: 70, r: 30, label: 'the bright star by the moon' },
      { x: 242, y: 96, r: 44, label: 'the gear on the poster' },
      { x: 392, y: 104, r: 62, label: 'the time on the great clock' },
      { x: 521, y: 100, r: 34, label: 'the middle jar on the shelf' },
      { x: 404, y: 280, r: 30, label: 'the colour of the mug' },
      { x: 424, y: 222, r: 40, label: 'the desk-lamp shade' },
      { x: 83, y: 216, r: 28, label: 'a bloom on the bench plant' },
      { x: 472, y: 340, r: 42, label: "the cat's eyes" },
    ],
  },
  {
    id: 'market', name: 'The Night Market', draw: drawMarket,
    blurb: 'Lanterns, fruit and one very sleepy cat.',
    diffs: [
      { x: 408, y: 96, r: 34, label: 'a dark bulb on the string lights' },
      { x: 142, y: 196, r: 52, label: 'the fruit-stall awning' },
      { x: 102, y: 238, r: 34, label: 'the sign over the fruit' },
      { x: 49, y: 232, r: 34, label: 'the left lantern' },
      { x: 400, y: 280, r: 38, label: 'the stripe on the blue vase' },
      { x: 348, y: 262, r: 36, label: 'the top folded cloth' },
      { x: 280, y: 202, r: 30, label: 'a missing bunting flag' },
      { x: 296, y: 244, r: 40, label: 'a missing balloon' },
    ],
  },
  {
    id: 'cove', name: 'Lighthouse Cove', draw: drawCove,
    blurb: 'Dusk over the water; the keeper is busy.',
    diffs: [
      { x: 196, y: 128, r: 30, label: 'a gull over the headland' },
      { x: 470, y: 210, r: 52, label: "the lighthouse stripes" },
      { x: 320, y: 104, r: 62, label: 'the lighthouse beam' },
      { x: 400, y: 320, r: 28, label: "the cottage window light" },
      { x: 434, y: 247, r: 28, label: 'the cottage flag' },
      { x: 222, y: 306, r: 34, label: 'the emblem on the sail' },
      { x: 326, y: 376, r: 34, label: 'the buoy' },
      { x: 82, y: 398, r: 30, label: 'the starfish on the rocks' },
    ],
  },
  {
    id: 'glasshouse', name: 'The Botanical Glasshouse', draw: drawGlasshouse,
    blurb: 'Everything grows here, including the differences.',
    diffs: [
      { x: 58, y: 196, r: 48, label: 'a monstera leaf' },
      { x: 280, y: 60, r: 32, label: 'a bloom in the hanging planter' },
      { x: 280, y: 212, r: 32, label: "the fountain's top droplet" },
      { x: 80, y: 372, r: 52, label: 'the tulips in the left bed' },
      { x: 210, y: 362, r: 44, label: 'the watering can' },
      { x: 365, y: 348, r: 32, label: 'the book on the bench' },
      { x: 168, y: 196, r: 40, label: "the butterfly's wings" },
      { x: 496, y: 224, r: 42, label: 'the ferns sign arrow' },
    ],
  },
  {
    id: 'station', name: 'Pinehollow Station', draw: drawStation,
    blurb: 'The Northlight is nearly ready to leave.',
    diffs: [
      { x: 214, y: 232, r: 34, label: 'a lit carriage window' },
      { x: 494, y: 104, r: 56, label: 'the chimney smoke' },
      { x: 99, y: 176, r: 40, label: 'the station clock' },
      { x: 516, y: 222, r: 34, label: 'the top of the pine tree' },
      { x: 66, y: 340, r: 42, label: "the snowman's scarf" },
      { x: 188, y: 382, r: 44, label: 'the stripe on the big suitcase' },
      { x: 330, y: 292, r: 44, label: 'the platform lamp' },
      { x: 416, y: 326, r: 36, label: 'the robin on the bench' },
    ],
  },
];
