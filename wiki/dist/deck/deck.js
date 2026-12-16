/* ═══════════════════════════════════════════════════════════
   DECK.JS — Web Components + Navigation
   ───────────────────────────────────────────────────────────
   Components (all add class="slide" to themselves):
     <slide-cover>      <slide-agenda>     <slide-section>
     <slide-list>       <slide-split>      <slide-statement>
     <slide-3col>       <slide-flow>       <slide-manifesto>
     <slide-burst>      <slide-closing>
   ───────────────────────────────────────────────────────────
   Usage in HTML:
     <script src="deck.js" defer></script>
   Navigation injected automatically if .deck exists.
═══════════════════════════════════════════════════════════ */

'use strict';

/* Resolve this script's own URL so bundled assets (logo/) load
   correctly from any page that includes deck.js — deck/*.html and
   deck/templates/*.html alike. */
const _dkScriptSrc = (document.currentScript && document.currentScript.src)
  || ([...document.querySelectorAll('script[src]')].map(s => s.getAttribute('src')))
       .filter(u => u && /(^|\/)deck\.js$/.test(u)).pop()
  || location.href;
const assetUrl = p => new URL(p, new URL(_dkScriptSrc, location.href)).href;

/* ── Animated Bayer dithering ────────────────────────────────
   A cosine wave sweeps diagonally across the slide via rAF.
   Canvas renders at 240×135 (1/8 deck res); CSS pixelated
   scaling gives the characteristic chunky-pixel look.

   opts.dark   (bool)   true = white dots, false = dark dots
   opts.angle  (deg)    sweep direction (default 225°)
   opts.peak   (0–1)    max density at the wave crest (0.6)
   opts.speed  (n)      full-cycle duration in ms (default 14000)
   opts.alpha  (0–255)  per-dot opacity (default: auto)

   Returns a cancel() function to stop the loop.
─────────────────────────────────────────────────────────── */
const BAYER_8 = [
   0, 32,  8, 40,  2, 34, 10, 42,
  48, 16, 56, 24, 50, 18, 58, 26,
  12, 44,  4, 36, 14, 46,  6, 38,
  60, 28, 52, 20, 62, 30, 54, 22,
   3, 35, 11, 43,  1, 33,  9, 41,
  51, 19, 59, 27, 49, 17, 57, 25,
  15, 47,  7, 39, 13, 45,  5, 37,
  63, 31, 55, 23, 61, 29, 53, 21
];

/* ── Read config (deck.config.js loaded before this file) ───── */
const _cfg = window.DECK_CONFIG ?? {};
const _tc  = _cfg.transition ?? {};
const _dc  = _cfg.dither     ?? {};

function startDitherAnimation(canvas, opts = {}) {
  const dark     = opts.dark  !== false;
  const angle    = ((opts.angle ?? _dc.angle  ?? 225)) * Math.PI / 180;
  const peak     = opts.peak  ?? _dc.peak     ?? 0.45;
  const cyclems  = opts.speed ?? _dc.speed    ?? 14000;
  const alpha    = opts.alpha ?? (dark ? (_dc.alphaDark ?? 10) : (_dc.alphaLight ?? 6));

  /* square pixels: target pixel size from config */
  const PX = _dc.pixelSize ?? 8;
  const W = Math.ceil(window.innerWidth  / PX);
  const H = Math.ceil(window.innerHeight / PX);
  canvas.width  = W;
  canvas.height = H;

  const ctx = canvas.getContext('2d');
  const [r, g, b] = dark ? [255, 255, 255] : [0, 0, 0];

  /* Pre-compute per-pixel projection values */
  const dx = Math.cos(angle), dy = Math.sin(angle);
  const raw = new Float32Array(W * H);
  let pMin = Infinity, pMax = -Infinity;
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const v = (x / (W - 1)) * dx + (y / (H - 1)) * dy;
      raw[y * W + x] = v;
      if (v < pMin) pMin = v;
      if (v > pMax) pMax = v;
    }
  }
  const pRange = pMax - pMin || 1;

  /* Normalise to [0,1] once */
  for (let i = 0; i < raw.length; i++) raw[i] = (raw[i] - pMin) / pRange;

  let raf;

  function render(ts) {
    /*
      Cosine wave offset sweeps in [0,1] over `cyclems` ms.
      The wave shape — 0.5 − 0.5·cos(2π·phase) — goes 0→1→0
      and wraps seamlessly, so there is no hard edge.
    */
    const offset = (ts % cyclems) / cyclems;

    const img = ctx.createImageData(W, H);
    const d   = img.data;

    for (let y = 0; y < H; y++) {
      for (let x = 0; x < W; x++) {
        const proj  = raw[y * W + x];
        /* tiling wave: (proj + offset) mod 1, then shaped with cosine */
        const phase = (proj + offset) % 1;
        const wave  = 0.5 - 0.5 * Math.cos(phase * Math.PI * 2);
        const v     = Math.pow(wave, 0.8) * peak;

        const threshold = BAYER_8[(y % 8) * 8 + (x % 8)] / 64;
        const i = (y * W + x) * 4;
        if (v > threshold) {
          d[i]   = r;
          d[i+1] = g;
          d[i+2] = b;
          d[i+3] = alpha;
        }
      }
    }
    ctx.putImageData(img, 0, 0);
    raf = requestAnimationFrame(render);
  }

  raf = requestAnimationFrame(render);
  return () => cancelAnimationFrame(raf);
}

