// The game's own sounds: upright-piano notes for stars, a steel nib for
// crosses. Loaded on the first touch, since browsers allow no sound before.

const KEY = 'star-engraver-sound';
const NAMES = ['complete', 'mistake', ...[0, 1, 2, 3].map((i) => `pen_${i}`),
  ...Array.from({ length: 10 }, (_, i) => `row_${i}`)];

let context = null;
let loading = null;
let on = true;
let lastPen = 0;
let lastTake = -1;
let replay = [];
const buffers = new Map();

try {
  on = localStorage.getItem(KEY) !== 'off';
} catch { /* Storage refused: sound starts on. */ }

export const soundOn = () => on;

export function setSound(value) {
  on = value;
  if (!on) hush();
  try {
    localStorage.setItem(KEY, on ? 'on' : 'off');
  } catch { /* Kept for this visit only. */ }
}

/** Wakes the sound; call from a touch, click or key press. */
export function wake() {
  if (!on) return Promise.resolve();
  const Context = window.AudioContext ?? window.webkitAudioContext;
  if (!Context) return Promise.resolve();
  context ??= new Context();
  if (context.state !== 'running') context.resume().catch(() => {});
  loading ??= Promise.all(NAMES.map(async (name) => {
    try {
      const file = await fetch(`sounds/${name}.mp3`);
      buffers.set(name, await context.decodeAudioData(await file.arrayBuffer()));
    } catch { /* A sound that can't be had stays silent. */ }
  }));
  return loading;
}

function play(name, after = 0) {
  if (!on || !context || !buffers.has(name)) return null;
  const source = context.createBufferSource();
  source.buffer = buffers.get(name);
  source.connect(context.destination);
  source.start(context.currentTime + after);
  return source;
}

export const starNote = (row) => play(`row_${Math.min(row, 9)}`);
export const wrongNote = () => play('mistake');
export const closingChord = () => play('complete', 0.45);

/** One pen stroke, never the same take twice, at most one every 150 ms. */
export function penStroke() {
  const now = performance.now();
  if (now - lastPen < 150) return;
  lastPen = now;
  let take = Math.floor(Math.random() * 3);
  if (take >= lastTake) take++;
  lastTake = take % 4;
  play(`pen_${lastTake}`);
}

function hush() {
  for (const source of replay) source?.stop();
  replay = [];
}

/** Plays a finished plate's tune: its stars' notes in order, then the chord. */
export async function playTune(rows) {
  hush();
  const mine = replay;
  await wake();
  if (replay !== mine) return; // Another tune began, or the sound went off.
  replay = rows.map((row, i) => play(`row_${row}`, i * 0.36));
  replay.push(play('complete', rows.length * 0.36 + 0.2));
}
