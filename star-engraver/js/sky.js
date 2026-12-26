// Tonight's sky (lib/features/home/presentation/tonight_sky.dart): the real
// sky at nine this evening from about 40° north, or 35° south, in the
// stereographic view of the old planispheres. The great figures that are up
// are inked, washed in their own colors, and printed with their engravings.

import {
  PAPER, INK, INK_SOFT, TINTS, fade, mist, noise, fit, line, stroke, hatch, star, still,
} from './ink.js';

const RAD = Math.PI / 180;

/** The wash a figure is colored with: the same everywhere in the atlas. */
export function tintOf(figure) {
  const sum = [...figure.name].reduce((a, ch) => a + ch.charCodeAt(0), 0);
  return TINTS[sum % TINTS.length];
}

/** The ink its engraving is printed in: a deep shade of its wash. */
export function engravingInk(figure) {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(tintOf(figure).slice(i, i + 2), 16) / 255);
  const [hi, lo] = [Math.max(r, g, b), Math.min(r, g, b)];
  const d = hi - lo;
  const sat = d / (1 - Math.abs(hi + lo - 1));
  const hue = hi === r ? ((g - b) / d + 6) % 6 : hi === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return `hsl(${hue * 60} ${Math.min(1, sat * 1.7 + 0.12) * 100}% 34%)`;
}

const engravings = new Map();

/** A figure's engraving, printed in its own ink; null if it can't be had. */
export function engravingOf(figure) {
  if (!engravings.has(figure.id)) {
    engravings.set(figure.id, new Promise((resolve) => {
      const image = new Image();
      image.onload = () => {
        const canvas = document.createElement('canvas');
        canvas.width = image.naturalWidth;
        canvas.height = image.naturalHeight;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(image, 0, 0);
        ctx.globalCompositeOperation = 'source-in';
        ctx.fillStyle = engravingInk(figure);
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        resolve(canvas);
      };
      image.onerror = () => resolve(null);
      image.src = `figures/${figure.id}.webp`;
    }));
  }
  return engravings.get(figure.id);
}

/** The engraving with its edges faded, so pages lie side by side in one sky. */
function softened(image) {
  const canvas = document.createElement('canvas');
  const size = canvas.width = canvas.height = image.width;
  const ctx = canvas.getContext('2d');
  // A thick stroke with round corners fills the square out to a soft edge.
  const [from, to] = [size * 0.29, size * 0.71];
  const shape = new Path2D(`M${from} ${from}H${to}V${to}H${from}Z`);
  mist(ctx, '#000', size * 0.035, (c) => {
    c.lineJoin = 'round';
    c.lineWidth = size * 0.4;
    c.stroke(shape);
    c.fill(shape);
  });
  ctx.globalCompositeOperation = 'source-in';
  ctx.drawImage(image, 0, 0, size, size);
  return canvas;
}

const DAY = 86400000;

/** How far the moon is through its month at nine this evening, 0 to 1. */
export function moonAge(date) {
  const nine = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 21);
  const days = (nine - Date.UTC(2000, 0, 6, 18, 14)) / DAY;
  return (days / 29.530588853) % 1;
}

const PHASES = [
  [0.034, 'new moon', 'No moon tonight. The faintest stars are out.'],
  [0.216, 'waxing crescent', 'A thin moon sets early, and the sky stays dark.'],
  [0.284, 'first quarter moon', 'A half moon until midnight, then a dark sky.'],
  [0.466, 'waxing gibbous moon', 'A bright moon most of the night hides the faint stars.'],
  [0.534, 'full moon', 'A full moon. Only the brighter stars show.'],
  [0.716, 'waning gibbous moon', 'The moon rises late, so the early evening is dark.'],
  [0.784, 'last quarter moon', 'A half moon rises after midnight. The evening is dark.'],
  [0.966, 'waning crescent', 'A thin moon rises before dawn. The evening is dark.'],
];

/** The moon's name tonight and an observer's line about it. */
export function moonNote(age) {
  const [, name, seeing] = PHASES.find(([to]) => age < to) ?? PHASES[0];
  return { name, seeing };
}

