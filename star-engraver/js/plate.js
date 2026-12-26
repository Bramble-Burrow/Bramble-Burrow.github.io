// Tonight's plate: the game's rules and state
// (lib/features/board/presentation/board_controller.dart) on a web page.

import { BAND, EMPTY, CROSS, STAR, drawPlate, drawMarks, drawMoon } from './board.js';
import { fit, still } from './ink.js';
import * as sound from './sound.js';

const KEY = 'star-engraver-tonight';
const MOONS = 3;
const HINTS = 3;
const QUICK = 300;
const HOLD = 500;

const NOTES = [
  "If a region sits entirely in one row, that row's star is in it. Cross out the rest of the row.",
  "If a region sits entirely in one column, that column's star is in it. Cross out the rest of the column.",
  "Stars can't touch, so a 2 × 2 square never has more than one.",
  "If two regions sit entirely in the same two rows, both rows' stars are in them. Cross out the rest of those rows.",
  'If a star in a cell would leave some row, column or region no room for its own, cross that cell out.',
  'When a row, column or region has one open cell left, its star goes there.',
  "If every open cell in a region touches the same cell outside it, cross that cell out. The region's star will touch it no matter what.",
  'Small regions run out of room first. Good place to start.',
];

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July',
  'August', 'September', 'October', 'November', 'December'];

