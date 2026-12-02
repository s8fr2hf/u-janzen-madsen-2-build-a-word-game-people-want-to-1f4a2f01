// Boot and the one loop: the round clock ticks every animation frame, input is read every
// frame, and the renderer paints what is there. The game moves between four screens: title,
// play, round break and game over.
//
// ?seed=N fixes the racks, key letters and themes. ?shot=start|play|end (with &seed=N) stages
// that scene instead of running the loop, paints it twice and sets window.__shotReady for a
// screenshot.
import { BEST_KEY } from './config.js';
import { createRandom } from './random.js';
import { createWorld, EVENT_GAME_END, EVENT_ROUND_END, SCREEN_BREAK, SCREEN_OVER, SCREEN_PLAY, SCREEN_TITLE } from './world.js';
import { ACTION_BACKSPACE, ACTION_CLEAR, ACTION_CONFIRM, createInput } from './input.js';
import { render, updateClock } from './render.js';
import { stageShot } from './shots.js';

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const seedParam = Number.parseInt(params.get('seed') ?? '', 10);
const seed = Number.isInteger(seedParam) ? seedParam : Math.floor(Math.random() * 4294967296);

const app = document.getElementById('app');
const status = document.getElementById('status');
const world = createWorld(createRandom(seed));

function readBest() {
  try {
    return Number.parseInt(window.localStorage.getItem(BEST_KEY) ?? '0', 10) || 0;
  } catch {
    return 0;
  }
}

function saveBest(value) {
  try {
    window.localStorage.setItem(BEST_KEY, String(value));
  } catch {
    // Storage can be off (private windows): the best score then lasts this visit only.
  }
}

function runShot(name) {
  const scene = stageShot(name, world);
  let painted = 0;
  function paint() {
    render(app, world.state, scene.best, false);
    painted += 1;
    if (painted < 2) requestAnimationFrame(paint);
    else window.__shotReady = true;
  }
  requestAnimationFrame(paint);
}

function runGame() {
  const input = createInput();
  let best = readBest();
  let paused = false;
  let last = performance.now();
  world.toTitle();

  // Screen readers (and anyone watching the page's text) hear the screen changes and each word.
  function announce(message) {
    status.textContent = message;
  }

  function startGame() {
    world.reset();
    paused = false;
    render(app, world.state, best, paused);
    announce(`Round 1. Key letter ${world.state.keyLetter}. Theme ${world.state.theme.name}.`);
  }

  function endGame() {
    if (world.state.score > best) {
      best = world.state.score;
      saveBest(best);
    }
    announce(`Game over. Final score ${world.state.score}. Best ${best}.`);
  }

  function handleActions() {
    const actions = input.takeActions();
    const letter = input.takeLetter();
    const state = world.state;
    if (actions & ACTION_CONFIRM) {
      if (state.screen === SCREEN_TITLE) startGame();
      else if (state.screen === SCREEN_BREAK) {
        world.nextRound();
        announce(`Round ${state.round}. Key letter ${state.keyLetter}.`);
      } else if (state.screen === SCREEN_OVER) startGame();
      else if (state.screen === SCREEN_PLAY) {
        const feedback = world.submitWord();
        if (feedback !== null) announce(feedback.text);
      }
    }
    if (actions & ACTION_BACKSPACE && state.screen === SCREEN_PLAY) world.removeLast();
    if (actions & ACTION_CLEAR && state.screen === SCREEN_PLAY) world.clearWord();
    if (letter !== '' && state.screen === SCREEN_PLAY) {
      const tile = world.tileFor(letter);
      if (tile !== -1) world.addTile(tile);
    }
  }

  app.addEventListener('click', (event) => {
    const target = event.target.closest('[data-action], [data-tile]');
    if (target === null) return;
    const state = world.state;
    if (target.hasAttribute('data-tile')) {
      if (state.screen === SCREEN_PLAY) world.addTile(Number(target.dataset.tile));
      return;
    }
    const action = target.dataset.action;
    if (action === 'start' || action === 'restart') startGame();
    else if (action === 'next') {
      world.nextRound();
      announce(`Round ${state.round}. Key letter ${state.keyLetter}.`);
    } else if (action === 'submit' && state.screen === SCREEN_PLAY) {
      const feedback = world.submitWord();
      if (feedback !== null) announce(feedback.text);
    } else if (action === 'clear' && state.screen === SCREEN_PLAY) world.clearWord();
  });

  window.addEventListener('keydown', (event) => {
    if (event.code === 'KeyP' && world.state.screen === SCREEN_PLAY && !event.repeat) {
      paused = !paused;
      announce(paused ? 'Paused.' : 'Playing.');
    }
  });

  // Leaving the tab pauses a running game rather than letting the clock run unseen.
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && world.state.screen === SCREEN_PLAY) {
      paused = true;
      announce('Paused.');
    }
  });

  function frame(now) {
    requestAnimationFrame(frame);
    const dt = Math.min((now - last) / 1000, 0.25);
    last = now;
    handleActions();
    if (!paused && world.state.screen === SCREEN_PLAY) {
      const events = world.step(dt);
      if (events & EVENT_ROUND_END) announce(`Round over. ${world.state.roundScore} points.`);
      if (events & EVENT_GAME_END) endGame();
    }
    // Re-render only when something visible changed; the clock ticks on its own.
    const signature = [
      world.state.screen, world.state.round, world.state.roundScore, world.state.score,
      world.state.rack.join(''), world.state.current.join(','), world.state.played.length,
      world.state.feedback.text, paused, best,
    ].join('|');
    if (signature !== lastSignature) {
      lastSignature = signature;
      render(app, world.state, best, paused);
    }
    updateClock(app, world.state.timeLeft);
  }

  let lastSignature = '';
  announce('Word Foundry. Press Space or click to start.');
  render(app, world.state, best, paused);
  requestAnimationFrame(frame);
}

if (shot) runShot(shot);
else runGame();
