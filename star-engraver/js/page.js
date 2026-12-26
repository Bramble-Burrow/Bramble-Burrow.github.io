// What every page of the site shares: engraved rules and boxes, and the desk lamp.
import { INK, INK_SOFT, box, fit, line, star } from './ink.js';
import { nightfall } from './nightfall.js';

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
document.querySelectorAll('[data-rule], [data-box]').forEach((el) => fitted.observe(el));

/** One of the site's data files, from whichever page asks. */
export const load = async (file) => {
  const response = await fetch(new URL(`../data/${file}.json`, import.meta.url));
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
lightLamp();
