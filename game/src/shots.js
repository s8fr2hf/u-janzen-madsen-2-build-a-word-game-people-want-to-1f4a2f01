// The screenshot scenes behind ?shot=start|play|end. Each one plays the real rules forward
// from a fresh world, steered by a simple autopilot (take the longest words the rack still
// offers), so the frame is what a short game really looks like and the same seed always gives
// the same frame.
import { SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './world.js';

/** Play up to `count` words from what the rack offers, longest first. */
function autoplay(world, count) {
  const offered = world.offeredWords();
  let played = 0;
  for (const word of offered) {
    if (played >= count) break;
    for (const letter of word.toUpperCase()) {
      const tile = world.tileFor(letter);
      if (tile === -1) break;
      world.addTile(tile);
    }
    if (world.currentWord() === word.toUpperCase()) {
      world.submitWord();
      played += 1;
    } else {
      world.clearWord();
    }
  }
  return played;
}

/**
 * Set `world` to the named scene (start, play or end; any other name is start) and return the
 * screen to draw over it and the best score to show.
 */
export function stageShot(name, world) {
  world.reset();
  if (name !== 'play' && name !== 'end') {
    world.toTitle();
    return { screen: SCREEN_TITLE, best: 0 };
  }
  if (name === 'play') {
    autoplay(world, 4);
    world.state.timeLeft = 34;
    return { screen: SCREEN_PLAY, best: world.state.score + world.state.roundScore };
  }
  // end: play every round out, then the game is over.
  for (let round = 1; round <= 3; round += 1) {
    autoplay(world, 8);
    world.state.timeLeft = 0;
    const events = world.step(0);
    if (round < 3 && world.state.screen === 'break') world.nextRound();
    void events;
  }
  return { screen: SCREEN_OVER, best: world.state.score };
}
