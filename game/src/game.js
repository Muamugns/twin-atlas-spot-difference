// The Twin Atlas game loop: two painted panels, click-to-mark differences,
// a countdown, streaks, hints, a magnifier and a keyboard reticle.
import { PANEL_W, PANEL_H, SCORE, HINTS_PER_PLATE, MARK_RADIUS } from './config.js';
import { LEVELS } from './levels.js';
import { playFind, playWrong, playHint, playComplete, playTick, setMuted, isMuted } from './audio.js';

const $ = (id) => document.getElementById(id);
const panels = [
  { canvas: $('left'), ctx: $('left').getContext('2d'), twin: false },
  { canvas: $('right'), ctx: $('right').getContext('2d'), twin: true },
];

export const state = {
  levelIndex: 0,
  found: new Set(),
  score: 0,
  levelScore: 0,
  streak: 0,
  bestStreak: 0,
  mistakes: 0,
  hintsLeft: HINTS_PER_PLATE,
  secondsLeft: 0,
  secondsTotal: 0,
  playing: false,
  paused: false,
  frozen: false,          // screenshot presets freeze the clock
  hintAt: null,           // {x, y, until}
  wrongAt: null,          // {panel, x, y, until}
  particles: [],
  mouse: { panel: 0, x: -100, y: -100, inside: false },
  lens: false,
  reticle: { panel: 0, x: PANEL_W / 2, y: PANEL_H / 2, shown: false },
  completed: new Set(),
  lastTickSecond: -1,
};

let sceneCache = [null, null];
let lastFrame = performance.now();
let toastTimer = 0;

function level() {
  return LEVELS[state.levelIndex];
}

function paintScenes() {
  sceneCache = panels.map((panel) => {
    const off = document.createElement('canvas');
    off.width = PANEL_W;
    off.height = PANEL_H;
    const flags = {};
    if (panel.twin) for (const diff of level().differences) flags[diff.flag] = true;
    level().paint(off.getContext('2d'), flags);
    return off;
  });
}

function toast(message, bad = false) {
  const el = $('toast');
  el.textContent = message;
  el.className = bad ? 'show bad' : 'show';
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { el.className = ''; }, 2100);
}

function formatTime(seconds) {
  const whole = Math.max(0, Math.ceil(seconds));
  return `${Math.floor(whole / 60)}:${String(whole % 60).padStart(2, '0')}`;
}

function refreshHud() {
  const remaining = level().differences.length - state.found.size;
  $('platename').textContent = level().name;
  $('platesub').textContent = level().sub;
  $('remainvalue').innerHTML = `${remaining} <small>of ${level().differences.length}</small>`;
  $('timevalue').textContent = formatTime(state.secondsLeft);
  $('scorevalue').textContent = state.score.toLocaleString('en-US');
  const fill = $('timerfill');
  fill.style.width = `${Math.max(0, (state.secondsLeft / state.secondsTotal) * 100)}%`;
  fill.className = state.secondsLeft <= 20 ? 'low' : '';
  $('hintbtn').textContent = `Hint · ${state.hintsLeft}`;
  $('hintbtn').disabled = state.hintsLeft <= 0 || !state.playing;
  $('lensbtn').className = state.lens ? 'on' : 'ghost';
  const dots = $('dots');
  dots.innerHTML = '';
  LEVELS.forEach((_, i) => {
    const dot = document.createElement('div');
    dot.className = 'dot' + (state.completed.has(i) ? ' done' : i === state.levelIndex ? ' now' : '');
    dot.title = LEVELS[i].name;
    dots.appendChild(dot);
  });
}

export function startLevel(index, keepScore = true) {
  state.levelIndex = index;
  state.found = new Set();
  state.streak = 0;
  state.mistakes = 0;
  state.hintsLeft = HINTS_PER_PLATE;
  state.secondsTotal = level().seconds;
  state.secondsLeft = level().seconds;
  state.levelScore = 0;
  state.hintAt = null;
  state.wrongAt = null;
  state.particles = [];
  state.playing = true;
  state.paused = false;
  state.lastTickSecond = -1;
  if (!keepScore) state.score = 0;
  paintScenes();
  hideOverlay();
  refreshHud();
}

