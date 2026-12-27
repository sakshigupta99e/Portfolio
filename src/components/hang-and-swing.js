/*
 * Hang and swing: a card carousel where a paper clip lets go of one card and catches the next.
 * No libraries. Nothing moves until the visitor clicks, taps, swipes, drags or presses an arrow key.
 *
 *   <div id="testimonials"><article>…</article><article>…</article></div>
 *   import { hangAndSwing } from './hang-and-swing.js'
 *   const carousel = hangAndSwing(document.querySelector('#testimonials'))
 */

// ===== The feel. Change these four numbers. =====
export const FEEL = {
  duration: 1550, // ms from one card to the next. Higher = calmer
  softStart: 230, // ms the movement takes to build up. Higher = gentler take-off
  jump: 3,        // px the clip rises between cards. Lower = flatter hop
  swing: 0,       // extra tilt as a card is caught. 0 = none, it just straightens up (3.2 is about 2 degrees)
};

const CLIP = 'M10-14V18A10 10 0 0 1-10 18V-20A7.5 7.5 0 0 1 5-20V14A5 5 0 0 1-5 14V-12';
const CLIP_FRONT = 'M-10-13V-20A7.5 7.5 0 0 1 5-20V14A5 5 0 0 1-5 14V-12';
const REST_TILT = [-1.2, 1, -1, 1.2]; // degrees, for cards that are not active
const PIVOT = 0.18;                   // the clip sits 18% in from the card's left edge

const CSS = `
.hs-stage{position:relative;display:grid;justify-items:center;overflow:hidden;padding:60px 0 64px;touch-action:pan-y;cursor:grab;-webkit-user-select:none;user-select:none}
.hs-stage:active{cursor:grabbing}
.hs-stage:focus-visible{outline:3px solid var(--hs-clip,#5b3a68);outline-offset:-3px}
.hs-card{grid-area:1/1;position:relative;z-index:1;width:min(var(--hs-card-width,400px),100% - 96px);box-sizing:border-box;margin:0;transform-origin:18% 0;will-change:transform}
.hs-shadow{position:absolute;inset:0;z-index:-1;border-radius:inherit;box-shadow:0 18px 40px -18px rgba(70,40,80,.5);pointer-events:none}
.hs-clip{position:absolute;left:50%;top:60px;width:1px;height:1px;overflow:visible;pointer-events:none;will-change:transform}
.hs-clip path{fill:none;stroke:var(--hs-clip,#5b3a68);stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round}
.hs-clip.is-back{z-index:0}.hs-clip.is-front{z-index:3}
.hs-controls{display:flex;align-items:center;justify-content:space-between;gap:16px;max-width:1120px;margin:0 auto;padding:12px 24px}
.hs-dots{display:flex;align-items:center}
.hs-dots button{width:26px;height:44px;padding:0;border:0;background:none;display:grid;place-items:center;cursor:pointer}
.hs-dots i{width:15px;height:15px;border:1.5px solid var(--hs-accent,#ae8bb5);border-radius:2px;background:#fff;transition:background-color .2s ease}
.hs-dots .is-done i{background:#dfcfe2}.hs-dots [aria-current=true] i{background:var(--hs-accent,#ae8bb5)}
.hs-status{margin-left:14px;font-variant-numeric:tabular-nums}
.hs-arrows{display:flex;gap:12px}
.hs-arrows button{width:48px;height:48px;border-radius:50%;border:1px solid var(--hs-accent,#ae8bb5);background:#fff;color:var(--hs-clip,#5b3a68);display:grid;place-items:center;cursor:pointer;transition:transform .16s cubic-bezier(.23,1,.32,1)}
.hs-arrows button:active{transform:scale(.97)}
.hs-arrows button:disabled{opacity:.4;cursor:default}
.hs-controls button:focus-visible{outline:3px solid var(--hs-clip,#5b3a68);outline-offset:2px}
@media(prefers-reduced-motion:reduce){.hs-card>*{transition:opacity .2s ease}.hs-dots i,.hs-arrows button{transition:none}}
`;

const clamp01 = (t) => Math.max(0, Math.min(1, t));
const seg = (t, a, b) => clamp01((t - a) / (b - a));
const mix = (a, b, t) => a + (b - a) * t;
const inOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (2 - 2 * t) ** 3 / 2);

