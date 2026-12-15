// All drawing: the twin panels, HUD counter and timer, found markers, the
// magnifying lens, menus and end-of-level cards. Logical size is 1280x720;
// main.js scales the canvas to the window.

import { PANEL_W, PANEL_H, SCENES } from './scenes.js';
import {
  SCREEN_MENU, SCREEN_PLAY, SCREEN_PAUSED, SCREEN_LEVEL_DONE,
  SCREEN_CAMPAIGN_DONE, SCREEN_TIME_UP, formatTime,
} from './state.js';
import { rr, circ, ell, poly, line, grad, star, sparkle, text } from './art.js';

export const VIEW_W = 1280;
export const VIEW_H = 720;
export const PANEL_X = [36, 684];
export const PANEL_Y = 118;

const INK = '#f7ecd2';
const GOLD = '#e8b45a';
const PAPER = '#2a2138';

export function panelAt(x, y) {
  for (let i = 0; i < 2; i++) {
    if (x >= PANEL_X[i] && x < PANEL_X[i] + PANEL_W && y >= PANEL_Y && y < PANEL_Y + PANEL_H) {
      return { panel: i, x: x - PANEL_X[i], y: y - PANEL_Y };
    }
  }
  return null;
}

export function getButtons(game) {
  const buttons = [];
  if (game.screen === SCREEN_MENU) {
    buttons.push({ id: 'play', x: 490, y: 560, w: 300, h: 58, label: '▶  Start hunting' });
    SCENES.forEach((scene, i) => {
      buttons.push({
        id: `level:${i}`, x: 140 + i * 208, y: 428, w: 192, h: 104,
        label: scene.name, locked: i >= game.unlocked,
      });
    });
  } else if (game.screen === SCREEN_PLAY || game.screen === SCREEN_PAUSED) {
    buttons.push({ id: 'hint', x: 36, y: 636, w: 190, h: 48, label: `💡 Hint (${game.hintsLeft})  H` });
    buttons.push({ id: 'pause', x: 242, y: 636, w: 150, h: 48, label: game.screen === SCREEN_PAUSED ? '▶ Resume' : '⏸ Pause  P' });
    buttons.push({ id: 'restart', x: 408, y: 636, w: 170, h: 48, label: '↻ Restart  R' });
    buttons.push({ id: 'menu', x: 594, y: 636, w: 150, h: 48, label: '☰ Scenes' });
    buttons.push({ id: 'mute', x: 1094, y: 636, w: 150, h: 48, label: game.muted ? '🔇 Muted  M' : '🔊 Sound  M' });
  }
  if (game.screen === SCREEN_LEVEL_DONE) {
    buttons.push({ id: 'next', x: 490, y: 512, w: 300, h: 56, label: 'Next scene  →' });
    buttons.push({ id: 'menu', x: 490, y: 582, w: 300, h: 48, label: '☰ All scenes' });
  }
  if (game.screen === SCREEN_CAMPAIGN_DONE) {
    buttons.push({ id: 'again', x: 490, y: 512, w: 300, h: 56, label: '↻ Play the set again' });
    buttons.push({ id: 'menu', x: 490, y: 582, w: 300, h: 48, label: '☰ All scenes' });
  }
  if (game.screen === SCREEN_TIME_UP) {
    buttons.push({ id: 'restart', x: 490, y: 512, w: 300, h: 56, label: '↻ Try this scene again' });
    buttons.push({ id: 'menu', x: 490, y: 582, w: 300, h: 48, label: '☰ All scenes' });
  }
  return buttons;
}

function drawButton(c, b, hover) {
  rr(c, b.x, b.y, b.w, b.h, 12);
  c.fillStyle = b.locked ? 'rgba(90,80,110,0.55)' : hover ? '#8e3049' : '#5b3d5e';
  c.fill();
  c.strokeStyle = hover && !b.locked ? GOLD : 'rgba(232,180,90,0.65)';
  c.lineWidth = 2.4;
  c.stroke();
  text(c, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, b.h > 70 ? 17 : 19,
    b.locked ? 'rgba(247,236,210,0.45)' : INK, 'center', 'Georgia, serif');
}

