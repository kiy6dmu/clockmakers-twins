// Boot, input and the frame loop. Mouse: point to zoom with the lens, click
// either picture to circle a difference. Keyboard: arrows move a crosshair,
// Tab swaps pictures, Enter marks, H hints, P pauses, R restarts, M mutes.

import { Game, SCREEN_MENU, SCREEN_PLAY, SCREEN_PAUSED } from './state.js';
import { render, getButtons, panelAt, VIEW_W, VIEW_H } from './render.js';
import { PANEL_W, PANEL_H } from './scenes.js';
import { stageShot } from './shots.js';
import {
  setMuted, playFind, playMistake, playHint, playClick, playFanfare, playTimeUp,
} from './audio.js';

const canvas = document.getElementById('game');
const status = document.getElementById('status');
const ctx = canvas.getContext('2d');
const game = new Game();
const view = {
  pointer: null,
  hoverId: null,
  kb: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2 },
  kbActive: false,
};

const params = new URLSearchParams(location.search);
const shot = params.get('shot');
if (shot) {
  const staged = stageShot(shot, game);
  view.pointer = staged.pointer;
  game.elapsed += 0.2; // let the find markers settle at full size
}

function resize() {
  const scale = Math.min(window.innerWidth / VIEW_W, window.innerHeight / VIEW_H);
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = Math.round(VIEW_W * scale * dpr);
  canvas.height = Math.round(VIEW_H * scale * dpr);
  canvas.style.width = `${Math.round(VIEW_W * scale)}px`;
  canvas.style.height = `${Math.round(VIEW_H * scale)}px`;
}
window.addEventListener('resize', resize);
resize();

function toLogical(event) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * VIEW_W,
    y: ((event.clientY - rect.top) / rect.height) * VIEW_H,
  };
}

function announce() {
  status.textContent = `${game.scene.name}: ${game.foundCount} of ${game.diffs.length} differences found, ${game.remaining} remain. ${game.message}`;
}

function afterMark(result) {
  if (result.kind === 'found') {
    playFind(game.streak);
    if (game.screen !== SCREEN_PLAY) playFanfare();
  } else if (result.kind === 'mistake') playMistake();
  announce();
}

function activate(id) {
  if (!id) return;
  playClick();
  if (id === 'play' || id === 'again') game.startCampaign();
  else if (id.startsWith('level:')) {
    const i = Number(id.split(':')[1]);
    if (i < game.unlocked) {
      if (i === 0) game.totalScore = 0;
      game.startLevel(i);
    }
  } else if (id === 'next') game.startLevel(game.levelIndex + 1);
  else if (id === 'restart') game.startLevel(game.levelIndex);
  else if (id === 'menu') game.screen = SCREEN_MENU;
  else if (id === 'pause') {
    game.screen = game.screen === SCREEN_PAUSED ? SCREEN_PLAY : SCREEN_PAUSED;
  } else if (id === 'hint') {
    if (game.useHint() >= 0) playHint();
  } else if (id === 'mute') {
    game.muted = !game.muted;
    setMuted(game.muted);
  }
  announce();
}

canvas.addEventListener('pointermove', (event) => {
  const p = toLogical(event);
  view.pointer = panelAt(p.x, p.y);
  view.kbActive = false;
  const hit = getButtons(game).find((b) => p.x >= b.x && p.x < b.x + b.w && p.y >= b.y && p.y < b.y + b.h);
  view.hoverId = hit ? hit.id : null;
  canvas.style.cursor = hit && !hit.locked ? 'pointer' : view.pointer ? 'none' : 'default';
});

canvas.addEventListener('pointerdown', (event) => {
  const p = toLogical(event);
  const hit = getButtons(game).find((b) => p.x >= b.x && p.x < b.x + b.w && p.y >= b.y && p.y < b.y + b.h);
  if (hit && !hit.locked) { activate(hit.id); return; }
  const spot = panelAt(p.x, p.y);
  if (spot && game.screen === SCREEN_PLAY) afterMark(game.mark(spot.x, spot.y));
});

canvas.addEventListener('pointerleave', () => {
  view.pointer = null;
  view.hoverId = null;
});

window.addEventListener('keydown', (event) => {
  const key = event.key.toLowerCase();
  const step = event.shiftKey ? 42 : 16;
  if (key.startsWith('arrow')) {
    event.preventDefault();
    view.kbActive = true;
    view.pointer = null;
    if (key === 'arrowleft') view.kb.x = Math.max(8, view.kb.x - step);
    if (key === 'arrowright') view.kb.x = Math.min(PANEL_W - 8, view.kb.x + step);
    if (key === 'arrowup') view.kb.y = Math.max(8, view.kb.y - step);
    if (key === 'arrowdown') view.kb.y = Math.min(PANEL_H - 8, view.kb.y + step);
  } else if (key === 'tab') {
    event.preventDefault();
    view.kbActive = true;
    view.kb.panel = 1 - view.kb.panel;
  } else if (key === 'enter' || key === ' ') {
    event.preventDefault();
    if (game.screen === SCREEN_PLAY) afterMark(game.mark(view.kb.x, view.kb.y));
    else if (game.screen === SCREEN_MENU) activate('play');
  } else if (key === 'h') activate('hint');
  else if (key === 'p' || key === 'escape') activate('pause');
  else if (key === 'r') activate('restart');
  else if (key === 'm') activate('mute');
  else if (/^[1-5]$/.test(key) && game.screen === SCREEN_MENU) activate(`level:${Number(key) - 1}`);
});

let last = performance.now();
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000);
  last = now;
  if (!shot) {
    if (game.tick(dt) === 'time-up') {
      playTimeUp();
      announce();
    }
  }
  const scale = canvas.width / VIEW_W;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  render(ctx, game, view);
  requestAnimationFrame(frame);
}
announce();
requestAnimationFrame(frame);