/** The moon in its phase: the dark part hatched, the lit part left as paper. */
export function drawPhase(ctx, x, y, size, age) {
  const r = size / 2 - 1.5;
  const k = Math.cos(2 * Math.PI * age);
  const side = age < 0.5 ? 1 : -1;
  const lit = new Path2D();
  for (let i = 0; i <= 80; i++) {
    const down = i <= 40;
    const dy = -r + (2 * r * (down ? i : 80 - i)) / 40;
    const w = Math.sqrt(Math.max(0, r * r - dy * dy)) * side * (down ? 1 : k);
    if (i) lit.lineTo(x + w, y + dy);
    else lit.moveTo(x + w, y + dy);
  }
  const disc = Array.from({ length: 49 }, (_, i) => {
    const a = (i / 48) * Math.PI * 2;
    return [x + Math.cos(a) * r, y + Math.sin(a) * r];
  });
  ctx.save();
  ctx.beginPath();
  ctx.arc(x, y, r, 0, 7);
  ctx.clip();
  ctx.fillStyle = PAPER;
  ctx.fill();
  hatch(ctx, { x: x - r, y: y - r, w: r * 2, h: r * 2 }, INK,
    { gap: Math.max(1.6, size / 9), angle: Math.PI / 4, width: 0.7, seed: 3 });
  ctx.clip(lit);
  ctx.fillStyle = PAPER;
  ctx.fill(lit);
  ctx.fillStyle = fade(INK, 0.2);
  for (const [dx, dy, rr] of [[-0.28, -0.22, 0.24], [0.18, -0.32, 0.16], [0.08, 0.22, 0.22], [-0.3, 0.3, 0.12]]) {
    ctx.beginPath();
    ctx.arc(x + dx * r, y + dy * r, rr * r, 0, 7);
    ctx.fill();
  }
  ctx.restore();
  stroke(ctx, disc, INK, { width: 1, wobble: 0.15 });
}

/** Whether this visitor's clock is set to a place south of the equator. */
export function isSouthern() {
  let zone = '';
  try {
    zone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? '';
  } catch { /* An old browser: the northern sky. */ }
  return /^(Australia|Antarctica)\//.test(zone)
    || /\/(Auckland|Chatham|Fiji|Tongatapu|Apia|Johannesburg|Maputo|Harare|Lusaka|Windhoek|Gaborone|Maseru|Mbabane|Antananarivo|Mauritius|Reunion|Sao_Paulo|Bahia|Santiago|Punta_Arenas|Montevideo|Asuncion|La_Paz|Lima|Campo_Grande|Cuiaba|Noumea|Port_Moresby|Jakarta)$/.test(zone)
    || zone.startsWith('America/Argentina');
}

/** Where things stand at nine this evening. */
class View {
  constructor(date, southern) {
    this.southern = southern;
    this.lat = (southern ? -35 : 40) * RAD;
    const start = new Date(date.getFullYear(), 0, 1);
    const today = new Date(date.getFullYear(), date.getMonth(), date.getDate());
    const dayOfYear = Math.round((today - start) / DAY);
    this.meridian = ((3.76 + 0.0657 * dayOfYear) % 24) * 15;
    this.nine = new Date(date.getFullYear(), date.getMonth(), date.getDate(), 21);
  }

  /** Altitude, and the angle across the view, both in degrees. */
  place([ra, dec]) {
    const h = (this.meridian - ra) * RAD;
    const d = dec * RAD;
    const { lat } = this;
    const alt = Math.asin(Math.sin(lat) * Math.sin(d) + Math.cos(lat) * Math.cos(d) * Math.cos(h));
    let az = Math.atan2(Math.sin(h), Math.cos(h) * Math.sin(lat) - Math.tan(d) * Math.cos(lat));
    if (this.southern) az += az > 0 ? -Math.PI : Math.PI;
    return { alt: alt / RAD, across: az / RAD };
  }

  moon(age) {
    const days = (this.nine - Date.UTC(2000, 0, 1, 12)) / DAY;
    const g = (357.528 + 0.9856003 * days) * RAD;
    const sun = 280.46 + 0.9856474 * days + 1.915 * Math.sin(g) + 0.02 * Math.sin(2 * g);
    const l = (sun + age * 360) * RAD;
    const eps = 23.44 * RAD;
    return this.place([
      Math.atan2(Math.cos(eps) * Math.sin(l), Math.cos(l)) / RAD,
      Math.asin(Math.sin(eps) * Math.sin(l)) / RAD,
    ]);
  }
}

/** The sky laid onto a panel of `w` by `h`. */
class Panel {
  constructor(w, h, facing, top) {
    this.w = w;
    this.facing = facing;
    this.h = h;
    this.horizon = h - Math.min(56, Math.max(34, h * 0.11));
    // Looking lower on a wide page keeps the horizon from curling up at its
    // ends; a tall one looks up to the figures overhead.
    this.alt0 = Math.max(16, 40 - 13 * (w / h)) * RAD;
    this.ground = this.unit(0, 0)[1];
    this.k = (this.horizon - 8) / (this.unit(top, 0)[1] - this.ground);
  }

