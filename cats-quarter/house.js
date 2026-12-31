// Marmalade's cottage: the light switch, what Marmalade does when tapped, the
// yarn ball, and whoever is in the dark rooms.
const root = document.documentElement;
const stage = document.querySelector('.stage'), says = document.querySelector('.says');
const lights = document.querySelector('[data-lights]');
const still = matchMedia('(prefers-reduced-motion: reduce)');
const { season } = root.dataset;
const pause = (ms) => new Promise((r) => setTimeout(r, ms));
const time = () => (root.classList.contains('night') ? 'night' : 'day');
const ready = (src) => new Promise((done) => { const i = new Image(); i.onload = i.onerror = done; i.src = src; });

// ---- Marmalade, one tap after another
const ACTS = [
  ['happy', 'Hi!'],
  ['stand', 'Oh, you’re still here.'],
  ['stretch', 'Hold on. Big stretch.', 118, 590],
  ['belly', 'Go on, touch the belly.', 92, 640],
  ['sulk', 'You touched the belly.', 146, 628],
  ['loaf', 'I’m a loaf now.', 84, 645],
  ['nap', 'Goodnight.', 172, 596],
];
const pics = {};
for (const [name] of ACTS) {
  const i = new Image(); i.alt = ''; i.className = 'act';
  stage.querySelector('.blink').before(i); pics[name] = i;
}
const dress = () => {
  for (const name in pics) pics[name].src = `img/cottage/${name}-${time()}.webp`;
  stage.querySelector('.blink').src = `img/cottage/blink-${time()}.webp`;
};
let tap = 0, rest;
const show = (name) => { for (const n in pics) pics[n].classList.toggle('now', n === name); stage.classList.toggle('busy', !!name); };
document.querySelector('.cat').addEventListener('click', () => {
  const [name, words, x = 112, y = 598] = ACTS[tap++ % ACTS.length];
  clearTimeout(rest);
  says.style.setProperty('--bx', x); says.style.setProperty('--by', y);
  show(name); says.textContent = words; says.classList.add('now');
  rest = setTimeout(() => { show(); says.classList.remove('now'); }, name === 'nap' ? 6000 : 3800);
});

// ---- the lights
const label = () => { lights.textContent = time() === 'night' ? 'Turn On the Lights' : 'Turn Off the Lights'; };
let turn = 0;
lights.addEventListener('click', async () => {
  const mine = ++turn, next = time() === 'night' ? 'day' : 'night', src = `img/cottage/${season}-${next}.webp`;
  await ready(src);
  if (mine !== turn) return;
  stage.querySelector('.room').src = src;
  root.classList.toggle('night', next === 'night');
  dress(); label();
});

// ---- the yarn ball rolls as far as its own size says it should
const ball = document.querySelector('.ball');
let away = false;
ball.addEventListener('click', () => {
  away = !away;
  const u = ball.offsetWidth / 34, go = away ? 470 * u : 0;
  ball.style.setProperty('--go', `${go}px`);
  ball.style.setProperty('--turn', `${(go / (ball.offsetWidth / 2)) * (180 / Math.PI)}deg`);
});
addEventListener('resize', () => { if (away) { away = false; ball.style.setProperty('--go', '0px'); ball.style.setProperty('--turn', '0deg'); } });

// ---- the other rooms
const heard = document.querySelector('.heard'), eyes = [...document.querySelectorAll('.eyes button')];
const shut = async (el, ms) => { el.classList.add('shut'); await pause(ms); el.classList.remove('shut'); };
for (const b of eyes) b.addEventListener('click', () => { heard.textContent = b.dataset.says; shut(b, 420); });

// somebody blinks now and then
(async () => {
  for (;;) {
    await pause(1100 + Math.random() * 1700);
    if (still.matches || document.hidden) continue;
    await shut([stage, ...eyes][Math.floor(Math.random() * 7)], 140);
  }
})();

dress();
label();
document.querySelector('.under').hidden = false;
