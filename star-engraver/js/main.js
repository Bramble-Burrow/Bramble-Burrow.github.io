import { INK, INK_SOFT, PAPER, box, fade, fit, line, star } from './ink.js';
import { drawPhase, drawSky, engravingOf, isSouthern, moonAge, moonNote, tintOf } from './sky.js';
import { nightfall } from './nightfall.js';
import { Plate, dayKey, dayLabel } from './plate.js';

// The game's page on Google Play. Fill this in on release day and every
// "Coming to Google Play" on the page becomes a link to it.
const PLAY_URL = '';

const all = (selector) => [...document.querySelectorAll(selector)];

// Engraved rules and boxes, drawn to fit whatever they stand in.
const ornaments = {
  // A thick rule with a thin one on the side of the title.
  head(ctx, w) {
    line(ctx, [0, 2.4], [w, 2.4], INK, { width: 2.2, wobble: 0.4, taper: true, seed: 3 });
    line(ctx, [0, 5.8], [w, 5.8], INK, { width: 0.8, wobble: 0.4, taper: true, seed: 4 });
  },
  // The same turned over, broken by a star.
  star(ctx, w) {
    [[0, w / 2 - 18], [w / 2 + 18, w]].forEach(([a, b], i) => {
      line(ctx, [a, 10.6], [b, 10.6], INK, { width: 2.2, wobble: 0.4, taper: true, seed: 5 + i });
      line(ctx, [a, 7.2], [b, 7.2], INK, { width: 0.8, wobble: 0.4, taper: true, seed: 8 + i });
    });
    star(ctx, w / 2, 9, 8.6, INK, { weight: 1.2 });
  },
  thin(ctx, w) {
    line(ctx, [0, 2], [w, 2], INK_SOFT, { width: 0.9, taper: true, seed: Math.round(w) });
  },
};
const drawRule = (canvas) => {
  const w = canvas.clientWidth;
  if (w) ornaments[canvas.dataset.rule](fit(canvas, w, canvas.clientHeight), w);
};
const drawBox = (host) => {
  let canvas = host.querySelector(':scope > canvas.box');
  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.className = 'box';
    canvas.setAttribute('aria-hidden', 'true');
    host.prepend(canvas);
    host.classList.add('boxed');
  }
  const [w, h] = [host.offsetWidth, host.offsetHeight];
  if (!w || !h) return;
  const ctx = fit(canvas, w, h);
  const heavy = Number(host.dataset.box);
  const seed = Math.round(w + h);
  box(ctx, heavy / 2 + 0.5, heavy / 2 + 0.5, w - heavy - 1, h - heavy - 1, INK, heavy, seed);
  const inset = heavy + 3.5;
  box(ctx, inset, inset, w - inset * 2, h - inset * 2, INK, 0.8, seed + 5);
};
const fitted = new ResizeObserver((entries) => {
  for (const { target } of entries) (target.dataset.rule ? drawRule : drawBox)(target);
});
all('[data-rule], [data-box]').forEach((el) => fitted.observe(el));

if (PLAY_URL) {
  for (const el of all('[data-play]')) {
    const link = document.createElement('a');
    link.href = PLAY_URL;
    link.textContent = 'Get it on Google Play';
    el.replaceChildren(link);
  }
}

/** A finished constellation's page, as the game keeps it. */
async function drawKeepsake(canvas, figure) {
  const side = canvas.clientWidth;
  const height = canvas.clientHeight;
  const image = await engravingOf(figure);
  const ctx = fit(canvas, side, height);
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, side, height);
  ctx.fillStyle = fade(tintOf(figure), 0.35);
  ctx.fillRect(0, 0, side, height);
  const size = Math.min(side, height) * 0.8;
  const [ox, oy] = [(side - size) / 2, (height - size) / 2];
  if (image) {
    const [origin, span] = figure.extent;
    ctx.globalAlpha = 0.8;
    ctx.drawImage(image, ox + origin * size, oy + origin * size, span * size, span * size);
    ctx.globalAlpha = 1;
  }
  const at = ([x, y]) => [ox + x * size, oy + y * size];
  figure.lines.forEach(([a, b], k) => line(ctx, at(figure.stars[a]), at(figure.stars[b]), INK,
    { width: Math.max(1, side * 0.0065), wobble: 0.3, seed: k }));
  figure.stars.forEach((s, i) => {
    const near = Math.min(...figure.stars.map((o, j) =>
      (j === i ? Infinity : Math.hypot(o[0] - s[0], o[1] - s[1]))));
    const bright = Math.min(1, Math.max(0, (figure.mags[i] - 0.5) / 4.3));
    const r = Math.max(0.014, Math.min(0.058 - 0.03 * bright, near * 0.45));
    star(ctx, ...at(s), Math.max(2.5, r * size), INK, { seed: i * 7 + 1, weight: 1.3, paper: PAPER });
  });
  box(ctx, 1, 1, side - 2, height - 2, INK, 1.2, 9);
}