function makeDitherCanvas(dark) {
  const c = document.createElement('canvas');
  c.className = 'dither-bg';
  c.setAttribute('aria-hidden', 'true');
  /* start animation; store cancel fn on the element for cleanup if needed */
  c._cancelDither = startDitherAnimation(c, { dark });
  return c;
}

/* ── Pixel-dissolve slide transition ─────────────────────────
   Diagonal gradient wave (top-left → bottom-right) combined with
   Bayer noise for a textured soft edge. Cubic ease-in-out applied
   to t so the wave accelerates into and decelerates out of full
   coverage. Two phases: cover (fill) → reveal (clear).
   fillLight: true = white pixels, false = dark pixels.
─────────────────────────────────────────────────────────── */
const PX_HALF = _tc.durationMs ?? 780; /* ms per phase */

function pixelTransition(fillLight, midCallback) {
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = [
    'position:fixed', 'inset:0', 'width:100%', 'height:100%',
    'z-index:200', 'pointer-events:none',
    'image-rendering:pixelated', 'image-rendering:crisp-edges',
  ].join(';');

  /* square pixels: target pixel size from config */
  const PX = _tc.pixelSize ?? 36;
  const W = Math.ceil(window.innerWidth  / PX);
  const H = Math.ceil(window.innerHeight / PX);
  canvas.width  = W;
  canvas.height = H;
  document.body.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  /* pixel color: auto/light/dark or any '#rrggbb' hex */
  const colorMode = _tc.color ?? 'auto';
  let r, g, b;
  if (colorMode.startsWith('#')) {
    const hex = colorMode.replace('#', '');
    const n   = parseInt(hex.length === 3
      ? hex.split('').map(c => c + c).join('')
      : hex, 16);
    r = (n >> 16) & 255; g = (n >> 8) & 255; b = n & 255;
  } else {
    const useFill = colorMode === 'light' ? true
                  : colorMode === 'dark'  ? false
                  : fillLight;
    [r, g, b] = useFill ? [255, 255, 255] : [0, 0, 0];
  }

  /* Pre-compute per-pixel threshold (0→1) */
  const wF  = _tc.waveFraction  ?? 0.65;
  const nF  = _tc.noiseFraction ?? 0.35;
  const deg = (_tc.direction ?? 135) * Math.PI / 180;
  const dx  = Math.cos(deg), dy = Math.sin(deg);
  /* project each pixel onto the direction vector, normalise to [0,1] */
  const raw = new Float32Array(W * H);
  let pMin = Infinity, pMax = -Infinity;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const v = (x / (W - 1)) * dx + (y / (H - 1)) * dy;
    raw[y * W + x] = v;
    if (v < pMin) pMin = v;
    if (v > pMax) pMax = v;
  }
  const pRange = pMax - pMin || 1;
  /* spread: compress thresholds toward 0.5 — lower = tighter front */
  const spread  = Math.max(0.01, _tc.spread ?? 1.0);
  const pattern = _tc.pattern ?? 'wave';
  const pixThr  = new Float32Array(W * H);
  for (let y = 0; y < H; y++) {
    for (let x = 0; x < W; x++) {
      const t = pattern === 'random'
        ? Math.random()
        : (() => {
            const wave  = (raw[y * W + x] - pMin) / pRange;
            const noise = BAYER_8[(y % 8) * 8 + (x % 8)] / 63;
            return wave * wF + noise * nF;
          })();
      pixThr[y * W + x] = 0.5 + (t - 0.5) * spread;
    }
  }

  /* eslint-disable-next-line no-new-func */
  const ease = new Function('t', `return ${_tc.ease ?? 't'}`);

  let phase = 'cover';
  let t0    = null;

  function draw(ts) {
    if (!t0) t0 = ts;
    const raw = Math.min((ts - t0) / PX_HALF, 1);
    const et  = ease(raw);
    /* cover: fill fraction 0→1; reveal: fill fraction 1→0 */
    const fill = phase === 'cover' ? et : 1 - et;

    const img = ctx.createImageData(W, H);
    const d   = img.data;
    for (let i = 0; i < W * H; i++) {
      if (pixThr[i] <= fill) {
        const p = i * 4;
        d[p] = r; d[p + 1] = g; d[p + 2] = b; d[p + 3] = 255;
      }
    }
    ctx.putImageData(img, 0, 0);

    if (raw < 1) {
      requestAnimationFrame(draw);
    } else if (phase === 'cover') {
      midCallback();
      phase = 'reveal';
      t0    = null;
      requestAnimationFrame(draw);
    } else {
      canvas.remove();
    }
  }

  requestAnimationFrame(draw);
}

