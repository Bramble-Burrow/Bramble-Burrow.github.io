// Draws a plate the way the game does (lib/features/board/presentation/
// board_painter.dart, lib/theme/plate_frames.dart): the colored regions, the
// grid and the frame once, and the crosses and stars on a layer above.

import {
  PAPER, INK, INK_SOFT, MISTAKE, TINTS,
  fade, mix, random, noise, fit, line, stroke, hatch, star, box,
  easeOut, easeOutCubic, easeOutBack,
} from './ink.js';

/** Width of the engraved frame on each side. */
export const BAND = 12;
export const EMPTY = 0;
export const CROSS = 1;
export const STAR = 2;

// Tints and shadings too alike to touch (region_styles.dart).
const TINTS_ALIKE = ['1,9', '0,7', '4,9', '2,8', '0,5', '1,4', '5,8'];
const HATCHES_ALIKE = ['1,6', '2,5', '3,9', '4,8'];

/** A tint and a shading for each region, never look-alikes side by side. */
function looks(regions, n) {
  const touching = Array.from({ length: n }, () => new Set());
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      for (const [dr, dc] of [[0, 1], [1, 0], [1, 1], [1, -1]]) {
        if (r + dr >= n || c + dc < 0 || c + dc >= n) continue;
        const a = regions[r * n + c];
        const b = regions[(r + dr) * n + c + dc];
        if (a === b) continue;
        touching[a].add(b);
        touching[b].add(a);
      }
    }
  }
  const assign = (pairs) => {
    const style = Array(n).fill(-1);
    const alike = (a, b) => pairs.includes(`${a},${b}`) || pairs.includes(`${b},${a}`);
    const place = (region) => {
      if (region === n) return true;
      const order = [region, ...Array(10).keys()].filter((s) => !style.includes(s));
      for (const s of order) {
        if ([...touching[region]].some((t) => style[t] >= 0 && alike(style[t], s))) continue;
        style[region] = s;
        if (place(region + 1)) return true;
        style[region] = -1;
      }
      return false;
    };
    return place(0) ? style : style.map((_, i) => i);
  };
  const tints = assign(TINTS_ALIKE);
  const hatches = assign(HATCHES_ALIKE);
  return tints.map((tint, i) => ({ tint: TINTS[tint], hatch: hatches[i] }));
}

/** One region's shading, by pattern number. */
function shade(ctx, area, pattern, cell, tint, r) {
  const ink = mix(tint, INK, 0.6, 0.7);
  const gap = cell / 9.5;
  const w = Math.max(0.6, cell * 0.0095);
  const deg = Math.PI / 180;
  const lines = (angle, g, wave = 0.4) =>
    hatch(ctx, area, ink, { gap: g, angle: angle * deg, width: w, wave, seed: r * 97 + angle + 90 });
  const dot = (x, y, radius) => {
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, 7);
    ctx.fill();
  };
  const dots = (step, radius, density) => {
    const rnd = random(r * 31 + 5);
    ctx.fillStyle = ink;
    for (let y = area.y; y < area.y + area.h; y += step) {
      for (let x = area.x; x < area.x + area.w; x += step) {
        const px = x + (rnd() - 0.5) * step * 0.9;
        const py = y + (rnd() - 0.5) * step * 0.9;
        if (density && rnd() > density(px, py)) continue;
        dot(px, py, radius * (0.8 + rnd() * 0.6));
      }
    }
  };
  switch (pattern) {
    case 0: return lines(-45, gap);
    case 1: return dots(gap * 0.85, w * 0.85);
    case 2: return lines(-62, gap * 1.15, gap * 0.55);
    case 3:
      lines(-30, gap * 1.6);
      return lines(30, gap * 1.6);
    case 4: {
      // Rows of dots set on a slant.
      const rnd = random(r + 1);
      const step = gap * 0.75;
      const reach = Math.max(area.w, area.h);
      const s = Math.SQRT1_2;
      ctx.fillStyle = ink;
      for (let o = -reach; o < reach; o += gap * 1.5) {
        for (let t = -reach; t < reach; t += step) {
          const d = t + rnd() * step * 0.2;
          dot(area.x + area.w / 2 - s * o + s * d, area.y + area.h / 2 + s * o + s * d, w * 0.95);
        }
      }
      return undefined;
    }
    case 5: return lines(-20, gap * 1.15, gap * 0.35);
    case 6:
      return dots(gap * 0.7, w * 0.8, (x, y) =>
        1 - (0.85 * ((x - area.x) / area.w + (y - area.y) / area.h)) / 2);
    case 7: return lines(45, gap);
    case 8: {
      // Short flecks, all leaning one way.
      const rnd = random(r * 53 + 9);
      const step = gap * 1.4;
      const [dx, dy] = [Math.cos(-55 * deg) * step * 0.3, Math.sin(-55 * deg) * step * 0.3];
      let k = 0;
      for (let y = area.y; y < area.y + area.h; y += step * 0.75) {
        const shift = k++ % 2 ? step / 2 : 0;
        for (let x = area.x + shift; x < area.x + area.w; x += step) {
          const px = x + (rnd() - 0.5) * step * 0.3;
          const py = y + (rnd() - 0.5) * step * 0.3;
          line(ctx, [px - dx, py - dy], [px + dx, py + dy], ink,
            { width: w * 1.1, taper: true, seed: k * 1000 + Math.round(x) });
        }
      }
      return undefined;
    }
    default:
      lines(-45, gap * 1.4);
      return lines(45, gap * 1.4);
  }
}