function burst(x, y) {
  for (let i = 0; i < 22; i++) {
    const angle = (i / 22) * Math.PI * 2 + Math.random() * 0.3;
    const speed = 40 + Math.random() * 110;
    state.particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - 36,
      life: 0.85,
      maxLife: 0.85,
      color: ['#ffd98a', '#8be9c9', '#fff3d6', '#ffb35c'][i % 4],
    });
  }
}

function markAt(panelIndex, x, y) {
  if (!state.playing || state.paused) return;
  const diffs = level().differences;
  let best = -1;
  let bestDist = MARK_RADIUS;
  diffs.forEach((diff, i) => {
    if (state.found.has(i)) return;
    const dist = Math.hypot(diff.x - x, diff.y - y);
    if (dist < bestDist) { bestDist = dist; best = i; }
  });
  // Clicking an already-found difference is a gentle no-op, not a mistake.
  const already = diffs.some((diff, i) => state.found.has(i) && Math.hypot(diff.x - x, diff.y - y) < MARK_RADIUS);
  if (best >= 0) {
    state.found.add(best);
    state.streak += 1;
    state.bestStreak = Math.max(state.bestStreak, state.streak);
    const gained = SCORE.find + Math.min(state.streak - 1, SCORE.comboCap) * SCORE.comboStep;
    state.score += gained;
    state.levelScore += gained;
    burst(diffs[best].x, diffs[best].y);
    playFind(state.streak);
    const remaining = diffs.length - state.found.size;
    toast(remaining > 0
      ? `Found — ${diffs[best].label}. +${gained} · ${remaining} still hidden`
      : `Found — ${diffs[best].label}. +${gained}`);
    if (state.hintAt && Math.hypot(state.hintAt.x - diffs[best].x, state.hintAt.y - diffs[best].y) < 4) state.hintAt = null;
    refreshHud();
    if (remaining === 0) completeLevel();
  } else if (!already) {
    state.mistakes += 1;
    state.streak = 0;
    state.secondsLeft = Math.max(0, state.secondsLeft - SCORE.wrongPenaltySeconds);
    state.wrongAt = { panel: panelIndex, x, y, until: performance.now() + 650 };
    const canvas = panels[panelIndex].canvas;
    canvas.classList.remove('shake');
    void canvas.offsetWidth;
    canvas.classList.add('shake');
    playWrong();
    toast(`Nothing differs there — minus ${SCORE.wrongPenaltySeconds} seconds`, true);
    refreshHud();
    if (state.secondsLeft <= 0) timeUp();
  }
}

function useHint() {
  if (!state.playing || state.paused || state.hintsLeft <= 0) return;
  const hidden = level().differences.filter((_, i) => !state.found.has(i));
  if (!hidden.length) return;
  const diff = hidden[Math.floor(Math.random() * hidden.length)];
  state.hintsLeft -= 1;
  state.score = Math.max(0, state.score - SCORE.hintCost);
  state.levelScore -= SCORE.hintCost;
  state.hintAt = { x: diff.x, y: diff.y, until: performance.now() + 2600 };
  playHint();
  toast(`The atlas glows near a secret… (−${SCORE.hintCost})`);
  refreshHud();
}

function starsFor() {
  if (state.mistakes === 0 && state.secondsLeft > state.secondsTotal * 0.35) return 3;
  if (state.mistakes <= 2) return 2;
  return 1;
}

