// Drawing like an engraver: the game's own strokes (lib/theme/engraving.dart)
// for the canvas. Strokes wander very slightly, swell and taper. Everything
// is seeded, so a drawing comes out the same every time.

export const PAPER = '#F8F5EE';
export const INK = '#2B2420';
export const INK_SOFT = '#5E5247';
export const MISTAKE = '#8E3B2E';
export const TINTS = [
  '#D9B26F', // ochre
  '#8FA9C4', // faded prussian blue
  '#C98A8A', // rose madder
  '#A3B48C', // verdigris
  '#B3A3C4', // lavender wash
  '#CC9A70', // burnt sienna
  '#9CC0B8', // celadon
  '#D8C27A', // gamboge
  '#B58F7D', // umber rose
  '#9FA7B8', // slate
];

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** `hex` at an opacity. */
export const fade = (hex, alpha) => `rgba(${channels(hex).join(',')},${alpha})`;

/** `a` mixed toward `b` by `t`. */
export function mix(a, b, t, alpha = 1) {
  const [p, q] = [channels(a), channels(b)];
  return `rgba(${p.map((v, i) => Math.round(v + (q[i] - v) * t)).join(',')},${alpha})`;
}

/** Repeatable random numbers from 0 to 1. */
export function random(seed) {
  let s = (seed * 2654435761) >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function knot(seed, k) {
  let h = (Math.imul(k, 374761393) + Math.imul(seed, 668265263)) & 0x7fffffff;
  h = Math.imul(h ^ (h >> 13), 1274126177) & 0x7fffffff;
  return (h & 0xffff) / 0x7fff - 1;
}

/** Smooth noise from about -1 to 1. */
export function noise(seed, t) {
  const i = Math.floor(t);
  const u = (1 - Math.cos((t - i) * Math.PI)) / 2;
  return knot(seed, i) * (1 - u) + knot(seed, i + 1) * u;
}

/** Sizes `canvas` for the screen; returns a context in CSS pixels. */
export function fit(canvas, width, height) {
  const dpr = Math.min(window.devicePixelRatio || 1, 3);
  canvas.width = Math.round(width * dpr);
  canvas.height = Math.round(height * dpr);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

/**
 * Whatever `draw` puts down, laid on in `color` with its edges blurred by
 * `soft` CSS pixels. It is drawn as the shadow of a shape off the canvas,
 * because Safari has no canvas blur of its own.
 */
export function mist(ctx, color, soft, draw) {
  const scale = ctx.getTransform().a;
  const away = ctx.canvas.width * 2;
  ctx.save();
  ctx.shadowColor = color;
  ctx.shadowBlur = soft * scale * 2;
  ctx.shadowOffsetX = away;
  ctx.translate(-away / scale, 0);
  ctx.strokeStyle = ctx.fillStyle = '#000';
  draw(ctx);
  ctx.restore();
}

/** An engraved stroke through `points` ([x, y] pairs). */
export function stroke(ctx, points, color, options = {}) {
  const { width = 1, wobble = 0.35, taper = false, seed = 1, step = 1.5, round = true } = options;
  const along = [0];
  for (let i = 1; i < points.length; i++) {
    const [ax, ay] = points[i - 1];
    const [bx, by] = points[i];
    along.push(along[i - 1] + Math.hypot(bx - ax, by - ay));
  }
  const len = along[along.length - 1];
  if (!(len > 0)) return;
  const n = Math.max(2, Math.ceil(len / step));
  const left = [];
  const right = [];
  let seg = 1;
  for (let i = 0; i <= n; i++) {
    const d = (len * i) / n;
    while (seg < points.length - 1 && along[seg] < d) seg++;
    const span = along[seg] - along[seg - 1];
    if (span <= 0) continue;
    const [ax, ay] = points[seg - 1];
    const [bx, by] = points[seg];
    const f = Math.min(1, Math.max(0, (d - along[seg - 1]) / span));
    const nx = -(by - ay) / span;
    const ny = (bx - ax) / span;
    const drift = noise(seed, d / 9) * wobble;
    let w = width * (0.82 + (0.28 * (noise(seed + 1, d / 5) + 1)) / 2);
    if (taper) w *= Math.min(1, 0.15 + Math.min(d, len - d) / Math.max(len * 0.35, 0.001));
    const x = ax + (bx - ax) * f + nx * drift;
    const y = ay + (by - ay) * f + ny * drift;
    left.push([x + (nx * w) / 2, y + (ny * w) / 2]);
    right.push([x - (nx * w) / 2, y - (ny * w) / 2]);
  }
  ctx.fillStyle = color;
  ctx.beginPath();
  left.forEach(([x, y], i) => (i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)));
  for (let i = right.length - 1; i >= 0; i--) ctx.lineTo(right[i][0], right[i][1]);
  ctx.closePath();
  ctx.fill();
  if (taper || !round) return;
  for (const i of [0, left.length - 1]) {
    const [lx, ly] = left[i];
    const [rx, ry] = right[i];
    ctx.beginPath();
    ctx.arc((lx + rx) / 2, (ly + ry) / 2, Math.hypot(lx - rx, ly - ry) / 2, 0, 7);
    ctx.fill();
  }
}

export const line = (ctx, a, b, color, options) => stroke(ctx, [a, b], color, options);

/** Parallel engraved lines over `area` {x, y, w, h}. Clip before calling. */
export function hatch(ctx, area, color, { gap, angle = 0, width = 0.8, wave = 0.6, seed = 1 }) {
  const cx = area.x + area.w / 2;
  const cy = area.y + area.h / 2;
  // Half the diagonal reaches every corner whatever the angle.
  const reach = Math.hypot(area.w, area.h) / 2 + gap;
  const [dx, dy] = [Math.cos(angle), Math.sin(angle)];
  let k = 0;
  for (let o = -reach; o <= reach; o += gap) {
    k++;
    const off = o + noise(seed, k * 0.9) * gap * 0.12;
    const sx = cx - dy * off - dx * reach;
    const sy = cy + dx * off - dy * reach;
    const points = [];
    for (let i = 0; i <= 24; i++) {
      const t = i / 24;
      const bend = i ? Math.sin(t * Math.PI * 1.3 + k * 0.4) * wave : 0;
      points.push([sx + dx * reach * 2 * t - dy * bend, sy + dy * reach * 2 * t + dx * bend]);
    }
    stroke(ctx, points, color, { width, wobble: 0.25, seed: seed + k * 13, step: 3 });
  }
}

/** The engraver's star: four long rays and four short from a small core. */
export function star(ctx, x, y, r, color, options = {}) {
  const { seed = 1, weight = 1, hollow = false, paper = null, halo = 0.16 } = options;
  const rays = new Path2D();
  for (let i = 0; i < 8; i++) {
    const long = i % 2 === 0;
    const a = -Math.PI / 2 + (i * Math.PI) / 4 + noise(seed, i * 1.7) * 0.05;
    const len = r * (long ? 1 : 0.58) * (0.93 + 0.07 * noise(seed + 3, i * 2.3));
    const base = r * (long ? 0.13 : 0.1) * weight;
    const [dx, dy] = [Math.cos(a), Math.sin(a)];
    const mx = x + dx * len * 0.35;
    const my = y + dy * len * 0.35;
    const b = base * 0.55;
    rays.moveTo(x - dy * base, y + dx * base);
    rays.quadraticCurveTo(mx - dy * b, my + dx * b, x + dx * len, y + dy * len);
    rays.quadraticCurveTo(mx + dy * b, my - dx * b, x + dy * base, y - dx * base);
    rays.closePath();
  }
  const dot = (radius) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 7);
    ctx.fill();
  };
  ctx.lineJoin = 'round';
  if (paper) {
    ctx.strokeStyle = ctx.fillStyle = paper;
    ctx.lineWidth = Math.max(2.5, r * halo);
    ctx.stroke(rays);
    dot(r * 0.24 * weight + (r * halo) / 2);
  }
  if (hollow) {
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, r * 0.05);
    ctx.stroke(rays);
    return;
  }
  ctx.fillStyle = color;
  ctx.fill(rays);
  dot(r * 0.2 * weight);
}

/** A box of four rules that overlap a little at the corners. */
export function box(ctx, x, y, w, h, color, width, seed) {
  const o = width * 0.6;
  line(ctx, [x - o, y], [x + w + o, y], color, { width, seed });
  line(ctx, [x - o, y + h], [x + w + o, y + h], color, { width, seed: seed + 1 });
  line(ctx, [x, y - o], [x, y + h + o], color, { width, seed: seed + 2 });
  line(ctx, [x + w, y - o], [x + w, y + h + o], color, { width, seed: seed + 3 });
}

/** Whether the visitor asks for less motion. */
export const still = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

const clamp = (t) => Math.min(1, Math.max(0, t));
export const easeOut = (t) => 1 - (1 - clamp(t)) ** 2;
export const easeOutCubic = (t) => 1 - (1 - clamp(t)) ** 3;
export const easeOutBack = (t) => 1 + 2.70158 * (clamp(t) - 1) ** 3 + 1.70158 * (clamp(t) - 1) ** 2;