/** The bands of strong color along the inside of a region's borders. */
function bandsOf(regions, n, r, cell) {
  const depth = cell * 0.36;
  const bands = [];
  const outside = (row, col) =>
    row < 0 || col < 0 || row >= n || col >= n || regions[row * n + col] !== r;
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      if (regions[row * n + col] !== r) continue;
      const [x, y] = [col * cell, row * cell];
      const sides = [
        [outside(row - 1, col), [x, y], [1, 0], [0, 1], r * 4 + row * 40],
        [outside(row + 1, col), [x, y + cell], [1, 0], [0, -1], r * 4 + 1 + row * 40],
        [outside(row, col - 1), [x, y], [0, 1], [1, 0], r * 4 + 2 + col * 40],
        [outside(row, col + 1), [x + cell, y], [0, 1], [-1, 0], r * 4 + 3 + col * 40],
      ];
      for (const [open, a, dir, inward, seed] of sides) {
        if (!open) continue;
        const shape = new Path2D();
        shape.moveTo(a[0], a[1]);
        shape.lineTo(a[0] + dir[0] * cell, a[1] + dir[1] * cell);
        for (let i = 12; i >= 0; i--) {
          const qx = a[0] + (dir[0] * cell * i) / 12;
          const qy = a[1] + (dir[1] * cell * i) / 12;
          const reach = depth * (0.78 + 0.3 * noise(seed, ((qx + qy) / cell) * 2.2));
          shape.lineTo(qx + inward[0] * reach, qy + inward[1] * reach);
        }
        shape.closePath();
        const gradient = (ctx, edge, inner) => {
          const g = ctx.createLinearGradient(
            a[0], a[1], a[0] + inward[0] * depth, a[1] + inward[1] * depth);
          g.addColorStop(0, edge);
          g.addColorStop(1, inner);
          return g;
        };
        bands.push({ shape, gradient });
      }
    }
  }
  return bands;
}

