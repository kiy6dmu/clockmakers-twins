// Drawing helpers shared by every scene: shapes, seeded scatter, and small
// reusable props (lamps, books, flowers, cats, gulls) drawn with plain canvas
// paths so both panels render identically except where a difference says so.

export function rng(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.roundRect(x, y, w, h, r);
}

export function circ(c, x, y, r, fill) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath();
  c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function poly(c, pts, fill) {
  c.beginPath();
  c.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i < pts.length; i++) c.lineTo(pts[i][0], pts[i][1]);
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
}

export function line(c, x1, y1, x2, y2, stroke, w = 2) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.lineTo(x2, y2);
  c.strokeStyle = stroke;
  c.lineWidth = w;
  c.lineCap = 'round';
  c.stroke();
}

export function grad(c, x, y, w, h, stops) {
  const g = c.createLinearGradient(x, y, x, y + h);
  for (const [at, col] of stops) g.addColorStop(at, col);
  c.fillStyle = g;
  c.fillRect(x, y, w, h);
}

export function star(c, x, y, r, fill, rot = -Math.PI / 2) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 === 0 ? r : r * 0.45;
    const a = rot + (i * Math.PI) / 5;
    const px = x + Math.cos(a) * rad;
    const py = y + Math.sin(a) * rad;
    if (i === 0) c.moveTo(px, py); else c.lineTo(px, py);
  }
  c.closePath();
  c.fillStyle = fill;
  c.fill();
}

export function sparkle(c, x, y, r, fill) {
  poly(c, [[x, y - r], [x + r * 0.22, y - r * 0.22], [x + r, y], [x + r * 0.22, y + r * 0.22],
    [x, y + r], [x - r * 0.22, y + r * 0.22], [x - r, y], [x - r * 0.22, y - r * 0.22]], fill);
}

export function flower(c, x, y, r, petal, centre = '#ffd94d') {
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    ell(c, x + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75, r * 0.62, r * 0.4, petal, a);
  }
  circ(c, x, y, r * 0.42, centre);
}

export function leaf(c, x, y, len, ang, fill) {
  c.save();
  c.translate(x, y);
  c.rotate(ang);
  c.beginPath();
  c.moveTo(0, 0);
  c.quadraticCurveTo(len * 0.5, -len * 0.32, len, 0);
  c.quadraticCurveTo(len * 0.5, len * 0.32, 0, 0);
  c.fillStyle = fill;
  c.fill();
  line(c, 2, 0, len - 3, 0, 'rgba(0,0,0,0.18)', 1.4);
  c.restore();
}

export function cloud(c, x, y, s, fill) {
  ell(c, x, y, 34 * s, 15 * s, fill);
  ell(c, x - 24 * s, y + 5 * s, 24 * s, 11 * s, fill);
  ell(c, x + 26 * s, y + 5 * s, 26 * s, 12 * s, fill);
  ell(c, x + 2 * s, y - 10 * s, 22 * s, 14 * s, fill);
}

export function pine(c, x, y, h, dark, light) {
  c.fillStyle = '#5a3d24';
  c.fillRect(x - 4, y - h * 0.14, 8, h * 0.14);
  for (let i = 0; i < 4; i++) {
    const w = h * (0.42 - i * 0.075);
    const top = y - h + i * h * 0.2;
    poly(c, [[x - w / 2, top + h * 0.34], [x + w / 2, top + h * 0.34], [x, top]], i % 2 ? light : dark);
  }
}

export function lampPost(c, x, y, h, glow) {
  line(c, x, y, x, y - h, '#2c3242', 5);
  line(c, x - 14, y, x + 14, y, '#2c3242', 5);
  if (glow) {
    const g = c.createRadialGradient(x, y - h - 8, 2, x, y - h - 8, 52);
    g.addColorStop(0, 'rgba(255,214,120,0.55)');
    g.addColorStop(1, 'rgba(255,214,120,0)');
    c.fillStyle = g;
    circ(c, x, y - h - 8, 52, g);
  }
  poly(c, [[x - 13, y - h + 8], [x + 13, y - h + 8], [x + 8, y - h - 18], [x - 8, y - h - 18]], glow ? '#ffe3a1' : '#9aa7ba');
  poly(c, [[x - 16, y - h - 18], [x + 16, y - h - 18], [x, y - h - 30]], '#2c3242');
  circ(c, x, y - h - 33, 3.5, '#2c3242');
}