function make(tag, className, parent) {
  const e = document.createElement(tag);
  if (className) e.className = className;
  if (parent) parent.append(e);
  return e;
}

export function hangAndSwing(stage, options = {}) {
  if (!stage) throw new Error('hangAndSwing: pass the element that holds the cards');
  if (stage._hangAndSwing) return stage._hangAndSwing;

  const feel = { ...FEEL, ...options.feel };
  const cards = [...stage.children];
  const N = cards.length;
  if (!N) throw new Error('hangAndSwing: the element has no cards in it');
  const label = options.label || 'Testimonials';
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const listeners = new AbortController();
  const on = (el, type, fn, opts) => el.addEventListener(type, fn, { signal: listeners.signal, ...opts });

  if (!document.getElementById('hs-style')) {
    const style = make('style', '', document.head);
    style.id = 'hs-style';
    style.textContent = CSS;
  }

  // ---------- set up ----------
  stage.classList.add('hs-stage');
  stage.tabIndex = 0;
  stage.setAttribute('role', 'group');
  stage.setAttribute('aria-roledescription', 'carousel');
  stage.setAttribute('aria-label', label);
  const content = cards.map((c) => [...c.children]);
  const shadows = cards.map((c) => {
    c.classList.add('hs-card');
    const s = make('i', 'hs-shadow');
    s.setAttribute('aria-hidden', 'true');
    c.prepend(s);
    return s;
  });
  const clipLayer = (cls) => {
    const NS = 'http://www.w3.org/2000/svg';
    const svg = document.createElementNS(NS, 'svg');
    svg.setAttribute('class', `hs-clip ${cls}`);
    svg.setAttribute('aria-hidden', 'true');
    const path = document.createElementNS(NS, 'path');
    path.setAttribute('d', CLIP);
    svg.append(path);
    stage.append(svg);
    return { svg, path };
  };
  const back = clipLayer('is-back');   // the far loop, behind the card
  const front = clipLayer('is-front'); // the near loop, in front of it

  let controls = null, dots = [], status = null;
  let prev = options.prev || null, next = options.next || null;
  if (options.controls !== false) {
    controls = make('div', 'hs-controls');
    const left = make('div', 'hs-dots', controls);
    dots = cards.map((_, i) => {
      const b = make('button', '', left);
      b.type = 'button';
      b.setAttribute('aria-label', `Show card ${i + 1}`);
      make('i', '', b);
      on(b, 'click', () => go(i));
      return b;
    });
    status = make('span', 'hs-status', left);
    status.setAttribute('aria-live', 'polite');
    const right = make('div', 'hs-arrows', controls);
    const arrow = (text, d) => {
      const b = make('button', '', right);
      b.type = 'button';
      b.setAttribute('aria-label', text);
      b.innerHTML = `<svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg>`;
      return b;
    };
    prev = prev || arrow('Previous card', 'M16 9H2m5-5L2 9l5 5');
    next = next || arrow('Next card', 'M2 9h14m-5-5l5 5-5 5');
    stage.after(controls);
  }

  // ---------- state ----------
  let pos = 0, vel = 0, target = 0, softTarget = 0, distance = 1; // pos: 0 = first card, 1 = second…
  let drag = null, raf = 0, last = 0, lastPos = 0, flow = 0, shown = -1;
  let width = 0, step = 0, k = 1;
  const angle = cards.map(() => 0), spin = cards.map(() => 0);
  const pace = () => 5.83 / (Math.max(100, feel.duration - feel.softStart) / 1000);

  function measure() {
    width = cards[0].offsetWidth;
    const W = stage.clientWidth;
    step = width + (W < 700 ? 16 : W < 900 ? 36 : 64);
    k = W < 700 ? 0.8 : 1;
  }

  function announce(i) {
    if (i === shown) return;
    const first = shown < 0;
    shown = i;
    cards.forEach((c, n) => c.toggleAttribute('data-active', n === i));
    dots.forEach((d, n) => {
      d.setAttribute('aria-current', String(n === i));
      d.classList.toggle('is-done', n < i);
    });
    if (status) status.textContent = `${i + 1} of ${N}`;
    if (!first) stage.dispatchEvent(new CustomEvent('cardchange', { detail: { index: i } }));
  }

  // Draws one frame. Returns true once every card has come to rest.
  function draw(dt, snap) {
    const p = Math.max(0, Math.min(N - 1, pos));
    const i = Math.max(0, Math.min(N - 2, Math.floor(p)));
    const t = p - i;
    const speed = dt > 0 ? (pos - lastPos) / dt : 0;
    lastPos = pos;
    flow += (speed - flow) * (1 - Math.exp(-dt * 22));
    if (snap || Math.abs(flow) < 0.002) flow = 0;
    const drop = 14 * k, limit = 1.6 * feel.swing;
    const lean = Math.max(-limit, Math.min(limit, flow * feel.swing * 4.6 / pace()));
    let settled = flow === 0;

    cards.forEach((card, c) => {
      const held = c === i ? 1 - inOut(seg(t, 0.12, 0.5)) : c === i + 1 ? inOut(seg(t, 0.7, 1)) : 0;
      const goal = REST_TILT[c % 4] * (1 - held) - lean * (c === i || c === i + 1 ? 0.66 : 0.2);
      if (reduced.matches) { angle[c] = 0; spin[c] = 0; }
      else if (snap) { angle[c] = goal; spin[c] = 0; }
      else {
        const h = dt / 4;
        for (let n = 0; n < 4; n++) {
          spin[c] += ((goal - angle[c]) * 78 - spin[c] * 11) * h;
          angle[c] += spin[c] * h;
        }
        if (Math.abs(goal - angle[c]) < 0.025 && Math.abs(spin[c]) < 0.12) { angle[c] = goal; spin[c] = 0; }
        else settled = false;
      }
      card.style.transform = `translate(${(c - pos) * step}px, ${drop * (1 - held)}px) rotate(${angle[c]}deg)`;
      shadows[c].style.opacity = held;
      const o = 0.5 + 0.5 * clamp01(1 - Math.abs(c - p));
      content[c].forEach((e) => { e.style.opacity = o; });
    });

    const u = N > 1 ? inOut(seg(t, 0.12, 0.74)) : 0; // the clip's own trip from card i to card i + 1
    const fly = Math.sin(Math.PI * u);
    const clipped = u < 0.004 || u > 0.996;
    const j = Math.min(i + 1, N - 1);
    const x = (i + u - pos) * step - width * (0.5 - PIVOT);
    const y = 3.5 * k + drop * (1 - inOut(seg(t, 0.7, 1))) * u - fly * feel.jump * k;
    const r = mix(angle[i], angle[j], u) + fly * feel.jump * 0.5;
    const tf = `translate(${x}px, ${y}px) rotate(${r}deg) scale(${k * (0.93 - fly * 0.08)})`;
    back.svg.style.transform = front.svg.style.transform = tf;
    back.svg.style.opacity = clipped ? 1 : 0;
    const d = clipped ? CLIP_FRONT : CLIP;
    if (front.d !== d) front.path.setAttribute('d', (front.d = d));
    return settled;
  }

  function frame(now) {
    const dt = Math.max(0, Math.min(0.04, (now - last) / 1000));
    last = now;
    if (drag) softTarget = pos;
    else {
      // The target eases in, then a spring without overshoot follows it. Both can be redirected at any time.
      softTarget = Math.abs(target - softTarget) < 0.0005 ? target
        : softTarget + (target - softTarget) * (1 - Math.exp(-dt * 1000 / Math.max(1, feel.softStart * 0.6)));
      const w = pace() / (1 + 0.3 * Math.max(0, distance - 1)), h = dt / 4;
      for (let n = 0; n < 4; n++) {
        vel += ((softTarget - pos) * w * w - 2 * w * vel) * h;
        pos += vel * h;
      }
      if (Math.abs(target - pos) < 0.0005 && Math.abs(vel) < 0.004) { pos = target; softTarget = target; vel = 0; }
    }
    announce(Math.max(0, Math.min(N - 1, Math.round(pos))));
    const settled = draw(dt, false);
    raf = drag || pos !== target || !settled ? requestAnimationFrame(frame) : 0;
  }

  function wake() {
    if (raf) return;
    last = performance.now();
    raf = requestAnimationFrame(frame);
  }

  function go(i) {
    target = Math.max(0, Math.min(N - 1, i));
    distance = Math.abs(target - pos);
    if (prev) prev.disabled = target === 0;
    if (next) next.disabled = target === N - 1;
    if (reduced.matches) {
      cancelAnimationFrame(raf); raf = 0;
      pos = softTarget = target; vel = 0;
      announce(target); draw(0, true);
    } else if (pos !== target || vel) wake();
  }

  // ---------- input ----------
  if (prev) on(prev, 'click', () => go(target - 1));
  if (next) on(next, 'click', () => go(target + 1));
  on(stage, 'keydown', (e) => {
    const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
    if (d && !e.target.closest('input,textarea,select')) { e.preventDefault(); go(target + d); }
  });
  on(stage, 'focusin', (e) => { // tabbing to a link inside a card brings that card forward
    const c = cards.findIndex((card) => card.contains(e.target));
    if (c >= 0 && c !== target && e.target.matches(':focus-visible')) go(c);
  });

  let suppressClick = false;
  on(stage, 'pointerdown', (e) => {
    suppressClick = false;
    if (drag || e.button) return;
    drag = { id: e.pointerId, x0: e.clientX, p0: pos, x: e.clientX, t: performance.now(), v: 0, moved: false };
  });
  on(window, 'pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const now = performance.now(), dx = e.clientX - drag.x0;
    if (!drag.moved) {
      if (Math.abs(dx) < 6) return;
      drag.moved = true; drag.p0 = pos; drag.x0 = e.clientX; vel = 0;
      stage.setPointerCapture(e.pointerId);
    }
    drag.v = (e.clientX - drag.x) / Math.max(1, now - drag.t);
    drag.x = e.clientX; drag.t = now;
    if (reduced.matches) return;
    const q = drag.p0 - (e.clientX - drag.x0) / step;
    pos = q < 0 ? q * 0.2 : q > N - 1 ? N - 1 + (q - N + 1) * 0.2 : q; // resistance past the ends
    wake();
  });
  const release = (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    const g = drag; drag = null;
    if (!g.moved) return;
    suppressClick = true;
    const flick = Math.abs(g.v) > 0.11 && performance.now() - g.t < 80;
    if (reduced.matches) { const dx = g.x - g.x0; if (Math.abs(dx) > 40) go(target + (dx < 0 ? 1 : -1)); return; }
    vel = flick ? Math.max(-6, Math.min(6, -g.v * 1000 / step)) : 0;
    softTarget = pos;
    go(flick ? (g.v < 0 ? Math.ceil(pos) : Math.floor(pos)) : Math.round(pos));
    wake();
  };
  on(window, 'pointerup', release);
  on(window, 'pointercancel', release);
  on(stage, 'click', (e) => {
    if (suppressClick) { suppressClick = false; e.preventDefault(); e.stopPropagation(); return; }
    const c = cards.findIndex((card) => card.contains(e.target));
    if (c >= 0 && c !== target) { e.preventDefault(); go(c); }
  }, { capture: true });
  on(stage, 'dragstart', (e) => e.preventDefault());
  on(reduced, 'change', () => { measure(); draw(0, true); });

  const resize = new ResizeObserver(() => { measure(); if (!raf) draw(0, true); });
  resize.observe(stage);
  measure();
  target = pos = softTarget = lastPos = Math.max(0, Math.min(N - 1, options.start || 0));
  go(target); announce(target); draw(0, true);

  const api = {
    go, feel,
    next: () => go(target + 1),
    prev: () => go(target - 1),
    get index() { return target; },
    destroy() {
      cancelAnimationFrame(raf); listeners.abort(); resize.disconnect();
      back.svg.remove(); front.svg.remove(); if (controls) controls.remove();
      cards.forEach((c, i) => { shadows[i].remove(); c.classList.remove('hs-card'); c.style.transform = ''; c.removeAttribute('data-active'); content[i].forEach((e) => { e.style.opacity = ''; }); });
      stage.classList.remove('hs-stage');
      ['tabindex', 'role', 'aria-roledescription', 'aria-label'].forEach((a) => stage.removeAttribute(a));
      delete stage._hangAndSwing;
    },
  };
  stage._hangAndSwing = api;
  return api;
}