const load = async (file) => {
  const response = await fetch(`data/${file}.json`);
  if (!response.ok) throw new Error(`${file}: ${response.status}`);
  return response.json();
};

// From sunset until sunrise the desk lamp warms the page.
async function lightLamp() {
  const isNight = nightfall(await load('places').catch(() => ({})));
  const look = () => document.documentElement.classList.toggle('lamplight', isNight(new Date()));
  look();
  setInterval(look, 60000);
  document.addEventListener('visibilitychange', look);
}

async function openPlate() {
  const root = document.querySelector('#tonight');
  const plates = await load('plates');
  const open = () => {
    const today = new Date();
    const age = moonAge(today);
    const note = moonNote(age);
    root.querySelector('[data-date]').textContent = dayLabel(today);
    root.querySelector('[data-seeing]').textContent = note.seeing;
    const phase = root.querySelector('[data-phase]');
    phase.setAttribute('aria-label', note.name);
    drawPhase(fit(phase, 26, 26), 13, 13, 26, age);
    return new Plate(root, plates, today);
  };
  const plate = open();
  root.classList.add('ready');
  // A page left open past midnight gets the new plate, unless one is under
  // way. One finished late stays up until the player leaves or refreshes.
  const turn = () => {
    if (plate.day === dayKey(new Date())) return;
    if (plate.status === 'playing' && !plate.untouched) plate.late = true;
    else if (!plate.late) location.reload();
  };
  setInterval(turn, 30000);
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) return;
    plate.late = false;
    turn();
  });
}

async function openSky() {
  const canvas = document.querySelector('#sky');
  const figures = await load('constellations');
  await Promise.all(['italic 18px "Fell Great Primer"', '600 20px "Bodoni Engraved"']
    .map((font) => document.fonts.load(font)));
  const southern = isSouthern();
  const date = new Date();
  let sky = drawSky(canvas, figures, { date, southern, animate: true });
  const describe = () => {
    document.querySelector('#looking').textContent = `The ${sky.toward}ern sky at nine tonight`;
    canvas.setAttribute('aria-label',
      `Tonight's sky at nine in the evening, with ${sky.inked.map((f) => f.name).join(', ')} engraved and colored`);
  };
  describe();
  let width = canvas.clientWidth;
  let height = canvas.clientHeight;
  let waiting;
  new ResizeObserver(() => {
    clearTimeout(waiting);
    waiting = setTimeout(() => {
      if (canvas.clientWidth === width && canvas.clientHeight === height) return;
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      sky.stop();
      sky = drawSky(canvas, figures, { date, southern, animate: false });
      describe();
    }, 150);
  }).observe(canvas);

  // Finished pages of figures that aren't in the sky above.
  const up = new Set(sky.inked.map((f) => f.id));
  const rest = ['Ori', 'Leo', 'Cyg', 'Sgr', 'Peg', 'Cen', 'Vir', 'Aql', 'UMa', 'Tau', 'Boo', 'Sco']
    .map((id) => figures.find((f) => f.id === id)).filter((f) => !up.has(f.id));
  // A different color for each page, as far as they go.
  const shown = [];
  for (const f of rest) if (!shown.some((o) => tintOf(o) === tintOf(f))) shown.push(f);
  shown.push(...rest.filter((f) => !shown.includes(f)));
  const pages = all('.keepsake');
  const seen = new IntersectionObserver((entries) => {
    for (const { isIntersecting, target } of entries) {
      if (!isIntersecting) continue;
      seen.unobserve(target);
      const figure = shown[pages.indexOf(target)];
      const picture = target.querySelector('canvas.figure');
      drawKeepsake(picture, figure);
      let drawn = picture.clientWidth;
      new ResizeObserver(() => {
        if (picture.clientWidth === drawn) return;
        drawn = picture.clientWidth;
        drawKeepsake(picture, figure);
      }).observe(picture);
    }
  }, { rootMargin: '400px' });
  pages.forEach((page, i) => {
    page.querySelector('.name').textContent = shown[i].name;
    page.querySelector('.meaning').textContent = shown[i].meaning;
    page.querySelector('canvas.figure').setAttribute('aria-label',
      `${shown[i].name}, ${shown[i].meaning}, engraved and colored`);
    seen.observe(page);
  });
}

openPlate().catch(() => {
  document.querySelector('#tonight').classList.add('failed');
});
lightLamp();
openSky().catch(() => {
  for (const part of all('.sky, .pages')) part.hidden = true;
});
