// Screenshot scenes behind ?shot=cover|market|glasshouse|win. Each one drives
// the real rules: it starts a level and marks genuine differences through
// Game.mark, so every frame shows two near-identical pictures side by side,
// green markers on the differences found, several still unfound, and the
// counter of how many remain — exactly what a player mid-hunt sees.

function find(game, indexes) {
  for (const i of indexes) {
    const d = game.diffs[i];
    game.mark(d.x, d.y);
  }
}

export function stageShot(name, game) {
  if (name === 'market') {
    game.unlocked = 5;
    game.startLevel(1);
    find(game, [3, 7]);
    game.hintIndex = 0;
    game.hintUntil = game.elapsed + 99;
    game.hintsLeft = 2;
    game.timeLeft = 151;
    game.say('Found: a missing balloon. +300');
    return { pointer: { panel: 1, x: 142, y: 196 } };
  }
  if (name === 'glasshouse') {
    game.unlocked = 5;
    game.startLevel(3);
    find(game, [6, 1, 4, 7]);
    game.timeLeft = 118;
    game.say('Found: the ferns sign arrow. +400');
    return { pointer: { panel: 0, x: 280, y: 280 } };
  }
  if (name === 'win') {
    game.unlocked = 5;
    game.startLevel(4);
    find(game, [0, 1, 2, 3, 4, 5, 6, 7]);
    return { pointer: null };
  }
  // cover: the workshop, three found, five still hiding
  game.unlocked = 5;
  game.startLevel(0);
  find(game, [2, 5, 7]);
  game.timeLeft = 187;
  game.say("Found: the cat's eyes. +350");
  return { pointer: { panel: 0, x: 242, y: 96 } };
}
