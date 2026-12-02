// Keyboard and pointer input. Letters build the word, Backspace undoes a tile, Enter smelts
// the word, Escape clears it; Space or Enter confirms on the title, break and end screens.
// Clicks are read by the main loop through one delegated listener on #app, so a re-render
// never drops a handler.

export const ACTION_CONFIRM = 1;
export const ACTION_SUBMIT = 2;
export const ACTION_CLEAR = 4;
export const ACTION_BACKSPACE = 8;

const CONFIRM = new Set(['Space', 'Enter']);
const LETTERS = new Set(Array.from({ length: 26 }, (_, index) => `Key${String.fromCharCode(65 + index)}`));

export function createInput() {
  let actions = 0;
  let letter = '';

  window.addEventListener('keydown', (event) => {
    if (CONFIRM.has(event.code)) {
      if (!event.repeat) actions |= ACTION_CONFIRM;
      event.preventDefault();
    } else if (LETTERS.has(event.code)) {
      if (!event.repeat) letter = event.code.slice(3);
      event.preventDefault();
    } else if (event.code === 'Backspace') {
      if (!event.repeat) actions |= ACTION_BACKSPACE;
      event.preventDefault();
    } else if (event.code === 'Escape') {
      if (!event.repeat) actions |= ACTION_CLEAR;
      event.preventDefault();
    }
  });
  // A key released while the tab is hidden never sends keyup: nothing held here needs it.
  window.addEventListener('blur', () => {
    letter = '';
  });

  return {
    /** The one-shot presses since the last call, as ACTION_* flags. */
    takeActions() {
      const taken = actions;
      actions = 0;
      return taken;
    },
    /** The letter key pressed since the last call, or ''. */
    takeLetter() {
      const taken = letter;
      letter = '';
      return taken;
    },
  };
}