function drawPanel(c, game, variant, view) {
  const px = PANEL_X[variant];
  // frame + drop shadow
  rr(c, px - 7, PANEL_Y - 7, PANEL_W + 14, PANEL_H + 14, 14);
  c.fillStyle = 'rgba(0,0,0,0.45)';
  c.fill();
  rr(c, px - 5, PANEL_Y - 5, PANEL_W + 10, PANEL_H + 10, 12);
  c.fillStyle = '#c9974f';
  c.fill();
  c.save();
  rr(c, px, PANEL_Y, PANEL_W, PANEL_H, 7);
  c.clip();
  c.translate(px, PANEL_Y);
  game.scene.draw(c, variant);
  c.restore();

  c.save();
  rr(c, px, PANEL_Y, PANEL_W, PANEL_H, 7);
  c.clip();
  c.translate(px, PANEL_Y);
  // found markers on both pictures
  game.diffs.forEach((d, i) => {
    if (!game.found[i]) return;
    const age = game.elapsed - game.foundAt[i];
    const pop = age < 0.45 ? 1 + Math.sin((age / 0.45) * Math.PI) * 0.35 : 1;
    const r = Math.max(24, d.r * 0.72) * pop;
    c.beginPath();
    c.arc(d.x, d.y, r, 0, Math.PI * 2);
    c.strokeStyle = '#37d67a';
    c.lineWidth = 5;
    c.stroke();
    c.beginPath();
    c.arc(d.x, d.y, r + 4, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.85)';
    c.lineWidth = 2;
    c.stroke();
    circ(c, d.x + r * 0.72, d.y - r * 0.72, 13, '#37d67a');
    line(c, d.x + r * 0.72 - 6, d.y - r * 0.72, d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 5, '#fff', 3.4);
    line(c, d.x + r * 0.72 - 1.5, d.y - r * 0.72 + 5, d.x + r * 0.72 + 7, d.y - r * 0.72 - 6, '#fff', 3.4);
    if (age < 0.9) {
      for (let s = 0; s < 8; s++) {
        const a = (s * Math.PI) / 4 + age * 2.2;
        const dist = r + 8 + age * 42;
        sparkle(c, d.x + Math.cos(a) * dist, d.y + Math.sin(a) * dist,
          8 * (1 - age / 0.9) + 2, '#ffe9a8');
      }
    }
  });
  // hint pulse
  if (game.hintIndex >= 0 && game.elapsed < game.hintUntil && !game.found[game.hintIndex]) {
    const d = game.diffs[game.hintIndex];
    const phase = (game.elapsed * 1.6) % 1;
    c.beginPath();
    c.arc(d.x, d.y, 30 + phase * 46, 0, Math.PI * 2);
    c.strokeStyle = `rgba(255,217,77,${0.95 - phase * 0.8})`;
    c.lineWidth = 5;
    c.stroke();
    sparkle(c, d.x, d.y - 52 - Math.sin(game.elapsed * 6) * 5, 13, '#ffd94d');
  }
  // time-up reveal: dashed rings on whatever was missed
  if (game.screen === SCREEN_TIME_UP) {
    game.diffs.forEach((d, i) => {
      if (game.found[i]) return;
      c.beginPath();
      c.setLineDash([8, 7]);
      c.arc(d.x, d.y, Math.max(24, d.r * 0.72), 0, Math.PI * 2);
      c.strokeStyle = '#ffd94d';
      c.lineWidth = 4;
      c.stroke();
      c.setLineDash([]);
    });
  }
  // mistake X
  if (game.lastMistake && game.elapsed - game.lastMistake.at < 0.8) {
    const { x, y } = game.lastMistake;
    const a = 1 - (game.elapsed - game.lastMistake.at) / 0.8;
    line(c, x - 17, y - 17, x + 17, y + 17, `rgba(255,92,92,${a})`, 7);
    line(c, x + 17, y - 17, x - 17, y + 17, `rgba(255,92,92,${a})`, 7);
  }
  c.restore();

  // magnifying lens following the pointer on this panel
  if (view.pointer && view.pointer.panel === variant && game.screen === SCREEN_PLAY) {
    const { x, y } = view.pointer;
    const cx = px + x;
    const cy = PANEL_Y + y;
    const lensR = 72;
    const zoom = 1.9;
    c.save();
    c.beginPath();
    c.arc(cx, cy, lensR, 0, Math.PI * 2);
    c.clip();
    c.translate(cx, cy);
    c.scale(zoom, zoom);
    c.translate(-x, -y);
    game.scene.draw(c, variant);
    c.restore();
    c.beginPath();
    c.arc(cx, cy, lensR, 0, Math.PI * 2);
    c.strokeStyle = GOLD;
    c.lineWidth = 6;
    c.stroke();
    c.beginPath();
    c.arc(cx, cy, lensR - 5, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,0.5)';
    c.lineWidth = 2;
    c.stroke();
    line(c, cx + lensR * 0.72, cy + lensR * 0.72, cx + lensR * 1.18, cy + lensR * 1.18, '#8a5a33', 13);
    circ(c, cx, cy, 3.4, 'rgba(255,255,255,0.9)');
  }
  // keyboard crosshair
  if (view.kbActive && view.kb.panel === variant && game.screen === SCREEN_PLAY) {
    const cx = px + view.kb.x;
    const cy = PANEL_Y + view.kb.y;
    c.beginPath();
    c.arc(cx, cy, 26, 0, Math.PI * 2);
    c.strokeStyle = '#ffd94d';
    c.lineWidth = 3.6;
    c.stroke();
    line(c, cx - 36, cy, cx - 14, cy, '#ffd94d', 3.6);
    line(c, cx + 14, cy, cx + 36, cy, '#ffd94d', 3.6);
    line(c, cx, cy - 36, cx, cy - 14, '#ffd94d', 3.6);
    line(c, cx, cy + 14, cx, cy + 36, '#ffd94d', 3.6);
  }
}