/** Draws the plate itself into `canvas`, `side` CSS pixels wide with its frame. */
export function drawPlate(canvas, regions, n, side) {
  const ctx = fit(canvas, side, side);
  const size = side - BAND * 2;
  const cell = size / n;
  drawFrame(ctx, side, n);
  ctx.save();
  ctx.translate(BAND, BAND);
  ctx.beginPath();
  ctx.rect(0, 0, size, size);
  ctx.clip();
  ctx.fillStyle = PAPER;
  ctx.fillRect(0, 0, size, size);

  const style = looks(regions, n);
  const layer = document.createElement('canvas');
  const mask = document.createElement('canvas');
  for (let r = 0; r < n; r++) {
    const cells = regions.flatMap((v, i) => (v === r ? [i] : []));
    const cols = cells.map((i) => i % n);
    const rows = cells.map((i) => Math.floor(i / n));
    const area = { x: Math.min(...cols) * cell, y: Math.min(...rows) * cell };
    area.w = (Math.max(...cols) + 1) * cell - area.x;
    area.h = (Math.max(...rows) + 1) * cell - area.y;
    const shape = new Path2D();
    for (const i of cells) shape.rect((i % n) * cell, Math.floor(i / n) * cell, cell, cell);
    const { tint, hatch: pattern } = style[r];
    const bands = bandsOf(regions, n, r, cell);

    ctx.save();
    ctx.clip(shape);
    ctx.fillStyle = fade(tint, 0.24);
    ctx.fillRect(area.x, area.y, area.w, area.h);
    for (const b of bands) {
      ctx.fillStyle = b.gradient(ctx, fade(tint, 0.55), fade(tint, 0.19));
      ctx.fill(b.shape);
    }
    // The shading: strong in the bands, light in the middle.
    const m = fit(mask, size, size);
    m.fillStyle = 'rgba(0,0,0,.42)';
    m.fillRect(0, 0, size, size);
    for (const b of bands) {
      m.fillStyle = b.gradient(m, '#000', 'rgba(0,0,0,0)');
      m.fill(b.shape);
    }
    const l = fit(layer, size, size);
    shade(l, area, pattern, cell, tint, r);
    l.globalCompositeOperation = 'destination-in';
    l.drawImage(mask, 0, 0, size, size);
    ctx.drawImage(layer, 0, 0, size, size);
    ctx.restore();
  }

  // Cell lines: short ink dashes.
  const dash = Math.max(3, cell / 13);
  ctx.strokeStyle = fade(INK, 0.62);
  ctx.lineWidth = Math.max(1, cell * 0.018);
  ctx.lineCap = 'round';
  ctx.setLineDash([dash, dash]);
  ctx.lineDashOffset = -dash / 2;
  ctx.beginPath();
  for (let i = 1; i < n; i++) {
    ctx.moveTo(i * cell, 0);
    ctx.lineTo(i * cell, size);
    ctx.moveTo(0, i * cell);
    ctx.lineTo(size, i * cell);
  }
  ctx.stroke();
  ctx.setLineDash([]);

  // Region borders.
  const bw = Math.max(2, cell * 0.036);
  let seed = 11;
  for (let row = 0; row < n; row++) {
    for (let col = 0; col < n; col++) {
      const here = regions[row * n + col];
      const [x, y] = [(col + 1) * cell, (row + 1) * cell];
      if (col + 1 < n && regions[row * n + col + 1] !== here) {
        line(ctx, [x, row * cell - bw / 2], [x, y + bw / 2], INK,
          { width: bw, wobble: 0.45, seed: seed++ });
      }
      if (row + 1 < n && regions[(row + 1) * n + col] !== here) {
        line(ctx, [col * cell - bw / 2, y], [x + bw / 2, y], INK,
          { width: bw, wobble: 0.45, seed: seed++ });
      }
    }
  }
  const e = bw * 0.7;
  box(ctx, e, e, size - e * 2, size - e * 2, INK, bw * 1.4, seed);
  ctx.restore();
}

/** The frame, after the borders of Bode's plates. */
export function drawFrame(ctx, side, n) {
  const size = side - BAND * 2;
  const step = size / n;
  box(ctx, 1.7, 1.7, side - 3.4, side - 3.4, INK, 3.2, n);
  box(ctx, 4.6, 4.6, side - 9.2, side - 9.2, INK, 0.5, n + 5);
  const s = BAND - 5.2;
  box(ctx, s, s, side - s * 2, side - s * 2, INK, 0.45, n + 9);
  const bar = fade(INK, 0.85);
  const far = side - BAND;
  for (let i = 0; i < n; i++) {
    const from = BAND + (i + 0.5) * step;
    const to = BAND + (i + 1) * step;
    const o = { width: 3, wobble: 0.25, round: false };
    line(ctx, [from, BAND - 6.7], [to, BAND - 6.7], bar, { ...o, seed: i + 1 });
    line(ctx, [from, far + 6.7], [to, far + 6.7], bar, { ...o, seed: i + 21 });
    line(ctx, [BAND - 6.7, from], [BAND - 6.7, to], bar, { ...o, seed: i + 41 });
    line(ctx, [far + 6.7, from], [far + 6.7, to], bar, { ...o, seed: i + 61 });
  }
  ctx.strokeStyle = bar;
  ctx.lineWidth = 0.5;
  ctx.beginPath();
  for (let i = 1; i < n * 4; i++) {
    const at = BAND + (i * step) / 4;
    const len = i % 4 === 0 ? 5.2 : i % 2 === 0 ? 3.4 : 2;
    ctx.moveTo(at, BAND); ctx.lineTo(at, BAND - len);
    ctx.moveTo(at, far); ctx.lineTo(at, far + len);
    ctx.moveTo(BAND, at); ctx.lineTo(BAND - len, at);
    ctx.moveTo(far, at); ctx.lineTo(far + len, at);
  }
  ctx.stroke();
}