  unit(altDeg, acrossDeg) {
    const [a, d] = [altDeg * RAD, acrossDeg * RAD];
    const cosc = Math.sin(this.alt0) * Math.sin(a) + Math.cos(this.alt0) * Math.cos(a) * Math.cos(d);
    if (cosc < -0.7) return null;
    const kk = 2 / (1 + cosc);
    return [
      kk * Math.cos(a) * Math.sin(d),
      kk * (Math.cos(this.alt0) * Math.sin(a) - Math.sin(this.alt0) * Math.cos(a) * Math.cos(d)),
    ];
  }

  at({ alt, across }) {
    const u = this.unit(alt, across - this.facing);
    return u && [this.w / 2 + u[0] * this.k, this.horizon - (u[1] - this.ground) * this.k];
  }

  /** Whether a point is on the page, inside the arch. */
  holds([x, y]) {
    const { w } = this;
    if (x < 8 || x > w - 8) return false;
    this.edge ??= this.arch();
    const over = this.edge.filter((q) => Math.abs(q[0] - x) < w / 30).map((q) => q[1]);
    return y > Math.min(...over) + 8;
  }

  /** The arch of the sky, as points: straight sides, rounded over the top. */
  arch(inset = 0) {
    const { w, h } = this;
    const shoulder = Math.min(this.horizon * 0.62, w * 0.42);
    const across = Math.min(0.18, (h * 0.5) / w);
    const curve = (p0, p1, p2, p3) => Array.from({ length: 41 }, (_, i) => {
      const t = i / 40;
      const u = 1 - t;
      return [0, 1].map((j) =>
        u ** 3 * p0[j] + 3 * u * u * t * p1[j] + 3 * u * t * t * p2[j] + t ** 3 * p3[j]);
    });
    const points = [
      [0, h],
      ...curve([0, shoulder], [0, shoulder * 0.25], [w * across, 0], [w / 2, 0]),
      ...curve([w / 2, 0], [w * (1 - across), 0], [w, shoulder * 0.25], [w, shoulder]),
      [w, h],
      [0, h],
    ];
    return points.map(([x, y]) => [
      inset + (x * (w - inset * 2)) / w,
      inset + (y * (h - inset * 2)) / h,
    ]);
  }
}

const pathOf = (points) => {
  const p = new Path2D();
  points.forEach(([x, y], i) => (i ? p.lineTo(x, y) : p.moveTo(x, y)));
  return p;
};

/**
 * The turn, size and place that carry a figure's own square onto the sky:
 * the best fit of its stars to where they stand tonight.
 */
function carry(stars, places) {
  const mean = (list, j) => list.reduce((a, p) => a + p[j], 0) / list.length;
  const [mx, my, px, py] = [mean(stars, 0), mean(stars, 1), mean(places, 0), mean(places, 1)];
  let [a, b, sq] = [0, 0, 0];
  stars.forEach(([sx, sy], i) => {
    const [x, y, u, v] = [sx - mx, sy - my, places[i][0] - px, places[i][1] - py];
    a += x * u + y * v;
    b += x * v - y * u;
    sq += x * x + y * y;
  });
  a /= sq;
  b /= sq;
  return [a, b, -b, a, px - a * mx + b * my, py - b * mx - a * my];
}

/**
 * Draws tonight's sky into `canvas`. The lines are inked figure by figure,
 * then the engravings come up. Returns the figures inked, and a way to stop.
 */