export function bookRow(c, x, y, n, seed, palette) {
  const r = rng(seed);
  let bx = x;
  for (let i = 0; i < n; i++) {
    const w = 13 + r() * 9;
    const h = 40 + r() * 16;
    const col = palette[Math.floor(r() * palette.length)];
    rr(c, bx, y - h, w, h, 2);
    c.fillStyle = col;
    c.fill();
    c.fillStyle = 'rgba(255,255,255,0.35)';
    c.fillRect(bx + 2, y - h + 6, w - 4, 3);
    c.fillRect(bx + 2, y - 10, w - 4, 3);
    bx += w + 3;
  }
  return bx;
}

export function jar(c, x, y, w, h, fill, lid = '#8a5a33') {
  rr(c, x, y - h, w, h, 6);
  c.fillStyle = fill;
  c.fill();
  c.fillStyle = 'rgba(255,255,255,0.4)';
  c.fillRect(x + 4, y - h + 6, 5, h - 14);
  rr(c, x - 2, y - h - 9, w + 4, 10, 3);
  c.fillStyle = lid;
  c.fill();
}

export function gear(c, x, y, r, teeth, fill, hole = '#f4e7cf') {
  c.save();
  c.translate(x, y);
  c.fillStyle = fill;
  for (let i = 0; i < teeth; i++) {
    c.save();
    c.rotate((i * Math.PI * 2) / teeth);
    c.fillRect(-r * 0.16, -r * 1.18, r * 0.32, r * 0.42);
    c.restore();
  }
  circ(c, 0, 0, r, fill);
  circ(c, 0, 0, r * 0.38, hole);
  c.restore();
}

export function cat(c, x, y, s, fur, eyesOpen = true, tailUp = true) {
  // Sitting cat, side-ish view. y is the floor line.
  c.strokeStyle = fur;
  c.lineWidth = 9 * s;
  c.lineCap = 'round';
  c.beginPath();
  if (tailUp) {
    c.moveTo(x + 26 * s, y - 8 * s);
    c.quadraticCurveTo(x + 52 * s, y - 26 * s, x + 44 * s, y - 62 * s);
  } else {
    c.moveTo(x + 26 * s, y - 8 * s);
    c.quadraticCurveTo(x + 58 * s, y - 4 * s, x + 66 * s, y - 16 * s);
  }
  c.stroke();
  ell(c, x, y - 26 * s, 30 * s, 27 * s, fur);
  ell(c, x - 4 * s, y - 18 * s, 20 * s, 17 * s, 'rgba(255,255,255,0.25)');
  circ(c, x - 14 * s, y - 62 * s, 21 * s, fur);
  poly(c, [[x - 32 * s, y - 74 * s], [x - 28 * s, y - 94 * s], [x - 14 * s, y - 80 * s]], fur);
  poly(c, [[x - 8 * s, y - 82 * s], [x + 2 * s, y - 96 * s], [x + 6 * s, y - 76 * s]], fur);
  poly(c, [[x - 29 * s, y - 78 * s], [x - 27 * s, y - 89 * s], [x - 18 * s, y - 80 * s]], '#f2a7b8');
  if (eyesOpen) {
    circ(c, x - 22 * s, y - 64 * s, 3.2 * s, '#20301f');
    circ(c, x - 7 * s, y - 64 * s, 3.2 * s, '#20301f');
    circ(c, x - 21 * s, y - 65 * s, 1.1 * s, '#fff');
    circ(c, x - 6 * s, y - 65 * s, 1.1 * s, '#fff');
  } else {
    line(c, x - 26 * s, y - 64 * s, x - 18 * s, y - 64 * s, '#20301f', 2.2 * s);
    line(c, x - 11 * s, y - 64 * s, x - 3 * s, y - 64 * s, '#20301f', 2.2 * s);
  }
  poly(c, [[x - 17 * s, y - 56 * s], [x - 12 * s, y - 56 * s], [x - 14.5 * s, y - 52 * s]], '#d96a7e');
  line(c, x - 34 * s, y - 54 * s, x - 46 * s, y - 56 * s, 'rgba(40,40,40,0.5)', 1.4 * s);
  line(c, x - 34 * s, y - 50 * s, x - 45 * s, y - 47 * s, 'rgba(40,40,40,0.5)', 1.4 * s);
  ell(c, x - 22 * s, y - 4 * s, 13 * s, 6 * s, fur);
  ell(c, x + 8 * s, y - 4 * s, 13 * s, 6 * s, fur);
}

export function gull(c, x, y, s, stroke = '#ffffff') {
  c.beginPath();
  c.moveTo(x - 18 * s, y);
  c.quadraticCurveTo(x - 8 * s, y - 10 * s, x, y - 2 * s);
  c.quadraticCurveTo(x + 8 * s, y - 10 * s, x + 18 * s, y);
  c.strokeStyle = stroke;
  c.lineWidth = 3 * s;
  c.lineCap = 'round';
  c.stroke();
}