function crossStroke(ctx, cell, seed, which, color, scale = 1) {
  const d = cell * 0.17;
  const ends = which === 0 ? [[-d, -d], [d, d * 1.05]] : [[-d * 0.95, d], [d, -d]];
  line(ctx, ends[0], ends[1], color, {
    width: Math.max(1.6, cell * 0.042) * scale, taper: true, seed: which ? seed + 7 : seed,
  });
}

/** A cross being inked, `t` from 0 to 1: one stroke, a lift, then the other. */
function crossInking(ctx, cell, seed, t) {
  const wet = 1 - easeOut(t);
  for (const which of [0, 1]) {
    const k = easeOutCubic(which ? (t - 0.55) / 0.45 : t / 0.45);
    if (k <= 0) continue;
    const d = cell * 0.2;
    ctx.save();
    ctx.beginPath();
    // Both strokes run left to right, so the ink shows up to the nib.
    ctx.rect(-d, -d, d * 2 * k, d * 2);
    ctx.clip();
    crossStroke(ctx, cell, seed, which, mix(INK_SOFT, INK, wet), 1 + 0.35 * wet);
    ctx.restore();
  }
}

/**
 * Draws the marks over the plate. `view` holds: marks, mistakes (Set),
 * targets and area (Sets, for a hint), sweep (the hint rings, 0 to 1),
 * appear and vanish (Maps of cell to progress), trace and traced (the line
 * through a finished plate's stars), and focus (a cell, or null).
 */