/* ── helpers ─────────────────────────────────────────────── */
const attr  = (el, name, fb = '') => el.getAttribute(name) ?? fb;
const slot  = (el, name) => el.querySelector(`[slot="${name}"]`)?.innerHTML ?? '';
const kids  = (el, tag)  => [...el.querySelectorAll(tag)];
const pad2  = n => (n < 10 ? '0' : '') + n;

/* Every component calls this once in connectedCallback */
function initOnce(el, renderFn) {
  if (el._dk) return;
  el._dk = true;
  el.classList.add('slide');
  renderFn();
}

/* ── <slide-header> / <slide-footer> ────────────────────────
   Structural Web Components for the three-zone system.
   They carry no logic — all layout is driven by CSS targeting
   the element name directly (e.g. .s-cover slide-header { … }).
─────────────────────────────────────────────────────────── */
class SlideHeader extends HTMLElement {}
class SlideFooter extends HTMLElement {}

/* ── <slide-cover> ───────────────────────────────────────────
   Attributes:
     lesson       e.g. "Lesson 01"
     bottom-text  subtitle at bottom

   Slots:
     headline     the h1 content — use <span class="light"> for
                  the light-weight line

   Example:
   <slide-cover lesson="Lesson 01"
                bottom-text="Introduction — …">
     <span slot="headline">
       <span class="light">Digital Product Design</span>
       in the AI Era
     </span>
   </slide-cover>
─────────────────────────────────────────────────────────── */
class SlideCover extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const hl      = slot(this, 'headline') || '';
      const lesson  = attr(this, 'lesson');
      const bottom  = attr(this, 'bottom-text');
      this.innerHTML = `
        <div class="s-cover">
          <div class="slide-body">
            <h1>${hl}</h1>
            <div class="cv-bottom">
              <span class="cv-bottom-text">${bottom}</span>
              <span class="red-dot"></span>
            </div>
          </div>
        </div>`;
    });
  }
}

/* ── <slide-agenda> ──────────────────────────────────────────
   Attributes:
     label   eyebrow (optional, e.g. "Lesson 01")
     title   heading (default: "Today.")

   Children:  <ag-item num="01" label="Topic" desc="—subtitle—">
              or plain text in <ag-item> (no desc attr).
              Listed column-major: left column top→bottom first,
              then the right column — the component interleaves
              them into the two-column grid automatically.

   Example:
   <slide-agenda label="Lesson 01" title="Today.">
     <ag-item num="01" label="Welcome" desc="Course structure"></ag-item>
     <ag-item num="02" label="LLM" desc="Token prediction"></ag-item>
   </slide-agenda>
─────────────────────────────────────────────────────────── */
class SlideAgenda extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const label = attr(this, 'label', '');
      const title = attr(this, 'title', 'Today.');
      const items = kids(this, 'ag-item').map(it => {
        const num  = attr(it, 'num', '—');
        const lbl  = attr(it, 'label', '');
        const desc = attr(it, 'desc') || it.innerHTML;
        return `<div class="ag-row">
          <span class="ag-n">${num}</span>
          <span class="ag-t"><strong>${lbl}</strong>${desc ? ' — ' + desc : ''}</span>
        </div>`;
      });
      /* Column-major input (left col top→bottom, then right col)
         interleaved into row pairs for the row-flow grid. */
      const half = Math.ceil(items.length / 2);
      let rows = '';
      for (let i = 0; i < half; i++) {
        rows += items[i];
        if (items[i + half] !== undefined) rows += items[i + half];
      }
      this.innerHTML = `
        <div class="s-agenda">
          <div class="slide-body">
            <h2>${title}</h2>
            <div class="ag-grid">${rows}</div>
          </div>
        </div>`;
    });
  }
}

/* ── <slide-section> ─────────────────────────────────────────
   Attributes:
     variant   "dark" (default) | "light"
     label     eyebrow text e.g. "Section 02"

   Slots:
     title     the big heading (may include <span class="light">)
     desc      body text below
     desc-right  second column (light variant only)

   Example (dark):
   <slide-section label="Section 01">
     <span slot="title">Welcome.</span>
     <span slot="desc">Course structure…</span>
   </slide-section>

   Example (light with two desc cols):
   <slide-section variant="light" label="Section 02">
     <span slot="title">What is <span class="light">an LLM?</span></span>
     <span slot="desc">How models work…</span>
     <span slot="desc-right">Not a deep dive…</span>
   </slide-section>
─────────────────────────────────────────────────────────── */
class SlideSection extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const variant = attr(this, 'variant', 'dark');
      const label   = attr(this, 'label', '');
      const title   = slot(this, 'title');
      const desc    = slot(this, 'desc');
      const descR   = slot(this, 'desc-right');

      if (variant === 'light') {
        this.innerHTML = `
          <div class="s-sec-wh">
            <div class="slide-body">
              <h2>${title}</h2>
              <div class="sw-bottom">
                <p class="sw-desc">${desc}</p>
                ${descR ? `<p class="sw-desc">${descR}</p>` : ''}
              </div>
            </div>
          </div>`;
      } else {
        this.innerHTML = `
          <div class="s-sec-dk">
            <div class="slide-body">
              <h2>${title}</h2>
              <p class="sd-desc">${desc}</p>
            </div>
          </div>`;
      }
    });
  }
}