export function butterfly(c, x, y, s, wing, spot = '#ffffff') {
  ell(c, x - 13 * s, y - 8 * s, 14 * s, 9 * s, wing, -0.6);
  ell(c, x + 13 * s, y - 8 * s, 14 * s, 9 * s, wing, 0.6);
  ell(c, x - 11 * s, y + 8 * s, 11 * s, 7 * s, wing, 0.5);
  ell(c, x + 11 * s, y + 8 * s, 11 * s, 7 * s, wing, -0.5);
  circ(c, x - 14 * s, y - 9 * s, 3.4 * s, spot);
  circ(c, x + 14 * s, y - 9 * s, 3.4 * s, spot);
  ell(c, x, y, 3.6 * s, 13 * s, '#33302e');
  circ(c, x, y - 14 * s, 4.4 * s, '#33302e');
  line(c, x - 2 * s, y - 17 * s, x - 10 * s, y - 26 * s, '#33302e', 1.6 * s);
  line(c, x + 2 * s, y - 17 * s, x + 10 * s, y - 26 * s, '#33302e', 1.6 * s);
  circ(c, x - 10 * s, y - 26 * s, 2.2 * s, '#33302e');
  circ(c, x + 10 * s, y - 26 * s, 2.2 * s, '#33302e');
}

export function stringLights(c, x1, y1, x2, y2, sag, n, palette, skip = -1) {
  c.beginPath();
  c.moveTo(x1, y1);
  c.quadraticCurveTo((x1 + x2) / 2, Math.max(y1, y2) + sag, x2, y2);
  c.strokeStyle = 'rgba(20,16,30,0.75)';
  c.lineWidth = 2;
  c.stroke();
  for (let i = 0; i < n; i++) {
    const t = (i + 0.5) / n;
    const x = (1 - t) * (1 - t) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + t * t * x2;
    const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (Math.max(y1, y2) + sag) + t * t * y2;
    if (i === skip) continue;
    const col = palette[i % palette.length];
    const g = c.createRadialGradient(x, y + 9, 1, x, y + 9, 17);
    g.addColorStop(0, 'rgba(255,230,160,0.5)');
    g.addColorStop(1, 'rgba(255,230,160,0)');
    circ(c, x, y + 9, 17, g);
    line(c, x, y, x, y + 4, 'rgba(20,16,30,0.8)', 2);
    ell(c, x, y + 10, 5.5, 7, col);
    circ(c, x - 2, y + 7, 1.8, 'rgba(255,255,255,0.8)');
  }
}

export function awning(c, x, y, w, h, cols, stripes = 7) {
  for (let i = 0; i < stripes; i++) {
    const sx = x + (w * i) / stripes;
    const sw = w / stripes;
    c.fillStyle = cols[i % cols.length];
    c.beginPath();
    c.moveTo(sx, y);
    c.lineTo(sx + sw, y);
    c.lineTo(sx + sw - 7, y + h);
    c.lineTo(sx - 7, y + h);
    c.closePath();
    c.fill();
    circ(c, sx + sw / 2 - 7, y + h, sw / 2 - 1, cols[i % cols.length]);
  }
}

export function crate(c, x, y, w, h, fruit, seed) {
  const r = rng(seed);
  for (let i = 0; i < 9; i++) {
    circ(c, x + 12 + (i % 5) * ((w - 24) / 4) + (r() - 0.5) * 5, y - 8 - Math.floor(i / 5) * 13, 10, fruit);
    circ(c, x + 9 + (i % 5) * ((w - 24) / 4), y - 12 - Math.floor(i / 5) * 13, 3, 'rgba(255,255,255,0.45)');
  }
  c.fillStyle = '#9a6a3d';
  c.fillRect(x, y, w, h);
  c.fillStyle = '#7d5430';
  c.fillRect(x, y + h * 0.38, w, 5);
  c.fillRect(x, y + h * 0.72, w, 5);
  c.strokeStyle = '#66431f';
  c.lineWidth = 2.5;
  c.strokeRect(x + 1, y + 1, w - 2, h - 2);
}

export function text(c, str, x, y, size, fill, align = 'center', font = 'Georgia, serif', weight = 'bold') {
  c.font = `${weight} ${size}px ${font}`;
  c.textAlign = align;
  c.textBaseline = 'middle';
  c.fillStyle = fill;
  c.fillText(str, x, y);
}