export function drawMarks(ctx, n, side, view) {
  const cell = (side - BAND * 2) / n;
  ctx.clearRect(0, 0, side, side);
  ctx.save();
  ctx.translate(BAND, BAND);
  const centre = (i) => [((i % n) + 0.5) * cell, (Math.floor(i / n) + 0.5) * cell];

  ctx.fillStyle = fade(INK, 0.14);
  for (const i of view.area) {
    ctx.fillRect((i % n) * cell, Math.floor(i / n) * cell, cell, cell);
  }

  if (view.trace.length > 1 && view.traced > 0) {
    const points = view.trace.map(centre);
    const lengths = points.slice(1).map((p, i) => Math.hypot(p[0] - points[i][0], p[1] - points[i][1]));
    let left = lengths.reduce((a, b) => a + b, 0) * view.traced;
    ctx.strokeStyle = fade(INK, 0.75);
    ctx.lineWidth = Math.max(1.2, cell * 0.022);
    ctx.lineCap = ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(...points[0]);
    for (let i = 0; i < lengths.length && left > 0; i++) {
      const f = Math.min(1, left / lengths[i]);
      ctx.lineTo(
        points[i][0] + (points[i + 1][0] - points[i][0]) * f,
        points[i][1] + (points[i + 1][1] - points[i][1]) * f);
      left -= lengths[i];
    }
    ctx.stroke();
  }

  for (let i = 0; i < n * n; i++) {
    const [x, y] = centre(i);
    const [row, col] = [Math.floor(i / n), i % n];
    if (view.targets.has(i)) {
      ctx.strokeStyle = INK;
      ctx.lineWidth = Math.max(2, cell * 0.06);
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.arc(x, y, cell * 0.42, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * view.sweep);
      ctx.stroke();
    }
    const t = view.appear.get(i) ?? 1;
    const gone = view.vanish.get(i);
    const seed = (row * 31 + col) % 12;
    ctx.save();
    ctx.translate(x, y);
    if (view.mistakes.has(i)) {
      const k = 0.7 + 0.3 * easeOut(t);
      ctx.translate(Math.sin(t * Math.PI * 5) * (1 - t) * cell * 0.07, 0);
      ctx.scale(k, k);
      star(ctx, 0, 0, cell * 0.36, MISTAKE, { hollow: true, paper: PAPER });
      line(ctx, [-cell * 0.3, cell * 0.3], [cell * 0.3, -cell * 0.3], MISTAKE,
        { width: Math.max(1.6, cell * 0.04), taper: true });
    } else if (view.marks[i] === CROSS) {
      if (t < 1) crossInking(ctx, cell, seed, t);
      else for (const which of [0, 1]) crossStroke(ctx, cell, seed, which, INK_SOFT);
    } else if (view.marks[i] === STAR) {
      if (t < 1) {
        const spread = easeOut(t);
        ctx.strokeStyle = fade(INK, 0.28 * (1 - spread));
        ctx.lineWidth = cell * 0.05 * (1 - spread) + 0.5;
        ctx.beginPath();
        ctx.arc(0, 0, cell * (0.12 + 0.34 * spread), 0, 7);
        ctx.stroke();
        const k = 0.35 + 0.65 * easeOutBack(t);
        ctx.scale(k, k);
      }
      star(ctx, 0, 0, cell * 0.4, INK, { seed: (row * 17 + col) % 12, weight: 1.25, paper: PAPER });
    } else if (gone !== undefined) {
      // A cross being scraped off.
      ctx.globalAlpha = 1 - gone;
      ctx.translate(cell * 0.03 * easeOut(gone), 0);
      for (const which of [0, 1]) crossStroke(ctx, cell, seed, which, INK_SOFT);
    }
    ctx.restore();
  }

  if (view.focus !== null) {
    const pad = 3;
    ctx.strokeStyle = INK;
    ctx.lineWidth = 2;
    ctx.strokeRect((view.focus % n) * cell + pad, Math.floor(view.focus / n) * cell + pad,
      cell - pad * 2, cell - pad * 2);
  }
  ctx.restore();
}

/** One of the three moons: a shaded crescent, or its dotted outline once spent. */
export function drawMoon(canvas, full, size = 22) {
  const ctx = fit(canvas, size, size);
  const r = size * 0.46;
  const c = size / 2;
  const [bx, by, br] = [c + r * 0.55, c - r * 0.2, r * 0.86];
  // The crescent: the disc's edge outside the second circle, then the second
  // circle's edge inside the disc.
  const d = Math.hypot(bx - c, by - c);
  const toward = Math.atan2(by - c, bx - c);
  const half = Math.acos((r * r + d * d - br * br) / (2 * r * d));
  const inner = Math.acos((br * br + d * d - r * r) / (2 * br * d));
  const points = [];
  for (let i = 0; i <= 40; i++) {
    const a = toward + half + ((Math.PI * 2 - half * 2) * i) / 40;
    points.push([c + Math.cos(a) * r, c + Math.sin(a) * r]);
  }
  for (let i = 0; i <= 24; i++) {
    const a = toward + Math.PI + inner - (inner * 2 * i) / 24;
    points.push([bx + Math.cos(a) * br, by + Math.sin(a) * br]);
  }
  if (!full) {
    ctx.fillStyle = INK_SOFT;
    let since = 3.2;
    points.forEach((p, i) => {
      if (i) since += Math.hypot(p[0] - points[i - 1][0], p[1] - points[i - 1][1]);
      if (since < 3.2) return;
      since = 0;
      ctx.beginPath();
      ctx.arc(p[0], p[1], 0.75, 0, 7);
      ctx.fill();
    });
    return;
  }
  ctx.save();
  ctx.beginPath();
  points.forEach((p, i) => (i ? ctx.lineTo(...p) : ctx.moveTo(...p)));
  ctx.clip();
  hatch(ctx, { x: 0, y: 0, w: size, h: size }, INK,
    { gap: size / 9, angle: -0.5, width: size / 22, wave: 0.2, seed: 3 });
  ctx.restore();
  stroke(ctx, [...points, points[0]], INK, { width: size / 13, wobble: 0.2, seed: 4 });
}