const two = (n) => String(n).padStart(2, '0');
export const dayKey = (d) => `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
export const dayLabel = (d) => `${MONTHS[d.getMonth()]} ${d.getDate()}`;

/** Which plate of the pack belongs to `date`: the same one as in the game. */
function plateFor(plates, date) {
  const days = Math.round((Date.UTC(date.getFullYear(), date.getMonth(), date.getDate())
    - Date.UTC(2026, 0, 1)) / 86400000);
  const rows = plates[((days % plates.length) + plates.length) % plates.length].split('/');
  const letters = [];
  const regions = [...rows.join('')].map((ch) => {
    if (!letters.includes(ch)) letters.push(ch);
    return letters.indexOf(ch);
  });
  return { n: rows.length, regions };
}

/** The plate's one answer, as a set of cells. */
function solve(regions, n) {
  const cols = [];
  const place = (row) => {
    if (row === n) return true;
    for (let c = 0; c < n; c++) {
      const free = cols.every((k, r) =>
        k !== c && regions[r * n + k] !== regions[row * n + c]
        && (r !== row - 1 || Math.abs(k - c) > 1));
      if (!free) continue;
      cols.push(c);
      if (place(row + 1)) return true;
      cols.pop();
    }
    return false;
  };
  place(0);
  return new Set(cols.map((c, r) => r * n + c));
}

const count = (n, one, many) => `${n} ${n === 1 ? one : many}`;

export class Plate {
  constructor(root, plates, date) {
    this.root = root;
    this.day = dayKey(date);
    Object.assign(this, plateFor(plates, date));
    this.solution = solve(this.regions, this.n);
    this.$ = (name) => root.querySelector(`[data-${name}]`);
    this.board = this.$('board');
    this.appear = new Map();
    this.vanish = new Map();
    this.focus = null;
    this.fresh();
    this.restore();
    this.traced = this.status === 'won' ? 1 : 0;
    this.sweep = 1;
    this.buildCells();
    this.listen();
    new ResizeObserver(() => this.layout()).observe(this.board);
    this.layout();
    this.update();
  }

  fresh() {
    Object.assign(this, {
      marks: Array(this.n * this.n).fill(EMPTY),
      mistakes: new Set(),
      moons: MOONS,
      hintsUsed: 0,
      status: 'playing',
      tune: [],
      order: [],
      before: null,
      hint: null,
      wrong: false,
    });
  }

  get untouched() {
    return this.moons === MOONS && this.hintsUsed === 0 && this.marks.every((m) => m === EMPTY);
  }

  save() {
    const { day, marks, moons, hintsUsed, status, order } = this;
    try {
      localStorage.setItem(KEY, JSON.stringify(
        { day, marks, moons, hintsUsed, status, order, mistakes: [...this.mistakes] }));
    } catch { /* The plate lasts as long as the page. */ }
  }

  restore() {
    let s = null;
    try {
      s = JSON.parse(localStorage.getItem(KEY));
    } catch { /* Nothing kept. */ }
    if (s?.day !== this.day || s.marks?.length !== this.n * this.n) return;
    const right = s.marks.every((m, i) => m !== STAR || this.solution.has(i));
    if (!right || !Array.isArray(s.order) || !Array.isArray(s.mistakes)) return;
    Object.assign(this, {
      marks: s.marks, moons: s.moons, hintsUsed: s.hintsUsed, status: s.status,
      order: s.order, mistakes: new Set(s.mistakes),
    });
  }

  // Moves.

  /** One tap inks or scrapes off a cross; a second quick one engraves a star. */
  tap(i) {
    if (this.status !== 'playing') return;
    if (this.mistakes.has(i) || this.marks[i] === STAR) {
      this.last = null;
      return;
    }
    const now = performance.now();
    if (this.last?.cell === i && now - this.last.at <= QUICK) {
      this.last = null;
      this.engrave(i);
      return;
    }
    this.last = { cell: i, at: now };
    this.change([i], this.marks[i] === EMPTY ? CROSS : EMPTY);
  }

  /**
   * Sets every cell of `cells` to a cross or to empty, as one move. Undo goes
   * back to `was`, the marks before the move began.
   */
  change(cells, to, was = [...this.marks]) {
    const free = cells.filter((i) =>
      this.marks[i] !== STAR && !this.mistakes.has(i) && this.marks[i] !== to);
    this.hint = null;
    this.wrong = false;
    if (free.length) {
      this.before = was;
      for (const i of free) {
        this.marks[i] = to;
        if (to === CROSS) this.animate(this.appear, i, 190);
        else this.animate(this.vanish, i, 200);
      }
      sound.penStroke();
    }
    this.update();
  }

  engrave(i) {
    if (this.status !== 'playing' || this.marks[i] === STAR || this.mistakes.has(i)) return;
    this.before = null;
    this.hint = null;
    if (!this.solution.has(i)) {
      this.marks[i] = CROSS;
      this.mistakes.add(i);
      this.moons--;
      this.wrong = true;
      this.animate(this.appear, i, 480);
      sound.wrongNote();
      if (this.moons === 0) this.status = 'lost';
      this.update();
      return;
    }
    this.wrong = false;
    this.marks[i] = STAR;
    this.order.push(i);
    this.animate(this.appear, i, 420);
    sound.starNote(Math.floor(i / this.n));
    if (this.order.length === this.n) {
      this.status = 'won';
      sound.closingChord();
      this.run((t) => { this.traced = t; }, 1500, 350);
    }
    this.update();
  }

  undo() {
    if (!this.before) return;
    const was = this.before;
    this.before = null;
    this.hint = null;
    this.wrong = false;
    this.marks.forEach((m, i) => {
      if (m === was[i]) return;
      this.animate(was[i] === CROSS ? this.appear : this.vanish, i, 200);
    });
    this.marks = was;
    this.update();
  }

  startOver() {
    this.marks.fill(EMPTY);
    this.mistakes.clear();
    this.order = [];
    this.before = this.hint = null;
    this.wrong = false;
    this.appear.clear();
    this.vanish.clear();
    this.update();
  }

  tryAgain() {
    this.fresh();
    this.traced = 0;
    this.update();
  }

  askHint() {
    if (this.hintsUsed >= HINTS || this.hint) return;
    const { n, regions, marks } = this;
    const hint = JSON.parse(window.starEngraverHint(JSON.stringify(
      { size: n, regions, solution: [...this.solution], marks })));
    if (!hint) return;
    this.hintsUsed++;
    this.hint = hint;
    this.wrong = false;
    this.run((t) => { this.sweep = t; }, 380);
    this.update();
    this.$('show').focus({ preventScroll: true });
  }

  takeHint() {
    const { hint } = this;
    if (!hint) return;
    if (hint.star !== null) this.engrave(hint.star);
    else if (hint.markX.length) this.change(hint.markX, CROSS);
    else this.change(hint.clearX, EMPTY);
    this.board.focus({ preventScroll: true });
  }

  // Drawing.

  animate(map, i, ms) {
    this.appear.delete(i);
    this.vanish.delete(i);
    if (still()) return;
    map.set(i, 0);
    this.run((t) => (t < 1 ? map.set(i, t) : map.delete(i)), ms);
  }

  /** Calls `step` from 0 to 1 over `ms`, drawing the marks after each. */
  run(step, ms, delay = 0) {
    if (still()) {
      step(1);
      this.paint();
      return;
    }
    step(0);
    const begun = performance.now() + delay;
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - begun) / ms));
      step(t);
      this.paint();
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  }

  layout() {
    const side = Math.floor(this.board.clientWidth);
    if (!side || side === this.side) return;
    this.side = side;
    drawPlate(this.$('ground'), this.regions, this.n, side);
    this.ctx = fit(this.$('marks'), side, side);
    this.draw();
  }

  /** Draws the marks at the next frame, once however many marks are moving. */
  paint() {
    this.painting ??= requestAnimationFrame(() => {
      this.painting = null;
      this.draw();
    });
  }

  draw() {
    if (!this.ctx) return;
    drawMarks(this.ctx, this.n, this.side, {
      marks: this.marks,
      mistakes: this.mistakes,
      targets: new Set(this.hint?.targets),
      area: new Set(this.hint?.area),
      sweep: this.sweep,
      appear: this.appear,
      vanish: this.vanish,
      trace: this.status === 'won' ? this.order : [],
      traced: this.traced,
      focus: this.focus,
    });
  }

  /** Puts the state on the page: counts, message, buttons, labels. */
  update() {
    const { n, status, moons } = this;
    const left = HINTS - this.hintsUsed;
    const stars = this.order.length;
    this.save();
    this.paint();

    this.$('moons').setAttribute('aria-label', `Moons: ${moons} of ${MOONS}`);
    this.$('moons').querySelectorAll('canvas').forEach((c, i) => drawMoon(c, i < moons));
    this.$('stars').textContent = stars ? `Stars ${stars} of ${n}` : `${n} stars to engrave`;

    const panels = { won: 'won', lost: 'lost', playing: this.hint ? 'hint' : 'note' };
    for (const name of ['won', 'lost', 'hint', 'note']) this.$(name).hidden = name !== panels[status];
    const seed = [...`daily-${this.day}`].reduce((s, ch) => (s * 31 + ch.charCodeAt(0)) & 0x7fffffff, 0);
    this.$('note-head').hidden = this.wrong;
    this.$('note-text').textContent = this.wrong
      ? `That star doesn't go there. ${count(moons, 'moon', 'moons')} left.`
      : NOTES[seed % NOTES.length];
    this.$('note').classList.toggle('wrong', this.wrong);
    if (this.hint) {
      this.$('hint-text').textContent = this.hint.text;
      this.$('show').hidden = !this.hint.targets.length;
    }
    const used = this.hintsUsed ? `, ${count(this.hintsUsed, 'hint', 'hints')}` : '';
    this.$('won-text').textContent = `${count(moons, 'moon', 'moons')} left${used}`;
    this.$('won-next').textContent = this.late ? 'Refresh for the next plate.' : 'Next plate at midnight.';

    this.$('controls').hidden = status !== 'playing';
    this.$('ask').disabled = left <= 0 || !!this.hint;
    this.$('ask-label').textContent = left > 0 ? `Hint, ${left} left` : 'No hints left';
    this.$('undo').disabled = !this.before;
    this.$('scrape').disabled = !this.marks.some((m, i) => m === CROSS && !this.mistakes.has(i));
    this.$('over').disabled = this.marks.every((m) => m === EMPTY);

    this.cells.forEach((cell, i) => {
      const mark = this.mistakes.has(i) ? 'ruled out, a star here cost a moon'
        : ['empty', 'cross', 'star'][this.marks[i]];
      const hinted = this.hint?.targets.includes(i) ? 'hint, ' : '';
      cell.setAttribute('aria-label',
        `Row ${Math.floor(i / n) + 1}, column ${(i % n) + 1}, region ${this.regions[i] + 1}, ${hinted}${mark}`);
    });
  }

  // Touch, mouse and keys.

  buildCells() {
    const grid = this.$('cells');
    grid.style.setProperty('--n', this.n);
    grid.replaceChildren();
    this.cells = [];
    for (let r = 0; r < this.n; r++) {
      const row = document.createElement('div');
      row.setAttribute('role', 'row');
      for (let c = 0; c < this.n; c++) {
        const cell = document.createElement('button');
        cell.type = 'button';
        cell.setAttribute('role', 'gridcell');
        cell.tabIndex = r + c ? -1 : 0;
        this.cells.push(cell);
        row.append(cell);
      }
      grid.append(row);
    }
  }

  /** The cell under a pointer; with `inner`, only when well inside it. */
  cellAt(event, inner = 1) {
    const box = this.board.getBoundingClientRect();
    const size = (box.width - BAND * 2) / this.n;
    return this.cellOf(event.clientX - box.left - BAND, event.clientY - box.top - BAND, size, inner);
  }

  cellOf(x, y, size, inner) {
    const [c, r] = [Math.floor(x / size), Math.floor(y / size)];
    if (r < 0 || c < 0 || r >= this.n || c >= this.n) return null;
    const margin = (size * (1 - inner)) / 2;
    const [dx, dy] = [x - c * size, y - r * size];
    if (Math.min(dx, dy) < margin || Math.max(dx, dy) > size - margin) return null;
    return r * this.n + c;
  }

  listen() {
    const { board } = this;
    let drag = null;
    const end = () => {
      clearTimeout(drag?.hold);
      drag = null;
    };

    board.addEventListener('pointerdown', (e) => {
      sound.wake();
      this.touchedAt = performance.now();
      if (e.button !== 0 || drag || this.status !== 'playing') return;
      const cell = this.cellAt(e);
      if (cell === null) return;
      board.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, cell, start: cell, x: e.clientX, y: e.clientY, moved: false };
      drag.to = this.marks[cell] === CROSS && !this.mistakes.has(cell) ? EMPTY : CROSS;
      drag.hold = setTimeout(() => {
        // Pressing and holding a cell engraves a star too.
        this.last = null;
        drag.done = true;
        this.engrave(cell);
      }, HOLD);
    });

    board.addEventListener('pointermove', (e) => {
      if (!drag || drag.id !== e.pointerId || drag.done) return;
      // Walk the line since the last reading, so a quick flick misses no cell.
      const box = board.getBoundingClientRect();
      const size = (box.width - BAND * 2) / this.n;
      const steps = Math.max(1, Math.ceil(Math.hypot(e.clientX - drag.x, e.clientY - drag.y) / (size / 6)));
      for (let k = 1; k <= steps; k++) {
        const x = drag.x + ((e.clientX - drag.x) * k) / steps - box.left - BAND;
        const y = drag.y + ((e.clientY - drag.y) * k) / steps - box.top - BAND;
        const cell = this.cellOf(x, y, size, 0.65);
        if (cell === null || cell === drag.cell) continue;
        clearTimeout(drag.hold);
        const first = !drag.moved;
        drag.moved = true;
        drag.cell = cell;
        this.last = null;
        if (first) drag.was = [...this.marks];
        this.change(first ? [drag.start, cell] : [cell], drag.to, drag.was);
      }
      drag.x = e.clientX;
      drag.y = e.clientY;
    });

    board.addEventListener('pointerup', (e) => {
      // Phones let sound start when a finger lifts, not when it lands.
      sound.wake();
      this.touchedAt = performance.now();
      if (!drag || drag.id !== e.pointerId) return;
      const { moved, done, start } = drag;
      end();
      if (!moved && !done && this.cellAt(e) === start) this.tap(start);
    });
    board.addEventListener('pointercancel', end);
    board.addEventListener('contextmenu', (e) => e.preventDefault());

    const grid = this.$('cells');
    grid.addEventListener('click', (e) => {
      // Keys and screen readers; a finger or mouse was dealt with above.
      const i = this.cells.indexOf(e.target.closest('button'));
      if (i < 0 || performance.now() - (this.touchedAt ?? -1e4) < 700) return;
      sound.wake();
      this.tap(i);
    });
    grid.addEventListener('keydown', (e) => {
      const i = this.cells.indexOf(e.target);
      if (i < 0 || e.ctrlKey || e.metaKey || e.altKey) return;
      const { n } = this;
      if (e.repeat && (e.key === 'Enter' || e.key === ' ')) {
        // A held key would count as quick taps and engrave a star.
        e.preventDefault();
        return;
      }
      if (e.key.toLowerCase() === 's') {
        sound.wake();
        this.engrave(i);
        return;
      }
      const to = {
        ArrowLeft: i % n ? i - 1 : i,
        ArrowRight: i % n < n - 1 ? i + 1 : i,
        ArrowUp: i >= n ? i - n : i,
        ArrowDown: i < n * (n - 1) ? i + n : i,
        Home: i - (i % n),
        End: i - (i % n) + n - 1,
      }[e.key];
      if (to === undefined) return;
      e.preventDefault();
      this.cells[i].tabIndex = -1;
      this.cells[to].tabIndex = 0;
      this.cells[to].focus();
    });
    // The ink box round a cell shows for keys only.
    grid.addEventListener('focusin', (e) => {
      const i = this.cells.indexOf(e.target);
      this.focus = e.target.matches(':focus-visible') ? i : null;
      this.paint();
    });
    grid.addEventListener('focusout', () => {
      this.focus = null;
      this.paint();
    });

    const on = (name, run) => this.$(name).addEventListener('click', () => {
      sound.wake();
      run();
    });
    on('ask', () => this.askHint());
    on('show', () => this.takeHint());
    on('got', () => {
      this.hint = null;
      this.update();
      this.board.focus({ preventScroll: true });
    });
    on('undo', () => this.undo());
    on('scrape', () => this.change(this.marks.flatMap((m, i) => (m === CROSS ? [i] : [])), EMPTY));
    on('over', () => this.startOver());
    on('again', () => this.tryAgain());
    on('tune', () => sound.playTune(this.order.map((i) => Math.floor(i / this.n))));

    const toggle = this.$('sound');
    const label = () => {
      toggle.textContent = sound.soundOn() ? 'Sound is on' : 'Sound is off';
      this.$('tune').hidden = !sound.soundOn();
    };
    toggle.addEventListener('click', () => {
      sound.setSound(!sound.soundOn());
      sound.wake();
      label();
    });
    label();
  }
}