export function drawSky(canvas, figures, { date, southern, animate }) {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  const view = new View(date, southern);
  // Look where most of the great figures stand tonight.
  const look = ([facing, top]) => {
    const panel = new Panel(w, h, facing, top);
    const sky = figures.map((figure) => {
      const places = figure.sky.map((s) => view.place(s));
      const points = places.map((q) => panel.at(q));
      const seen = points.map((q) => q && panel.holds(q));
      return { figure, points, seen, up: places.every((q) => q.alt > -2) };
    });
    // A great figure is inked when the whole of it is up and on the page.
    const inked = sky.filter((s) => s.figure.rank === 1 && s.up && s.seen.every(Boolean));
    return { facing, panel, sky, inked, stars: inked.reduce((n, s) => n + s.points.length, 0) };
  };
  const { facing, panel, sky, inked } = [[0, 84], [-45, 84], [45, 84], [0, 98], [-45, 98], [45, 98]]
    .map(look).reduce((best, next) => (next.stars > best.stars * 1.12 ? next : best));
  const arch = pathOf(panel.arch());
  const base = document.createElement('canvas');
  const prints = document.createElement('canvas');
  const lines = document.createElement('canvas');
  const out = fit(canvas, w, h);
  const b = fit(base, w, h);
  const p = fit(prints, w, h);
  const l = fit(lines, w, h);

  // Altitude lines at 30° and 60°.
  b.save();
  b.clip(arch);
  [30, 60].forEach((alt, i) => {
    const points = [];
    for (let d = -110; d <= 110; d += 3) {
      const q = panel.at({ alt, across: d + facing });
      if (q) points.push(q);
    }
    stroke(b, points, fade(INK_SOFT, 0.3), { width: 0.6, seed: 40 + i });
  });

  const chosen = new Set(inked);

  b.fillStyle = fade(INK_SOFT, 0.34);
  for (const s of sky) {
    if (chosen.has(s)) continue;
    s.points.forEach((q, i) => {
      if (!s.seen[i]) return;
      b.beginPath();
      b.arc(q[0], q[1], 1.3, 0, 7);
      b.fill();
    });
    if (s.figure.rank !== 1) continue;
    b.strokeStyle = fade(INK_SOFT, 0.13);
    b.lineWidth = 0.8;
    for (const [i, j] of s.figure.lines) {
      if (!s.seen[i] || !s.seen[j]) continue;
      b.beginPath();
      b.moveTo(...s.points[i]);
      b.lineTo(...s.points[j]);
      b.stroke();
    }
  }

  // Each figure's wash.
  const r = Math.min(8.5, Math.max(4.5, panel.k * RAD * 1.7));
  for (const { figure, points } of inked) {
    mist(b, fade(tintOf(figure), 0.5), r * 0.9, (c) => {
      c.lineWidth = r * 3.7;
      c.lineCap = c.lineJoin = 'round';
      c.beginPath();
      for (const [i, j] of figure.lines) {
        c.moveTo(...points[i]);
        c.lineTo(...points[j]);
      }
      c.stroke();
    });
  }
  b.restore();

  // The moon, where it stands.
  const age = moonAge(date);
  const moonPlace = view.moon(age);
  const moonAt = panel.at(moonPlace);
  const moonSize = Math.min(38, Math.max(20, panel.k * RAD * 5.5));
  const moonUp = moonAt && moonPlace.alt > 5 && moonAt[0] > moonSize && moonAt[0] < w - moonSize
    && out.isPointInPath(arch, moonAt[0] * (canvas.width / w), (moonAt[1] - moonSize) * (canvas.height / h));

  // The ground: hills along the horizon, hatched.
  const ground = document.createElement('canvas');
  const g = fit(ground, w, h);
  const horizon = [];
  for (let d = -135; d <= 135; d += 1.5) {
    const q = panel.at({ alt: 0, across: d + facing });
    if (q && q[0] > -90 && q[0] < w + 90) horizon.push(q);
  }
  const hills = horizon.map(([x, y]) => [x, y - 3 - 4 * (noise(61, x / 70) + 1)]);
  const land = pathOf([...hills, [w + 90, h + 90], [-90, h + 90]]);
  g.save();
  g.clip(arch);
  g.save();
  g.clip(land);
  g.fillStyle = PAPER;
  g.fillRect(0, 0, w, h);
  const landTop = Math.min(...hills.map((q) => q[1]));
  hatch(g, { x: 0, y: landTop, w, h: h - landTop }, fade(INK, 0.38),
    { gap: 4.4, angle: -0.55, width: 0.7, seed: 70 });
  g.restore();
  stroke(g, hills, INK, { width: 1, seed: 71 });
  stroke(g, horizon, INK, { width: 1.6, wobble: 0.4, seed: 50 });
  g.restore();
  stroke(g, panel.arch(1.6), INK, { width: 2.1, seed: 80 });

  // A place for a figure's name: near it, off every star, line and name.
  const taken = inked.flatMap(({ figure, points }) => [
    ...points,
    ...figure.lines.flatMap(([i, j]) => [0.2, 0.4, 0.6, 0.8].map((t) =>
      [points[i][0] + (points[j][0] - points[i][0]) * t, points[i][1] + (points[j][1] - points[i][1]) * t])),
  ]);
  const nameSpot = (points, half) => {
    const xs = points.map((q) => q[0]);
    const ys = points.map((q) => q[1]);
    const [left, right, top, bottom] = [Math.min(...xs), Math.max(...xs), Math.min(...ys), Math.max(...ys)];
    const middle = [(left + right) / 2, (top + bottom) / 2];
    let best = null;
    for (let y = top - 14; y <= bottom + 34; y += 8) {
      for (let x = left - half; x <= right + half; x += 10) {
        const corners = [[x - half - 6, y - 16], [x + half + 6, y - 16], [x - half - 6, y + 6], [x + half + 6, y + 6]];
        if (!corners.every((q) => panel.holds(q)) || out.isPointInPath(land, x * (canvas.width / w), (y + 10) * (canvas.height / h))) continue;
        if (taken.some((q) => Math.abs(q[0] - x) < half + r + 2 && q[1] > y - 16 - r && q[1] < y + 5 + r)) continue;
        const far = Math.hypot(x - middle[0], y - middle[1]);
        if (!best || far < best.far) best = { far, at: [x, y] };
      }
    }
    if (!best) return null;
    for (let d = -half; d <= half; d += 8) taken.push([best.at[0] + d, best.at[1] - 5]);
    return best.at;
  };

  // The pen's work, in order: each figure's lines and stars.
  const jobs = [];
  for (const { figure, points } of inked) {
    const drawn = new Set();
    const mark = (i) => star(l, points[i][0], points[i][1], r, INK,
      { seed: i * 7 + 1, weight: 1.2, paper: PAPER });
    figure.lines.forEach(([i, j], k) => {
      jobs.push(() => {
        line(l, points[i], points[j], INK, { width: 1.3, wobble: 0.3, seed: k + 5 });
        mark(i);
        mark(j);
        drawn.add(i).add(j);
      });
    });
    jobs.push(() => {
      points.forEach((_, i) => drawn.has(i) || mark(i));
      // The name, clear of the arch and the page's edges.
      l.font = `italic ${w < 600 ? 15 : 18}px "Fell Great Primer", serif`;
      l.textAlign = 'center';
      const half = l.measureText(figure.name).width / 2;
      const spot = nameSpot(points, half);
      if (!spot) return;
      const [x, y] = spot;
      l.lineWidth = 4;
      l.lineJoin = 'round';
      l.strokeStyle = fade(PAPER, 0.85);
      l.strokeText(figure.name, x, y);
      l.fillStyle = INK_SOFT;
      l.fillText(figure.name, x, y);
    });
  }

  let printed = 0;
  let stopped = false;
  const show = () => {
    out.clearRect(0, 0, w, h);
    out.drawImage(base, 0, 0, w, h);
    out.save();
    out.clip(arch);
    out.globalAlpha = printed;
    out.drawImage(prints, 0, 0, w, h);
    out.globalAlpha = 1;
    if (moonUp) drawPhase(out, moonAt[0], moonAt[1], moonSize, age);
    out.drawImage(lines, 0, 0, w, h);
    out.restore();
    out.drawImage(ground, 0, 0, w, h);
  };

  const run = (frames, draw) => new Promise((resolve) => {
    const begun = performance.now();
    const tick = (now) => {
      if (stopped) return;
      const t = Math.min(1, Math.max(0, (now - begun) / frames));
      draw(t);
      show();
      if (t < 1) requestAnimationFrame(tick);
      else resolve();
    };
    requestAnimationFrame(tick);
  });

  const moving = animate && !still();
  let next = 0;
  const ink = (t) => {
    while (next < Math.ceil(jobs.length * t)) jobs[next++]();
  };
  const inking = moving ? run(2600, ink) : Promise.resolve(ink(1)).then(show);
  const loading = Promise.all(inked.map(async ({ figure, points }) => {
    const image = await engravingOf(figure);
    if (!image || stopped) return;
    const [origin, span] = figure.extent;
    p.save();
    p.transform(...carry(figure.stars, points));
    p.globalAlpha = 0.62;
    p.drawImage(softened(image), origin, origin, span, span);
    p.restore();
  }));
  Promise.all([inking, loading]).then(() => {
    if (stopped) return undefined;
    if (moving) return run(1400, (t) => { printed = t; });
    printed = 1;
    return show();
  });

  const ahead = southern ? 'north' : 'south';
  const [left, right] = southern ? ['west', 'east'] : ['east', 'west'];
  const toward = facing ? `${ahead}${facing < 0 ? left : right}` : ahead;
  return { inked: inked.map((s) => s.figure), toward, stop: () => { stopped = true; } };
}