/* ── <slide-list> ────────────────────────────────────────────
   Attributes:
     variant   "light" (default) | "dark"
     label     eyebrow text
     columns   "1" (default) | "2"  — two-column list layout

   Slots:
     title     heading (may include <span class="light">)

   Children:  <li> elements for each list item
              Use <strong> for the bold lead inside each <li>

   Example:
   <slide-list label="01 — Welcome" columns="2">
     <span slot="title">How the <span class="light">course works</span></span>
     <li><strong>Item one.</strong> Description of the item.</li>
     <li><strong>Item two.</strong> Another description.</li>
   </slide-list>
─────────────────────────────────────────────────────────── */
class SlideList extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const variant = attr(this, 'variant', 'light');
      const label   = attr(this, 'label', '');
      const title   = slot(this, 'title');
      const columns = attr(this, 'columns', '1');
      const items   = kids(this, 'li').map(li => `<li><span class="li-text">${li.innerHTML}</span></li>`).join('');
      const cls     = variant === 'dark' ? 's-list-dk' : 's-list';
      const colCls  = columns === '2' ? ' two-col' : '';
      this.innerHTML = `
        <div class="${cls}${colCls}">
          <div class="slide-body">
            <h2>${title}</h2>
            <ul>${items}</ul>
          </div>
        </div>`;
    });
  }
}

/* ── <slide-split> ───────────────────────────────────────────
   Attributes:
     label    eyebrow in the left (dark) column

   Slots:
     left-title   heading in dark column
                  (use <span class="light"> for thin lines)

   Children:  <kv-row key="Label">value text</kv-row>
              value text may include <strong>

   Example:
   <slide-split label="02 — LLM">
     <span slot="left-title">
       A machine that predicts <span class="light">the next word.</span>
     </span>
     <kv-row key="How">Trained on text…</kv-row>
     <kv-row key="Limit"><strong>No memory.</strong> Starts fresh every time.</kv-row>
   </slide-split>
─────────────────────────────────────────────────────────── */
class SlideSplit extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const label = attr(this, 'label', '');
      const leftH = slot(this, 'left-title');
      const rows  = kids(this, 'kv-row').map(r =>
        `<div class="kv-row">
          <span class="kv-k">${attr(r, 'key')}</span>
          <span class="kv-v">${r.innerHTML}</span>
        </div>`
      ).join('');
      this.innerHTML = `
        <div class="s-split">
          <div class="slide-body">
            <div class="sp-left">
              <h2>${leftH}</h2>
              <span class="red-dot"></span>
            </div>
            <div class="sp-right">
              <div class="kv-table">${rows}</div>
            </div>
          </div>
        </div>`;
    });
  }
}

/* ── <slide-statement> ───────────────────────────────────────
   Attributes:
     label    eyebrow text
     source   attribution line

   Slots:
     quote    the blockquote content
              use <span class="light"> for thin-weight phrases

   Example:
   <slide-statement label="03 — AI and Design" source="Course premise">
     <span slot="quote">
       For decades, design and development lived on opposite sides.
       <span class="light">Generative AI dissolved that barrier.</span>
     </span>
   </slide-statement>
─────────────────────────────────────────────────────────── */
class SlideStatement extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const label  = attr(this, 'label', '');
      const source = attr(this, 'source', '');
      const quote  = slot(this, 'quote');
      this.innerHTML = `
        <div class="s-statement">
          <div class="slide-body">
            <blockquote>${quote}</blockquote>
            ${source ? `<span class="st-src">${source}</span>` : ''}
          </div>
        </div>`;
    });
  }
}

/* ── <slide-3col> ────────────────────────────────────────────
   Attributes:
     variant   "light" (default) | "dark"
     label     eyebrow

   Slots:
     title     heading

   Children:  <col-item tag="Label"><h3>Name</h3><p>Body</p></col-item>

   Example:
   <slide-3col label="05 — Connected AI">
     <span slot="title">Giving AI <span class="light">your knowledge.</span></span>
     <col-item tag="RAG">
       <h3>Retrieval-Augmented Generation</h3>
       <p>Retrieve relevant chunks…</p>
     </col-item>
     <col-item tag="Fine-tuning">
       <h3>Training on your domain</h3>
       <p>The base model is retrained…</p>
     </col-item>
   </slide-3col>
─────────────────────────────────────────────────────────── */
class Slide3Col extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const variant = attr(this, 'variant', 'light');
      const label   = attr(this, 'label', '');
      const title   = slot(this, 'title');
      const cols    = kids(this, 'col-item').map(c =>
        `<div class="col3">
          <span class="c3-tag">${attr(c, 'tag', '')}</span>
          ${c.innerHTML}
        </div>`
      ).join('');
      const cls = variant === 'dark' ? 's-3col-dk' : 's-3col';
      this.innerHTML = `
        <div class="${cls}">
          <div class="slide-body">
            <h2>${title}</h2>
            <div class="cols-3">${cols}</div>
          </div>
        </div>`;
    });
  }
}

