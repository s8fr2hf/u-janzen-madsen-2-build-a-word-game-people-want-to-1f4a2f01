// Every tuning number and colour in one place. The game is a DOM page (no canvas): the
// layout is a centred column that fits a 1280x800 desktop window, so no rule below depends
// on the screen size beyond that.

/** Three rounds, a minute each: short enough to finish, long enough to hunt for words. */
export const ROUNDS = 3;
export const ROUND_SECONDS = 60;
export const RACK_SIZE = 12;
export const MIN_WORD = 3;

/** Letter values: common letters are cheap, rare letters pay. */
export const LETTER_VALUES = {
  A: 1, B: 3, C: 3, D: 2, E: 1, F: 4, G: 2, H: 4, I: 1, J: 8, K: 5, L: 1, M: 3,
  N: 1, O: 1, P: 3, Q: 10, R: 1, S: 1, T: 1, U: 1, V: 4, W: 4, X: 8, Y: 4, Z: 10,
};

/** A word that uses the key letter twice or more scores double. */
export const KEY_COMBO_MIN = 2;
/** A word from the round's theme earns this flat bonus on top of its points. */
export const THEME_BONUS = 10;
/** Each letter past the third adds this many points. */
export const LENGTH_BONUS_PER_LETTER = 3;

/** Key letters are common ones, so plenty of words can use them. */
export const KEY_LETTERS = ['E', 'A', 'R', 'T', 'S', 'L', 'N'];

/** The bag the rack is drawn from: each letter appears about as often as in English text. */
export const LETTER_BAG =
  'EEEEEEEEEEEE' + 'AAAAAAAAA' + 'IIIIIIIII' + 'OOOOOOOO' + 'NNNNNN' + 'RRRRRR' + 'TTTTTT' +
  'LLLL' + 'SSSS' + 'UUUU' + 'DDDD' + 'GGG' + 'BB' + 'CC' + 'MM' + 'PP' + 'FF' + 'HH' +
  'VV' + 'WW' + 'YY' + 'K' + 'J' + 'X' + 'Q' + 'Z';

export const PALETTE = {
  backdrop: '#16110d',
  panel: '#241c15',
  panelEdge: '#3a2d1f',
  tile: '#2e241a',
  tileUsed: '#1a140f',
  text: '#f3ead9',
  muted: '#b8a88f',
  accent: '#f0a832',
  key: '#ffd25e',
  good: '#7ec97e',
  bad: '#e57373',
  info: '#8fc3e8',
};

export const FONT = 'system-ui, -apple-system, "Segoe UI", sans-serif';

/** Where the best total is kept between visits (this browser only). */
export const BEST_KEY = 'word-foundry.best';