function drawHeader(c, game) {
  text(c, "THE CLOCKMAKER'S TWINS", 36, 34, 25, GOLD, 'left');
  text(c, `${game.levelIndex + 1} · ${game.scene.name}`, 36, 66, 19, INK, 'left', 'Georgia, serif', 'normal');
  // the counter the whole game is about, centre stage
  rr(c, 452, 14, 376, 76, 16);
  c.fillStyle = 'rgba(20,14,32,0.72)';
  c.fill();
  c.strokeStyle = GOLD;
  c.lineWidth = 2.4;
  c.stroke();
  text(c, `${game.foundCount} found  ·  ${game.remaining} remain`, 640, 40, 30, INK);
  game.diffs.forEach((d, i) => {
    const x = 640 + (i - (game.diffs.length - 1) / 2) * 34;
    if (game.found[i]) {
      circ(c, x, 72, 10, '#37d67a');
      line(c, x - 5, 72, x - 1, 77, '#fff', 3);
      line(c, x - 1, 77, x + 6, 66, '#fff', 3);
    } else {
      c.beginPath();
      c.arc(x, 72, 10, 0, Math.PI * 2);
      c.strokeStyle = 'rgba(247,236,210,0.55)';
      c.lineWidth = 2.4;
      c.stroke();
      text(c, '?', x, 73, 15, 'rgba(247,236,210,0.7)');
    }
  });
  // timer + score, right side
  const low = game.timeLeft < 30 && game.screen === SCREEN_PLAY;
  text(c, `⏳ ${formatTime(game.timeLeft)}`, 1244, 34, 30, low ? '#ff8a8a' : INK, 'right');
  const frac = Math.max(0, game.timeLeft / 240);
  rr(c, 1004, 56, 240, 12, 6);
  c.fillStyle = 'rgba(255,255,255,0.16)';
  c.fill();
  rr(c, 1004, 56, 240 * Math.min(1, frac), 12, 6);
  c.fillStyle = low ? '#ff5c5c' : GOLD;
  c.fill();
  text(c, `Score ${game.score.toLocaleString('en-US')}`, 1244, 88, 19, INK, 'right', 'Georgia, serif', 'normal');
  if (game.streak >= 2) {
    text(c, `🔥 streak ×${game.streak}`, 1004, 88, 18, '#ffb35c', 'left', 'Georgia, serif', 'normal');
  }
}