/* ── <slide-flow> ────────────────────────────────────────────
   Attributes:
     label    eyebrow

   Slots:
     title    heading

   Children:  <flow-step num="01" name="Research" label="Input">
                Body description of the step.
              </flow-step>
              Arrows are inserted automatically between steps.

   Example:
   <slide-flow label="08 — Demo">
     <span slot="title">Research to prototype.</span>
     <flow-step num="01" name="Research" label="Input">Raw notes…</flow-step>
     <flow-step num="02" name="Synthesis" label="Insight">AI-assisted…</flow-step>
   </slide-flow>
─────────────────────────────────────────────────────────── */
class SlideFlow extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const label = attr(this, 'label', '');
      const title = slot(this, 'title');
      const steps = kids(this, 'flow-step');
      const inner = steps.map((s, i) => {
        return `<div class="flow-step">
          <span class="fs-num">${attr(s, 'num', String(i + 1).padStart(2,'0'))}</span>
          <span class="fs-name">${attr(s, 'name', '')}</span>
          <span class="fs-body">${s.innerHTML}</span>
          <span class="fs-label">${attr(s, 'label', '')}</span>
        </div>`;
      }).join('');
      this.innerHTML = `
        <div class="s-flow">
          <div class="slide-body">
            <h2>${title}</h2>
            <div class="flow-steps">${inner}</div>
          </div>
        </div>`;
    });
  }
}

/* ── <slide-manifesto> ───────────────────────────────────────
   Attributes:
     label    eyebrow

   Children:  <mn-item num="I" title="The principle.">
                Supporting explanation sentence.
              </mn-item>

   Example:
   <slide-manifesto label="07 — Method">
     <mn-item num="I" title="The method is agnostic. The tool choice is not.">
       A method describes what goes in and what must come out — not which tool.
     </mn-item>
   </slide-manifesto>
─────────────────────────────────────────────────────────── */
class SlideManifesto extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const label = attr(this, 'label', '');
      const items = kids(this, 'mn-item').map(it =>
        `<li class="mn-item">
          <span class="mn-num">${attr(it, 'num', '—')}</span>
          <div>
            <div class="mn-title">${attr(it, 'title', '')}</div>
            ${it.innerHTML.trim() ? `<div class="mn-sub">${it.innerHTML}</div>` : ''}
          </div>
        </li>`
      ).join('');
      this.innerHTML = `
        <div class="s-manifesto">
          <div class="slide-body">
            <ul class="mn-list">${items}</ul>
          </div>
        </div>`;
    });
  }
}

/* ── <slide-burst> ───────────────────────────────────────────
   Attributes:
     label    eyebrow

   Slots:
     title    heading (use <span class="light"> for thin lines)
     desc     body paragraph below

   Example:
   <slide-burst label="Section 04">
     <span slot="title"><span class="light">AI</span>Ecosystem.</span>
     <span slot="desc">Local models, cloud APIs, cost structures…</span>
   </slide-burst>
─────────────────────────────────────────────────────────── */
class SlideBurst extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const label = attr(this, 'label', '');
      const title = slot(this, 'title');
      const desc  = slot(this, 'desc');
      this.innerHTML = `
        <div class="s-burst">
          <canvas aria-hidden="true"></canvas>
          <div class="slide-body">
            <h2>${title}</h2>
            <p class="bu-desc">${desc}</p>
          </div>
        </div>`;
      this._drawBurst();
    });
  }

  _drawBurst() {
    const c = this.querySelector('canvas');
    if (!c) return;
    const draw = () => {
      const W = c.offsetWidth, H = c.offsetHeight;
      if (!W || !H) return;
      c.width  = W * devicePixelRatio;
      c.height = H * devicePixelRatio;
      const ctx = c.getContext('2d');
      ctx.scale(devicePixelRatio, devicePixelRatio);
      const cx = W * 0.6, cy = H * -0.05;
      ctx.strokeStyle = '#E5110A'; ctx.lineWidth = 1;
      for (let i = 0; i < 80; i++) {
        const a  = (i / 80) * Math.PI * 2;
        const r1 = W * 0.12 + Math.random() * W * 0.06;
        const r2 = r1 + W * 0.06 + Math.random() * W * 0.18;
        ctx.globalAlpha = 0.25 + Math.random() * 0.45;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
        ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
        ctx.stroke();
      }
    };
    draw();
    window.addEventListener('resize', draw);
  }
}

