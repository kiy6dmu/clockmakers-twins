// Game rules and state: levels, the countdown, scoring, hints and mistakes.
// Pure logic with no canvas access, so the screenshot staging can drive the
// exact same rules a player uses.

import { SCENES } from './scenes.js';

export const SCREEN_MENU = 'menu';
export const SCREEN_PLAY = 'play';
export const SCREEN_PAUSED = 'paused';
export const SCREEN_LEVEL_DONE = 'level-done';
export const SCREEN_CAMPAIGN_DONE = 'campaign-done';
export const SCREEN_TIME_UP = 'time-up';

export const LEVEL_SECONDS = [240, 225, 210, 195, 180];
export const HINTS_PER_LEVEL = 3;
export const FIND_POINTS = 250;
export const MISTAKE_SECONDS = 8;
export const HINT_COST = 150;

export class Game {
  constructor() {
    this.screen = SCREEN_MENU;
    this.levelIndex = 0;
    this.unlocked = 1;
    this.totalScore = 0;
    this.bestScore = 0;
    this.stars = SCENES.map(() => 0);
    this.muted = false;
    this.resetLevel(0);
  }

  get scene() { return SCENES[this.levelIndex]; }
  get diffs() { return this.scene.diffs; }
  get foundCount() { return this.found.filter(Boolean).length; }
  get remaining() { return this.diffs.length - this.foundCount; }

  resetLevel(index) {
    this.levelIndex = index;
    this.found = this.diffs.map(() => false);
    this.foundAt = this.diffs.map(() => -99);
    this.timeLeft = LEVEL_SECONDS[index];
    this.elapsed = 0;
    this.score = 0;
    this.mistakes = 0;
    this.hintsLeft = HINTS_PER_LEVEL;
    this.hintIndex = -1;
    this.hintUntil = -99;
    this.lastFind = -1;
    this.lastMistake = null;
    this.streak = 0;
    this.bestStreak = 0;
    this.message = '';
    this.messageUntil = -99;
  }

  startLevel(index) {
    this.resetLevel(index);
    this.screen = SCREEN_PLAY;
  }

  startCampaign() {
    this.totalScore = 0;
    this.stars = SCENES.map(() => 0);
    this.unlocked = Math.max(this.unlocked, 1);
    this.startLevel(0);
  }

  /** Advance timers; returns 'time-up' the moment the countdown runs out. */
  tick(dt) {
    this.elapsed += dt;
    if (this.screen !== SCREEN_PLAY) return null;
    this.timeLeft -= dt;
    if (this.timeLeft <= 0) {
      this.timeLeft = 0;
      this.screen = SCREEN_TIME_UP;
      return 'time-up';
    }
    return null;
  }

  /**
   * Mark a point in panel coordinates (either panel; they share coordinates).
   * Returns { kind: 'found'|'mistake'|'already'|'ignored', index, points }.
   */
  mark(x, y) {
    if (this.screen !== SCREEN_PLAY) return { kind: 'ignored' };
    let best = -1;
    let bestDist = Infinity;
    this.diffs.forEach((d, i) => {
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r && dist < bestDist) { best = i; bestDist = dist; }
    });
    if (best === -1) {
      this.mistakes += 1;
      this.streak = 0;
      this.timeLeft = Math.max(0, this.timeLeft - MISTAKE_SECONDS);
      this.lastMistake = { x, y, at: this.elapsed };
      this.say(`Not there — ${MISTAKE_SECONDS} seconds gone.`);
      return { kind: 'mistake' };
    }
    if (this.found[best]) {
      this.say('Already circled — keep hunting.');
      return { kind: 'already', index: best };
    }
    this.found[best] = true;
    this.foundAt[best] = this.elapsed;
    this.lastFind = best;
    if (this.hintIndex === best) this.hintIndex = -1;
    this.streak += 1;
    this.bestStreak = Math.max(this.bestStreak, this.streak);
    const streakBonus = Math.min(200, (this.streak - 1) * 50);
    const points = FIND_POINTS + streakBonus;
    this.score += points;
    this.say(`Found: ${this.diffs[best].label}. +${points}`);
    if (this.remaining === 0) this.finishLevel();
    return { kind: 'found', index: best, points };
  }

  /** Spend a hint: pulse a ring around a random unfound difference. */
  useHint() {
    if (this.screen !== SCREEN_PLAY || this.hintsLeft <= 0) return -1;
    const open = this.diffs.map((d, i) => i).filter((i) => !this.found[i]);
    if (open.length === 0) return -1;
    this.hintsLeft -= 1;
    this.score = Math.max(0, this.score - HINT_COST);
    this.hintIndex = open[Math.floor(Math.random() * open.length)];
    this.hintUntil = this.elapsed + 2.6;
    this.say(`A hint, for ${HINT_COST} points — watch for the ring.`);
    return this.hintIndex;
  }

  finishLevel() {
    const timeBonus = Math.round(this.timeLeft) * 5;
    const flawless = this.mistakes === 0 ? 500 : 0;
    this.score += timeBonus + flawless;
    this.levelBonus = { timeBonus, flawless };
    const starCount = 1 + (this.mistakes <= 2 ? 1 : 0) + (this.timeLeft > 45 ? 1 : 0);
    this.stars[this.levelIndex] = Math.max(this.stars[this.levelIndex], starCount);
    this.unlocked = Math.max(this.unlocked, Math.min(SCENES.length, this.levelIndex + 2));
    this.totalScore += this.score;
    this.bestScore = Math.max(this.bestScore, this.totalScore);
    this.screen = this.levelIndex === SCENES.length - 1
      ? SCREEN_CAMPAIGN_DONE : SCREEN_LEVEL_DONE;
  }

  say(message) {
    this.message = message;
    this.messageUntil = this.elapsed + 3.2;
  }
}

export function formatTime(seconds) {
  const s = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}