function drawFooter(c, game, view) {
  if (game.elapsed < game.messageUntil && game.message) {
    text(c, game.message, 640, 572, 23, '#ffe9a8');
  } else {
    text(c, game.scene.blurb, 640, 572, 21, 'rgba(247,236,210,0.85)', 'center', 'Georgia, serif', 'italic');
  }
  text(c, 'Click either picture to circle a difference · move the lens to zoom · arrows + Enter work too · a wrong click costs 8 seconds',
    640, 604, 16.5, 'rgba(247,236,210,0.6)', 'center', 'Georgia, serif', 'normal');
  for (const b of getButtons(game)) {
    if (b.y >= 630) drawButton(c, b, view.hoverId === b.id);
  }
  text(c, `Mistakes ${game.mistakes}`, 880, 660, 18, 'rgba(247,236,210,0.75)', 'center', 'Georgia, serif', 'normal');
}

function card(c, x, y, w, h) {
  rr(c, x, y, w, h, 20);
  c.fillStyle = 'rgba(26,19,42,0.93)';
  c.fill();
  c.strokeStyle = GOLD;
  c.lineWidth = 3;
  c.stroke();
}

function drawMenu(c, game, view) {
  c.fillStyle = 'rgba(16,11,28,0.62)';
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  text(c, "THE CLOCKMAKER'S TWINS", 640, 92, 58, GOLD);
  text(c, 'A spot-the-difference hunt in five painted scenes', 640, 140, 25, INK, 'center', 'Georgia, serif', 'italic');
  text(c, 'Each pair of pictures hides 8 differences. Circle them on either picture before the clock runs out.',
    640, 190, 21, 'rgba(247,236,210,0.9)', 'center', 'Georgia, serif', 'normal');
  text(c, 'The lens zooms where you point. Hints cost points, wrong clicks cost 8 seconds, streaks pay extra.',
    640, 222, 21, 'rgba(247,236,210,0.9)', 'center', 'Georgia, serif', 'normal');
  text(c, 'Choose a scene', 640, 392, 24, GOLD);
  for (const b of getButtons(game)) {
    if (!b.id.startsWith('level:')) continue;
    const i = Number(b.id.split(':')[1]);
    rr(c, b.x, b.y, b.w, b.h, 14);
    c.fillStyle = b.locked ? 'rgba(60,52,84,0.8)' : view.hoverId === b.id ? '#8e3049' : 'rgba(52,38,76,0.95)';
    c.fill();
    c.strokeStyle = b.locked ? 'rgba(255,255,255,0.2)' : GOLD;
    c.lineWidth = 2.4;
    c.stroke();
    text(c, `${i + 1}`, b.x + b.w / 2, b.y + 26, 26, GOLD);
    const words = SCENES[i].name.replace(/^The /, '').split(' ');
    text(c, words.slice(0, 2).join(' '), b.x + b.w / 2, b.y + 56, 16.5,
      b.locked ? 'rgba(247,236,210,0.45)' : INK);
    if (words.length > 2) {
      text(c, words.slice(2).join(' '), b.x + b.w / 2, b.y + 76, 16.5,
        b.locked ? 'rgba(247,236,210,0.45)' : INK);
    }
    if (b.locked) text(c, '🔒', b.x + b.w / 2, b.y + 92, 17, INK);
    else {
      for (let s = 0; s < 3; s++) {
        star(c, b.x + b.w / 2 + (s - 1) * 30, b.y + 90, 10,
          s < game.stars[i] ? '#ffd94d' : 'rgba(255,255,255,0.25)');
      }
    }
  }
  for (const b of getButtons(game)) {
    if (b.id === 'play') drawButton(c, b, view.hoverId === b.id);
  }
  if (game.bestScore > 0) {
    text(c, `Best campaign score: ${game.bestScore.toLocaleString('en-US')}`, 640, 656, 19,
      'rgba(247,236,210,0.8)', 'center', 'Georgia, serif', 'normal');
  }
}