/* ── <slide-closing> ─────────────────────────────────────────
   Attributes:
     eyebrow   top label line

   Slots:
     title     big closing heading
               (use <span class="light"> for thin-weight line)

   Children:  <closing-card label="Homework A">Text</closing-card>

   Example:
   <slide-closing eyebrow="Lesson 01 — Introduction">
     <span slot="title">Before <span class="light">next session.</span></span>
     <closing-card label="Homework A">Set up GitHub…</closing-card>
     <closing-card label="Homework B">Choose your brief…</closing-card>
     <closing-card label="Homework C">First artifact committed…</closing-card>
   </slide-closing>
─────────────────────────────────────────────────────────── */
class SlideClosing extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const eyebrow = attr(this, 'eyebrow', '');
      const title   = slot(this, 'title');
      const cards   = kids(this, 'closing-card').map(c =>
        `<div class="cl-card">
          <span class="cc-label">${attr(c, 'label', '')}</span>
          <span class="cc-val">${c.innerHTML}</span>
        </div>`
      ).join('');
      this.innerHTML = `
        <div class="s-closing">
          <div class="slide-body">
            <h2>${title}</h2>
            <div class="cl-cards">${cards}</div>
          </div>
        </div>`;
    });
  }
}

/* ── Register all components ─────────────────────────────── */
/* ── <slide-prompt> ──────────────────────────────────────────
   A full prompt shown as-is, in two columns of monospace text.
   Attributes:  label   eyebrow
   Slots:       title   heading
   Children:    <pre>   the prompt text (HTML-escaped)
─────────────────────────────────────────────────────────── */
class SlidePrompt extends HTMLElement {
  connectedCallback() {
    initOnce(this, () => {
      const title = slot(this, 'title');
      const pre   = kids(this, 'pre').map(p => p.outerHTML).join('');
      this.innerHTML = `
        <div class="s-prompt">
          <div class="slide-body">
            <h2>${title}</h2>
            <div class="sp-cols">${pre}</div>
          </div>
        </div>`;
    });
  }
}

const components = {
  'slide-header':     SlideHeader,
  'slide-footer':     SlideFooter,
  'slide-cover':      SlideCover,
  'slide-agenda':     SlideAgenda,
  'slide-section':    SlideSection,
  'slide-list':       SlideList,
  'slide-split':      SlideSplit,
  'slide-statement':  SlideStatement,
  'slide-3col':       Slide3Col,
  'slide-flow':       SlideFlow,
  'slide-manifesto':  SlideManifesto,
  'slide-burst':      SlideBurst,
  'slide-closing':    SlideClosing,
  'slide-prompt':     SlidePrompt,
};

/* ── <dk-dropdown> ───────────────────────────────────────────
   An inline dropdown for slide content. Consistent with the
   deck's visual system (border, font, dark/light aware).

   Attributes:
     value      currently selected value (reflects on change)
     placeholder text shown when nothing is selected

   Children:  <dk-option value="val">Label</dk-option>

   Events:
     change     dispatched with { detail: { value, label } }

   Example:
   <dk-dropdown placeholder="Choose a model…">
     <dk-option value="gpt4">GPT-4o</dk-option>
     <dk-option value="claude">Claude 3.5</dk-option>
     <dk-option value="gemini">Gemini 1.5</dk-option>
   </dk-dropdown>
─────────────────────────────────────────────────────────── */
class DkDropdown extends HTMLElement {
  static get observedAttributes() { return ['value']; }

  connectedCallback() {
    this._options = kids(this, 'dk-option').map(o => ({
      value: attr(o, 'value'),
      label: o.textContent.trim(),
    }));
    const placeholder = attr(this, 'placeholder', 'Select…');
    const current = this._options.find(o => o.value === attr(this, 'value'));

    this.innerHTML = `
      <div class="dkd-wrap">
        <button class="dkd-trigger" type="button" aria-haspopup="listbox" aria-expanded="false">
          <span class="dkd-label">${current ? current.label : placeholder}</span>
          <span class="dkd-arrow" aria-hidden="true"></span>
        </button>
        <ul class="dkd-panel" role="listbox">
          ${this._options.map(o => `
            <li class="dkd-item${current && o.value === current.value ? ' dkd-item--selected' : ''}"
                role="option"
                data-value="${o.value}"
                aria-selected="${current && o.value === current.value}">${o.label}</li>
          `).join('')}
        </ul>
      </div>`;

    this._trigger = this.querySelector('.dkd-trigger');
    this._panel   = this.querySelector('.dkd-panel');
    this._labelEl = this.querySelector('.dkd-label');

    this._trigger.addEventListener('click', e => {
      e.stopPropagation();
      this._toggle();
    });

    this._panel.addEventListener('click', e => {
      const item = e.target.closest('.dkd-item');
      if (!item) return;
      this._select(item.dataset.value);
    });

    this.addEventListener('keydown', e => {
      if (e.key === 'Escape') this._close();
    });

    this._outsideHandler = e => {
      if (!this.contains(e.target)) this._close();
    };
  }

