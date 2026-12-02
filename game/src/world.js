// The game's rules and state, with no drawing and no browser in it: rounds, the rack, the
// word being built, played words, scoring, feedback and the timer. step() advances the clock
// and returns what happened as bit flags, so the caller can react without the world knowing
// about screens. Nothing here touches the DOM.
import { KEY_LETTERS, MIN_WORD, ROUNDS, ROUND_SECONDS } from './config.js';
import { THEMES, WORD_SET, makeRack, playableWords, scoreWord } from './words.js';

export const EVENT_ROUND_END = 1;
export const EVENT_GAME_END = 2;

export const SCREEN_TITLE = 'title';
export const SCREEN_PLAY = 'play';
export const SCREEN_BREAK = 'break';
export const SCREEN_OVER = 'over';

function shuffled(random, items) {
  const copy = items.slice();
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const pick = Math.floor(random() * (index + 1));
    [copy[index], copy[pick]] = [copy[pick], copy[index]];
  }
  return copy;
}

export function createWorld(random) {
  const state = {
    screen: SCREEN_TITLE,
    round: 1,
    timeLeft: ROUND_SECONDS,
    score: 0,
    roundScore: 0,
    roundScores: [],
    rack: [],
    keyLetter: 'E',
    theme: THEMES[0],
    themeWords: new Set(THEMES[0].words),
    current: [],
    played: [],
    bestWords: [],
    feedback: { text: 'Click tiles or type letters to build a word.', kind: 'info' },
    roundThemes: [],
    roundKeys: [],
  };

  function themeFor(round) {
    return state.roundThemes[round - 1];
  }

  function startRound(round) {
    state.round = round;
    state.timeLeft = ROUND_SECONDS;
    state.roundScore = 0;
    state.rack = makeRack(random, state.roundKeys[round - 1]);
    state.keyLetter = state.roundKeys[round - 1];
    state.theme = themeFor(round);
    state.themeWords = new Set(state.theme.words);
    state.current = [];
    state.played = [];
    state.feedback = {
      text: `Round ${round}: every word must hold the key letter ${state.keyLetter}. Theme words earn +10.`,
      kind: 'info',
    };
    state.screen = SCREEN_PLAY;
  }

  function reset() {
    state.roundThemes = shuffled(random, THEMES).slice(0, ROUNDS);
    state.roundKeys = shuffled(random, KEY_LETTERS).slice(0, ROUNDS);
    state.score = 0;
    state.roundScores = [];
    state.bestWords = [];
    startRound(1);
  }

  /** The word the player has built so far, as a string. */
  function currentWord() {
    return state.current.map((index) => state.rack[index]).join('');
  }

  function addTile(index) {
    if (state.screen !== SCREEN_PLAY || state.current.includes(index)) return false;
    state.current.push(index);
    return true;
  }

  /** The first unused tile holding `letter`, or -1. */
  function tileFor(letter) {
    for (let index = 0; index < state.rack.length; index += 1) {
      if (state.rack[index] === letter && !state.current.includes(index)) return index;
    }
    return -1;
  }

  function removeLast() {
    state.current.pop();
  }

  function clearWord() {
    state.current = [];
  }

  function finishRound() {
    state.roundScores.push(state.roundScore);
    state.score += state.roundScore;
    if (state.round >= ROUNDS) {
      state.screen = SCREEN_OVER;
      return EVENT_GAME_END;
    }
    state.screen = SCREEN_BREAK;
    return EVENT_ROUND_END;
  }

  /**
   * Submit the built word. The feedback always says why: too short, missing the key letter,
   * not in the word list, already played, or accepted with its points and bonuses.
   */
  function submitWord() {
    const word = currentWord();
    if (state.screen !== SCREEN_PLAY) return null;
    if (word.length === 0) {
      state.feedback = { text: 'Build a word from the tiles first.', kind: 'info' };
      return state.feedback;
    }
    if (word.length < MIN_WORD) {
      state.feedback = { text: `"${word}" is too short — words need ${MIN_WORD} letters or more.`, kind: 'bad' };
      return state.feedback;
    }
    const lower = word.toLowerCase();
    if (!word.includes(state.keyLetter)) {
      state.feedback = { text: `"${word}" misses the key letter ${state.keyLetter} — every scored word must hold it.`, kind: 'bad' };
      return state.feedback;
    }
    if (!WORD_SET.has(lower)) {
      state.feedback = { text: `"${word}" is not in the Foundry word list. Try another spelling.`, kind: 'bad' };
      return state.feedback;
    }
    if (state.played.some((entry) => entry.word === lower)) {
      state.feedback = { text: `"${word}" was already smelted this round.`, kind: 'bad' };
      return state.feedback;
    }
    const { points, tags } = scoreWord(word, state.keyLetter, state.themeWords);
    state.played.unshift({ word: lower, points, tags });
    state.bestWords.push({ word: lower, points, tags, round: state.round });
    state.roundScore += points;
    state.current = [];
    const tagText = tags.length > 0 ? ` (${tags.join(' · ')})` : '';
    state.feedback = { text: `+${points} — "${word}" smelted!${tagText}`, kind: 'good' };
    return state.feedback;
  }

  /** One clock step: the round ends at zero. Returns EVENT_* flags. */
  function step(dt) {
    if (state.screen !== SCREEN_PLAY) return 0;
    state.timeLeft -= dt;
    if (state.timeLeft <= 0) {
      state.timeLeft = 0;
      return finishRound();
    }
    return 0;
  }

  function nextRound() {
    if (state.screen === SCREEN_BREAK) startRound(state.round + 1);
  }

  function toTitle() {
    state.screen = SCREEN_TITLE;
  }

  /** The words the rack still offers, best first: the screenshot autopilot's menu. */
  function offeredWords() {
    const played = new Set(state.played.map((entry) => entry.word));
    return playableWords(state.rack, state.keyLetter).filter((word) => !played.has(word));
  }

  reset();
  return {
    state,
    reset,
    startRound,
    currentWord,
    addTile,
    tileFor,
    removeLast,
    clearWord,
    submitWord,
    step,
    nextRound,
    toTitle,
    offeredWords,
  };
}