function completeLevel() {
  state.playing = false;
  state.completed.add(state.levelIndex);
  const timeBonus = Math.floor(state.secondsLeft) * SCORE.timeBonusPerSecond;
  const flawless = state.mistakes === 0 ? SCORE.flawlessBonus : 0;
  state.score += timeBonus + flawless;
  state.levelScore += timeBonus + flawless;
  playComplete();
  refreshHud();
  const last = state.levelIndex === LEVELS.length - 1;
  const stars = starsFor();
  showCard(`
    <h2>${last ? 'The Atlas Is Whole' : 'Plate Complete'}</h2>
    <div class="stars">${'★'.repeat(stars)}<span class="off">${'★'.repeat(3 - stars)}</span></div>
    <p>${last
      ? 'Every twin has given up its secrets. The cartographer bows to you.'
      : `Every secret of ${level().name.split('· ')[1]} is marked in gold.`}</p>
    <table>
      <tr><td>Differences found</td><td>${level().differences.length} / ${level().differences.length}</td></tr>
      <tr><td>Time bonus (${formatTime(state.secondsLeft)} left)</td><td>+${timeBonus}</td></tr>
      ${flawless ? `<tr><td>Flawless plate</td><td>+${flawless}</td></tr>` : ''}
      <tr><td>Wrong marks</td><td>${state.mistakes}</td></tr>
      <tr><td>Total score</td><td>${state.score.toLocaleString('en-US')}</td></tr>
    </table>
    <div class="row">
      ${last ? '' : '<button id="nextbtn">Next plate →</button>'}
      <button id="againbtn" class="ghost">Replay plate</button>
      ${last ? '<button id="restartall">Open the atlas again</button>' : ''}
    </div>`);
  const next = $('nextbtn');
  if (next) next.onclick = () => startLevel(state.levelIndex + 1);
  $('againbtn').onclick = () => startLevel(state.levelIndex);
  const restartAll = $('restartall');
  if (restartAll) restartAll.onclick = () => { state.completed.clear(); startLevel(0, false); };
}

function timeUp() {
  if (!state.playing) return;
  state.playing = false;
  state.secondsLeft = 0;
  refreshHud();
  const remaining = level().differences.length - state.found.size;
  showCard(`
    <h2>The Light Fades</h2>
    <p>${remaining} secret${remaining === 1 ? '' : 's'} of ${level().name.split('· ')[1]} stayed hidden.
       The twin keeps them — for now.</p>
    <table>
      <tr><td>Found</td><td>${state.found.size} / ${level().differences.length}</td></tr>
      <tr><td>Total score</td><td>${state.score.toLocaleString('en-US')}</td></tr>
    </table>
    <div class="row">
      <button id="retrybtn">Try the plate again</button>
      ${state.levelIndex < LEVELS.length - 1 ? '<button id="skipbtn" class="ghost">Turn the page →</button>' : ''}
    </div>`);
  $('retrybtn').onclick = () => startLevel(state.levelIndex);
  const skip = $('skipbtn');
  if (skip) skip.onclick = () => startLevel(state.levelIndex + 1);
}

function showCard(html) {
  $('card').innerHTML = html;
  $('overlay').style.display = 'flex';
}

function hideOverlay() {
  $('overlay').style.display = 'none';
}

export function showTitle() {
  state.playing = false;
  showCard(`
    <h2>The Twin Atlas</h2>
    <p>Six plates, each painted twice — and each twin hides a handful of
       quiet changes. Click either picture to mark a difference in gold.</p>
    <p>Wrong marks cost ${SCORE.wrongPenaltySeconds} seconds. Streaks pay more.
       Hints glow, the magnifier zooms, and the clock is always ticking.</p>
    <div class="row"><button id="beginbtn">Open Plate I →</button></div>`);
  $('beginbtn').onclick = () => startLevel(0, false);
}