function drawEndCard(c, game, view) {
  c.fillStyle = 'rgba(16,11,28,0.55)';
  c.fillRect(0, 0, VIEW_W, VIEW_H);
  card(c, 390, 150, 500, 500);
  if (game.screen === SCREEN_TIME_UP) {
    text(c, '⏳ Time up!', 640, 216, 46, '#ff8a8a');
    text(c, `You found ${game.foundCount} of ${game.diffs.length} in`, 640, 272, 23, INK, 'center', 'Georgia, serif', 'normal');
    text(c, game.scene.name, 640, 304, 25, GOLD);
    text(c, 'The dashed rings show what was still hiding.', 640, 350, 20,
      'rgba(247,236,210,0.85)', 'center', 'Georgia, serif', 'italic');
    text(c, `Score ${game.score.toLocaleString('en-US')} · mistakes ${game.mistakes}`, 640, 408, 22, INK, 'center', 'Georgia, serif', 'normal');
  } else {
    const campaign = game.screen === SCREEN_CAMPAIGN_DONE;
    text(c, campaign ? '🏆 Every twin found!' : '✨ Scene complete!', 640, 212, 42, GOLD);
    text(c, game.scene.name, 640, 258, 24, INK, 'center', 'Georgia, serif', 'italic');
    for (let s = 0; s < 3; s++) {
      star(c, 640 + (s - 1) * 74, 322, 30,
        s < game.stars[game.levelIndex] ? '#ffd94d' : 'rgba(255,255,255,0.22)');
    }
    const bonus = game.levelBonus ?? { timeBonus: 0, flawless: 0 };
    text(c, `Time left ${formatTime(game.timeLeft)}  →  +${bonus.timeBonus.toLocaleString('en-US')} bonus`,
      640, 382, 21, INK, 'center', 'Georgia, serif', 'normal');
    if (bonus.flawless > 0) {
      text(c, `Flawless hunt  →  +${bonus.flawless} bonus`, 640, 414, 21, '#7fe8a8', 'center', 'Georgia, serif', 'normal');
    }
    text(c, `Mistakes ${game.mistakes} · best streak ×${game.bestStreak}`, 640, 446, 20,
      'rgba(247,236,210,0.85)', 'center', 'Georgia, serif', 'normal');
    text(c, campaign
      ? `Campaign score ${game.totalScore.toLocaleString('en-US')}`
      : `Scene score ${game.score.toLocaleString('en-US')} · campaign ${game.totalScore.toLocaleString('en-US')}`,
      640, 484, 23, GOLD);
  }
  for (const b of getButtons(game)) drawButton(c, b, view.hoverId === b.id);
}

export function render(c, game, view) {
  grad(c, 0, 0, VIEW_W, VIEW_H, [[0, '#241a3d'], [0.55, '#322452'], [1, '#1c142f']]);
  // faint gear pattern in the backdrop
  c.save();
  c.globalAlpha = 0.05;
  for (let i = 0; i < 7; i++) {
    circ(c, 90 + i * 190, i % 2 ? 668 : 52, 44, GOLD);
    circ(c, 90 + i * 190, i % 2 ? 668 : 52, 18, PAPER);
  }
  c.restore();

  if (game.screen !== SCREEN_MENU) drawHeader(c, game);
  drawPanel(c, game, 0, view);
  drawPanel(c, game, 1, view);
  // centre spine with a VS medallion
  line(c, 640, PANEL_Y - 4, 640, PANEL_Y + PANEL_H + 4, 'rgba(232,180,90,0.5)', 3);
  circ(c, 640, PANEL_Y + PANEL_H / 2, 27, '#8e3049');
  c.beginPath(); c.arc(640, PANEL_Y + PANEL_H / 2, 27, 0, Math.PI * 2);
  c.strokeStyle = GOLD; c.lineWidth = 3; c.stroke();
  text(c, 'vs', 640, PANEL_Y + PANEL_H / 2 + 1, 21, INK);

  if (game.screen === SCREEN_MENU) drawMenu(c, game, view);
  else if (game.screen === SCREEN_PAUSED) {
    drawFooter(c, game, view);
    c.fillStyle = 'rgba(16,11,28,0.66)';
    c.fillRect(0, 0, VIEW_W, VIEW_H);
    card(c, 440, 250, 400, 190);
    text(c, '⏸ Paused', 640, 318, 42, GOLD);
    text(c, 'The twins wait for no one — except now.', 640, 372, 20, INK, 'center', 'Georgia, serif', 'italic');
    text(c, 'Press P or Resume to keep hunting.', 640, 406, 18, 'rgba(247,236,210,0.8)', 'center', 'Georgia, serif', 'normal');
  } else if (game.screen === SCREEN_PLAY) drawFooter(c, game, view);
  else drawEndCard(c, game, view);
}