  disconnectedCallback() {
    document.removeEventListener('click', this._outsideHandler);
  }

  attributeChangedCallback(name, _old, val) {
    if (name === 'value' && this._labelEl) {
      const opt = this._options?.find(o => o.value === val);
      if (opt) this._labelEl.textContent = opt.label;
    }
  }

  _toggle() {
    this._panel.classList.contains('dkd-panel--open') ? this._close() : this._open();
  }

  _open() {
    this._panel.classList.add('dkd-panel--open');
    this._trigger.setAttribute('aria-expanded', 'true');
    document.addEventListener('click', this._outsideHandler);
  }

  _close() {
    this._panel.classList.remove('dkd-panel--open');
    this._trigger.setAttribute('aria-expanded', 'false');
    document.removeEventListener('click', this._outsideHandler);
  }

  _select(value) {
    const opt = this._options.find(o => o.value === value);
    if (!opt) return;
    this.setAttribute('value', value);
    this._labelEl.textContent = opt.label;
    this._panel.querySelectorAll('.dkd-item').forEach(li => {
      const sel = li.dataset.value === value;
      li.classList.toggle('dkd-item--selected', sel);
      li.setAttribute('aria-selected', sel);
    });
    this._close();
    this.dispatchEvent(new CustomEvent('change', {
      bubbles: true,
      detail: { value, label: opt.label },
    }));
  }

  get value() { return attr(this, 'value'); }
  set value(v) { this._select(v); }
}

class DkOption extends HTMLElement {}


for (const [name, cls] of Object.entries(components)) {
  customElements.define(name, cls);
}

customElements.define('dk-dropdown', DkDropdown);
customElements.define('dk-option',   DkOption);

