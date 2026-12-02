// Drawing only: the world's state and the current screen in, DOM out. The page re-renders
// from state on every change (clicks are delegated on #app, so a re-render never drops a
// handler); the clock is the only thing updated between renders, by id.
import { ROUNDS } from './config.js';

function clockText(seconds) {
  const left = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')}`;
}

function escapeHtml(value) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function totalScore(state) {
  // state.score holds finished rounds; the round in progress adds its own on top.
  return state.score + (state.screen === 'play' ? state.roundScore : 0);
}

function topbar(state, best) {
  return `<header class="topbar">
    <div class="brand">WORD&nbsp;FOUNDRY</div>
    <div class="pill">ROUND ${state.round} / ${ROUNDS}</div>
    <div class="clock" id="clock">${clockText(state.timeLeft)}</div>
    <div class="pill">SCORE <b>${totalScore(state)}</b></div>
    <div class="pill dim">BEST <b>${best}</b></div>
  </header>`;
}

function rackHtml(state) {
  return state.rack.map((letter, index) => {
    const used = state.current.includes(index);
    const key = letter === state.keyLetter;
    const classes = ['tile', used ? 'used' : '', key ? 'key' : ''].join(' ');
    return `<button type="button" class="${classes}" data-tile="${index}" aria-label="tile ${letter}">${letter}</button>`;
  }).join('');
}

function playedHtml(state) {
  if (state.played.length === 0) {
    return '<p class="empty">No words smelted yet this round — the first one is the hardest.</p>';
  }
  return `<ol class="played-list">${state.played.slice(0, 8).map((entry) => {
    const tags = entry.tags.length > 0 ? ` <span class="tags">${escapeHtml(entry.tags.join(' · '))}</span>` : '';
    return `<li><span class="word">${escapeHtml(entry.word.toUpperCase())}</span>${tags}<span class="pts">+${entry.points}</span></li>`;
  }).join('')}</ol>`;
}

function boardHtml(state) {
  const word = state.current.map((index) => state.rack[index]).join('');
  return `<main class="board">
    <div class="rules-line">KEY LETTER <b class="key-letter">${state.keyLetter}</b> — every word must hold it
      &nbsp;·&nbsp; THEME: <b>${state.theme.name}</b> — ${escapeHtml(state.theme.clue)} — theme words <b>+10</b></div>
    <div class="columns">
      <section class="left">
        <div class="current-word">${word === '' ? '<span class="placeholder">Build a word from the tiles…</span>' : escapeHtml(word)}</div>
        <div class="actions">
          <button type="button" class="btn primary" data-action="submit">SMELT WORD</button>
          <button type="button" class="btn" data-action="clear">CLEAR</button>
        </div>
        <div class="rack">${rackHtml(state)}</div>
        <p class="hint">Gold tiles are the key letter — use it twice and the word scores double.</p>
        <p class="feedback ${state.feedback.kind}">${escapeHtml(state.feedback.text)}</p>
      </section>
      <aside class="right">
        <h2>SMELTED THIS ROUND</h2>
        <p class="round-count">${state.played.length} words · ${state.roundScore} pts</p>
        ${playedHtml(state)}
      </aside>
    </div>
  </main>`;
}

const HOW_TO = `<section class="how">
    <h2>HOW TO PLAY</h2>
    <ul>
      <li><b>3 rounds, 60 seconds each.</b> A fresh rack of 12 letter tiles every round.</li>
      <li>Click tiles or type letters to build a word, then <b>Enter</b> or <b>SMELT WORD</b>.</li>
      <li><b>THE TWIST — KEY LETTER:</b> each round names a key letter; every scored word must contain it. Use it <b>twice</b> and the word scores <b>double</b>.</li>
      <li><b>THEME:</b> each round has a theme — Kitchen, Sky &amp; Weather, Water or Music. A theme word earns <b>+10</b>.</li>
      <li>Longer words and rarer letters score more. Words need <b>3+ letters</b> and must be in the Foundry word list (2,000+ words).</li>
    </ul>
    <h2>CONTROLS</h2>
    <p class="controls">Mouse: click tiles · SMELT WORD · CLEAR &nbsp;—&nbsp; Keyboard: type letters · <b>Backspace</b> undo · <b>Enter</b> smelt · <b>Esc</b> clear · <b>P</b> pause</p>
  </section>`;