function drawPanel(panel, panelIndex, now) {
  const ctx = panel.ctx;
  ctx.drawImage(sceneCache[panelIndex], 0, 0);
  // Gold rings on found differences, on both pictures.
  level().differences.forEach((diff, i) => {
    if (!state.found.has(i)) return;
    ctx.strokeStyle = 'rgba(20,16,33,0.55)';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, 27, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffd23c';
    ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.arc(diff.x, diff.y, 27, 0, Math.PI * 2); ctx.stroke();
    ctx.fillStyle = '#ffd23c';
    ctx.beginPath(); ctx.arc(diff.x + 20, diff.y - 20, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#7a5510';
    ctx.lineWidth = 2.6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(diff.x + 15.5, diff.y - 20);
    ctx.lineTo(diff.x + 19, diff.y - 16.5);
    ctx.lineTo(diff.x + 25, diff.y - 24.5);
    ctx.stroke();
  });
  // Hint glow: expanding rings around a hidden difference.
  if (state.hintAt && now < state.hintAt.until) {
    const phase = (now % 900) / 900;
    for (const offset of [0, 0.5]) {
      const p = (phase + offset) % 1;
      ctx.strokeStyle = `rgba(139,233,201,${0.9 * (1 - p)})`;
      ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(state.hintAt.x, state.hintAt.y, 14 + p * 46, 0, Math.PI * 2); ctx.stroke();
    }
  }
  // Wrong mark: a red cross that fades.
  if (state.wrongAt && state.wrongAt.panel === panelIndex && now < state.wrongAt.until) {
    const { x, y } = state.wrongAt;
    ctx.strokeStyle = '#ff5c5c';
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 13, y - 13); ctx.lineTo(x + 13, y + 13);
    ctx.moveTo(x + 13, y - 13); ctx.lineTo(x - 13, y + 13);
    ctx.stroke();
  }
  // Sparkle particles over both panels.
  for (const p of state.particles) {
    ctx.globalAlpha = Math.max(0, p.life / p.maxLife);
    ctx.fillStyle = p.color;
    ctx.beginPath(); ctx.arc(p.x, p.y, 3.2, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  // Keyboard reticle.
  if (state.reticle.shown && state.reticle.panel === panelIndex && state.playing) {
    const { x, y } = state.reticle;
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(x, y, 17, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#ffd23c';
    ctx.beginPath(); ctx.arc(x, y, 17, -0.6, 0.9); ctx.stroke();
    for (const [dx, dy] of [[0, -25], [0, 25], [-25, 0], [25, 0]]) {
      ctx.beginPath();
      ctx.moveTo(x + dx * 0.72, y + dy * 0.72);
      ctx.lineTo(x + dx, y + dy);
      ctx.stroke();
    }
  }
  // Magnifier lens follows the mouse.
  if (state.lens && state.mouse.inside && state.mouse.panel === panelIndex && state.playing) {
    const { x, y } = state.mouse;
    const radius = 78;
    const zoom = 2.1;
    ctx.save();
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.clip();
    ctx.drawImage(sceneCache[panelIndex],
      x - radius / zoom, y - radius / zoom, (radius * 2) / zoom, (radius * 2) / zoom,
      x - radius, y - radius, radius * 2, radius * 2);
    ctx.restore();
    ctx.strokeStyle = '#c9a86a';
    ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = '#8a6a3a';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x + radius * 0.72, y + radius * 0.72);
    ctx.lineTo(x + radius * 1.08, y + radius * 1.08);
    ctx.stroke();
  }
  if (state.paused) {
    ctx.fillStyle = 'rgba(16,11,30,0.55)';
    ctx.fillRect(0, 0, PANEL_W, PANEL_H);
    ctx.fillStyle = '#ffd98a';
    ctx.font = 'bold 40px Georgia, serif';
    ctx.textAlign = 'center';
    ctx.fillText('Paused', PANEL_W / 2, PANEL_H / 2);
  }
}

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  if (state.playing && !state.paused && !state.frozen) {
    state.secondsLeft -= dt;
    const whole = Math.ceil(state.secondsLeft);
    if (whole <= 10 && whole > 0 && whole !== state.lastTickSecond) {
      state.lastTickSecond = whole;
      playTick();
    }
    if (state.secondsLeft <= 0) timeUp();
    refreshHud();
  }
  state.particles = state.particles.filter((p) => {
    p.life -= dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += 190 * dt;
    return p.life > 0;
  });
  panels.forEach((panel, i) => drawPanel(panel, i, now));
  requestAnimationFrame(frame);
}

function panelPoint(event, canvas) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * PANEL_W,
    y: ((event.clientY - rect.top) / rect.height) * PANEL_H,
  };
}