/* ── Navigation ──────────────────────────────────────────── */
function initDeck() {
  const deck = document.querySelector('.deck');
  if (!deck) return;

  /* inject global deck-header and deck-footer at body level (position:fixed) */
  const deckHeader = document.createElement('div');
  deckHeader.className = 'deck-header';
  deckHeader.innerHTML = `
    <span class="dh-logo">
    </span>
    <span class="dh-label" id="dh-label"></span>
    <button class="dh-fs" id="dh-fs" title="Fullscreen" aria-label="Toggle fullscreen">
      <span class="dh-fs-icon"></span>
    </button>`;
  document.body.appendChild(deckHeader);

  const deckFooter = document.createElement('div');
  deckFooter.className = 'deck-footer';
  deckFooter.innerHTML = `
    <div class="df-left">
      <span class="df-count" id="df-count">01 / 01</span>
      <div class="df-bar"><div class="df-fill" id="df-fill" style="width:0%"></div></div>
    </div>
    <div class="df-nav">
      <button class="df-btn" id="df-prev" disabled>←</button>
      <div class="df-select" id="df-select">
        <button class="df-sel-trigger" id="df-sel-trigger" type="button">
          <span class="df-sel-label" id="df-sel-label">01</span>
          <span class="df-sel-arrow"></span>
        </button>
        <ul class="df-sel-panel" id="df-sel-panel"></ul>
      </div>
      <button class="df-btn" id="df-next">→</button>
    </div>`;
  document.body.appendChild(deckFooter);

  /* fullscreen toggle */
  const fsBtn = document.getElementById('dh-fs');
  function updateFsIcon() {
    fsBtn.classList.toggle('is-fullscreen', !!document.fullscreenElement);
  }
  fsBtn.addEventListener('click', () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
    } else {
      document.exitFullscreen();
    }
  });
  document.addEventListener('fullscreenchange', updateFsIcon);

  /* wait for components to render, then start */
  requestAnimationFrame(() => {
    const slides = [...deck.querySelectorAll('.slide')];
    if (!slides.length) return;
    const total = slides.length;
    let cur = 0;

    const label     = document.getElementById('dh-label');
    const count     = document.getElementById('df-count');
    const fill      = document.getElementById('df-fill');
    const prev      = document.getElementById('df-prev');
    const next      = document.getElementById('df-next');
    const selWrap   = document.getElementById('df-select');
    const selTrig   = document.getElementById('df-sel-trigger');
    const selLbl    = document.getElementById('df-sel-label');
    const selPanel  = document.getElementById('df-sel-panel');

    /* populate custom dropdown once slides are known */
    const slideLabels = slides.map((sl, i) => {
      const lbl = sl.getAttribute('label')
               || sl.getAttribute('lesson')
               || sl.getAttribute('eyebrow')
               || '';
      return pad2(i + 1) + (lbl ? '  —  ' + lbl : '');
    });

    slideLabels.forEach((text, i) => {
      const li = document.createElement('li');
      li.className = 'df-sel-item';
      li.dataset.idx = i;
      li.textContent = text;
      selPanel.appendChild(li);
    });

    /* open/close helpers */
    function selOpen() {
      selPanel.classList.add('df-sel-panel--open');
      selTrig.setAttribute('aria-expanded', 'true');
      setTimeout(() => document.addEventListener('click', selOutside), 0);
    }
    function selClose() {
      selPanel.classList.remove('df-sel-panel--open');
      selTrig.setAttribute('aria-expanded', 'false');
      document.removeEventListener('click', selOutside);
    }
    function selOutside(e) { if (!selWrap.contains(e.target)) selClose(); }

    selTrig.addEventListener('click', e => {
      e.stopPropagation();
      selPanel.classList.contains('df-sel-panel--open') ? selClose() : selOpen();
    });
    selPanel.addEventListener('click', e => {
      const li = e.target.closest('.df-sel-item');
      if (!li) return;
      selClose();
      go(Number(li.dataset.idx));
    });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') selClose(); });

    const LIGHT_BG     = ['.s-agenda','.s-sec-wh','.s-list','.s-prompt','.s-3col','.s-flow','.s-burst'];
    const DITHER_DARK  = ['.s-cover','.s-sec-dk','.s-statement','.s-manifesto','.s-closing'];
    const DITHER_LIGHT = ['.s-sec-wh','.s-burst'];

    /* Global full-viewport dither canvases — sit below everything */
    function makeGlobalDither(dark) {
      const c = makeDitherCanvas(dark);
      c.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;display:none;pointer-events:none;';
      document.body.prepend(c);
      return c;
    }
    const gDitherDark  = makeGlobalDither(true);
    const gDitherLight = makeGlobalDither(false);

    let transitioning = false;

    function applySlide(idx) {
      const isLight     = LIGHT_BG.some(sel => slides[idx].querySelector(sel));
      const hasDitherDk = DITHER_DARK.some(sel => slides[idx].querySelector(sel));
      const hasDitherLt = DITHER_LIGHT.some(sel => slides[idx].querySelector(sel));
      slides[cur].classList.remove('active');
      cur = idx;
      slides[cur].classList.add('active');
      label.textContent = slides[cur].getAttribute('label')
                       || slides[cur].getAttribute('lesson')
                       || slides[cur].getAttribute('eyebrow')
                       || '';
      count.textContent = pad2(cur + 1) + ' / ' + pad2(total);
      fill.style.width  = ((cur + 1) / total * 100).toFixed(1) + '%';
      prev.disabled   = cur === 0;
      next.disabled   = cur === total - 1;
      selLbl.textContent = slideLabels[cur];
      selPanel.querySelectorAll('.df-sel-item').forEach(li => {
        li.classList.toggle('df-sel-item--active', Number(li.dataset.idx) === cur);
      });
      deckHeader.classList.toggle('light-bg', isLight);
      deckFooter.classList.toggle('light-bg', isLight);
      document.body.style.background = isLight ? '#ffffff' : '#0f0f0f';
      gDitherDark.style.display  = hasDitherDk ? '' : 'none';
      gDitherLight.style.display = hasDitherLt ? '' : 'none';
    }

    function go(n) {
      const idx = Math.max(0, Math.min(n, total - 1));
      if (idx === cur || transitioning) return;
      if (_tc.enabled === false) { applySlide(idx); return; }
      transitioning = true;
      const nextIsLight = LIGHT_BG.some(sel => slides[idx].querySelector(sel));
      pixelTransition(nextIsLight, () => applySlide(idx));
      setTimeout(() => { transitioning = false; }, PX_HALF * 2 + 60);
    }

    applySlide(0); /* activate first slide instantly (no transition) */

    prev.addEventListener('click', () => go(cur - 1));
    next.addEventListener('click', () => go(cur + 1));

    document.addEventListener('keydown', e => {
      if (['ArrowRight','ArrowDown',' '].includes(e.key)) { e.preventDefault(); go(cur + 1); }
      if (['ArrowLeft', 'ArrowUp'].includes(e.key))       { e.preventDefault(); go(cur - 1); }
    });

    let tx = 0;
    document.addEventListener('touchstart', e => { tx = e.touches[0].clientX; }, {passive: true});
    document.addEventListener('touchend',   e => {
      const dx = e.changedTouches[0].clientX - tx;
      if (Math.abs(dx) > 50) go(dx < 0 ? cur + 1 : cur - 1);
    });
  });
}

/* ── 16:9 Scaling ────────────────────────────────────────── */
function scaleDeck() {
  const deck = document.querySelector('.deck');
  if (!deck) return;
  const W = 1920, H = 1080;
  const scale = Math.min(window.innerWidth / W, window.innerHeight / H);
  const x = (window.innerWidth  - W * scale) / 2;
  const y = (window.innerHeight - H * scale) / 2;
  deck.style.transform       = `translate(${x}px, ${y}px) scale(${scale})`;
  deck.style.transformOrigin = '0 0';
}

window.addEventListener('resize', scaleDeck);

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { scaleDeck(); initDeck(); });
} else {
  scaleDeck();
  initDeck();
}