function titleHtml(best) {
  return `<main class="panel">
    <h1>WORD FOUNDRY</h1>
    <p class="tagline">Smelt words from letter tiles — every word must hold the key letter.</p>
    ${HOW_TO}
    <button type="button" class="btn primary big" data-action="start">START SMELTING</button>
    <p class="best-line">Best total: <b>${best}</b> &nbsp;·&nbsp; Press <b>Space</b> or click to start</p>
  </main>`;
}

function breakHtml(state) {
  const roundWords = state.bestWords.filter((entry) => entry.round === state.round);
  const best = roundWords.slice().sort((a, b) => b.points - a.points).slice(0, 3);
  return `<main class="panel">
    <h1>ROUND ${state.round} DONE</h1>
    <p class="tagline">You smelted <b>${state.roundScore} points</b> this round — total so far <b>${totalScore(state)}</b>.</p>
    <p class="best-words">Best words: ${best.length > 0 ? best.map((entry) => `${escapeHtml(entry.word.toUpperCase())} (+${entry.points})`).join(' · ') : 'none yet'}</p>
    <p class="tagline">Next round: a new rack, a new key letter, a new theme.</p>
    <button type="button" class="btn primary big" data-action="next">NEXT ROUND</button>
    <p class="best-line">Press <b>Space</b> or click to continue</p>
  </main>`;
}

function overHtml(state, best) {
  const total = state.score;
  const top = state.bestWords.slice().sort((a, b) => b.points - a.points).slice(0, 5);
  return `<main class="panel">
    <h1>THE FOUNDRY COOLS</h1>
    <p class="tagline">Final score <b class="big-score">${total}</b> &nbsp;·&nbsp; Best total <b>${best}</b></p>
    <p class="round-scores">Rounds: ${state.roundScores.map((points, index) => `R${index + 1}: ${points}`).join(' &nbsp;·&nbsp; ')}</p>
    <h2>YOUR BEST WORDS</h2>
    ${top.length > 0
      ? `<ol class="played-list final">${top.map((entry) => `<li><span class="word">${escapeHtml(entry.word.toUpperCase())}</span><span class="tags">round ${entry.round}${entry.tags.length > 0 ? ' · ' + escapeHtml(entry.tags.join(' · ')) : ''}</span><span class="pts">+${entry.points}</span></li>`).join('')}</ol>`
      : '<p class="empty">No words smelted — the foundry stays cold.</p>'}
    <button type="button" class="btn primary big" data-action="restart">PLAY AGAIN</button>
    <p class="best-line">Press <b>Space</b> or click to play again</p>
  </main>`;
}

/** Paint one frame: the top bar, then the board or a panel for the screen the game is on. */
export function render(app, state, best, paused) {
  let html = topbar(state, best);
  if (state.screen === 'title') html += titleHtml(best);
  else if (state.screen === 'break') html += breakHtml(state);
  else if (state.screen === 'over') html += overHtml(state, best);
  else html += boardHtml(state);
  if (paused && state.screen === 'play') {
    html += '<div class="pause-veil"><div class="pause-box"><h1>PAUSED</h1><p>The tiles will wait for you. Press P to resume.</p></div></div>';
  }
  app.innerHTML = html;
}

/** The clock alone, refreshed between renders while the round runs. */
export function updateClock(app, seconds) {
  const clock = app.querySelector('#clock');
  if (clock !== null) clock.textContent = clockText(seconds);
}