export function initGame() {
  panels.forEach((panel, panelIndex) => {
    panel.canvas.addEventListener('click', (event) => {
      const point = panelPoint(event, panel.canvas);
      state.reticle = { panel: panelIndex, x: point.x, y: point.y, shown: false };
      markAt(panelIndex, point.x, point.y);
    });
    panel.canvas.addEventListener('mousemove', (event) => {
      const point = panelPoint(event, panel.canvas);
      state.mouse = { panel: panelIndex, x: point.x, y: point.y, inside: true };
    });
    panel.canvas.addEventListener('mouseleave', () => { state.mouse.inside = false; });
  });
  $('hintbtn').onclick = useHint;
  $('lensbtn').onclick = () => { state.lens = !state.lens; refreshHud(); };
  $('pausebtn').onclick = togglePause;
  $('restartbtn').onclick = () => startLevel(state.levelIndex);
  $('soundbtn').onclick = () => {
    setMuted(!isMuted());
    $('soundbtn').textContent = isMuted() ? 'Sound off' : 'Sound on';
  };
  window.addEventListener('keydown', (event) => {
    const key = event.key.toLowerCase();
    const step = event.shiftKey ? 36 : 14;
    if (key.startsWith('arrow')) {
      event.preventDefault();
      state.reticle.shown = true;
      if (key === 'arrowleft') state.reticle.x -= step;
      if (key === 'arrowright') state.reticle.x += step;
      if (key === 'arrowup') state.reticle.y -= step;
      if (key === 'arrowdown') state.reticle.y += step;
      state.reticle.x = Math.max(8, Math.min(PANEL_W - 8, state.reticle.x));
      state.reticle.y = Math.max(8, Math.min(PANEL_H - 8, state.reticle.y));
    } else if (key === 'tab') {
      event.preventDefault();
      state.reticle.panel = 1 - state.reticle.panel;
      state.reticle.shown = true;
    } else if (key === 'enter' || key === ' ') {
      event.preventDefault();
      if (state.playing) markAt(state.reticle.panel, state.reticle.x, state.reticle.y);
    } else if (key === 'h') useHint();
    else if (key === 'z') { state.lens = !state.lens; refreshHud(); }
    else if (key === 'p') togglePause();
    else if (key === 'm') $('soundbtn').click();
    else if (key === 'r') startLevel(state.levelIndex);
  });
  paintScenes();
  refreshHud();
  requestAnimationFrame(frame);
}

function togglePause() {
  if (!state.playing) return;
  state.paused = !state.paused;
  $('pausebtn').textContent = state.paused ? 'Resume' : 'Pause';
}

// Screenshot presets: honest moments of real play, frozen for the camera.
export function applyShot(name) {
  state.frozen = true;
  const preset = (levelIndex, foundCount, secondsLeft, score, extra = {}) => {
    startLevel(levelIndex, false);
    state.frozen = true;
    for (let i = 0; i < foundCount; i++) state.found.add(i);
    state.secondsLeft = secondsLeft;
    state.score = score;
    state.streak = foundCount;
    Object.assign(state, extra);
    refreshHud();
  };
  if (name === 'harbor') {
    preset(0, 2, 104, 1250);
    toast('Found — the sail emblem is a star now. +350 · 3 still hidden');
  } else if (name === 'market') {
    preset(1, 3, 96, 2480);
    toast('Found — the great lantern turned jade. +400 · 3 still hidden');
  } else if (name === 'observatory') {
    preset(2, 4, 121, 3720, {
      lens: true,
      mouse: { panel: 1, x: 196, y: 428, inside: true },
      hintAt: { x: 508, y: 408, until: performance.now() + 60000 },
      hintsLeft: 2,
    });
    toast('The atlas glows near a secret…');
  } else if (name === 'glasshouse') {
    preset(3, 3, 118, 4610);
    toast('Found — a butterfly\'s wings turned violet. +400 · 4 still hidden');
  } else if (name === 'library') {
    preset(4, 5, 143, 5940);
    toast('Found — the candle blew out. +450 · 3 still hidden');
  } else if (name === 'desert') {
    preset(5, 8, 88, 8610);
    state.completed = new Set([0, 1, 2, 3, 4]);
    completeLevel();
    state.frozen = true;
  } else if (name === 'title') {
    preset(0, 0, 150, 0);
    showTitle();
  }
}
