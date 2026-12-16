/* ═══════════════════════════════════════════════════════════
   DECK CONFIG
   Customise transition and dither behaviour here.
   Load this file BEFORE deck.js in your HTML:
     <script src="deck.config.js"></script>
     <script src="deck.js" defer></script>
═══════════════════════════════════════════════════════════ */

window.DECK_CONFIG = {

  /* ── Pixel transition ──────────────────────────────────────
     The dissolve effect that plays between slides.           */
  transition: {
    enabled:   true,       /* false = instant slide switch, no effect        */
    pixelSize: 40,         /* CSS px per pixel cell — larger = chunkier      */
    durationMs: 400,       /* ms per phase (cover + reveal = 2×)             */
    color: '#0f0f0f',         /* 'auto'    = match destination slide tone,
                              'light'   = always white,
                              'dark'    = always black,
                              '#rrggbb' = any hex color, e.g. '#E5110A'      */

    /* Wave blend: how the diagonal gradient mixes with Bayer noise.
       waveFraction + noiseFraction should sum to 1.                        */
    /* Direction of the dissolve wave in degrees.
       0 = left→right, 90 = top→bottom, 135 = top-left→bottom-right,
       180 = right→left, 270 = bottom→top, etc.                              */
    direction: 0,

    /* Spread of the dissolve front (0.05–1.0).
       1.0 = pixels dissolve gradually across the whole screen (wide band).
       0.1 = tight sweeping front, most pixels flip at the same moment.
       Values below ~0.05 become an instant hard-edge wipe.                  */
    spread: 1.0,

    /* Pattern of the dissolve.
       'wave'   = diagonal gradient blended with Bayer noise (direction,
                  waveFraction, noiseFraction and spread all apply).
       'random' = each pixel gets a fully random threshold — no spatial
                  coherence; spread still controls the front width.          */
    pattern: 'random',

    waveFraction:  0.65,   /* 0 = pure noise, 1 = pure diagonal wave        */
    noiseFraction: 0.35,

    /* Easing — a JS expression of t (0→1).
       Examples:
         't'                           linear (no ease)
         '1 - Math.pow(1 - t, 3)'     ease-out cubic
         't < 0.5 ? 4*t*t*t : 1 - Math.pow(-2*t+2,3)/2'  ease-in-out cubic */
    ease: 't',
  },

  /* ── Dither background ─────────────────────────────────────
     The animated noise that plays on dark/dithered slides.  */
  dither: {
    pixelSize: 8,          /* CSS px per cell — larger = coarser dots        */
    speed:     14000,      /* full animation cycle in ms                     */
    angle:     225,        /* sweep direction in degrees                     */
    peak:      0.45,       /* max dot density at the wave crest (0–1)        */
    alphaDark:  10,        /* per-dot opacity on dark slides (0–255)         */
    alphaLight:  6,        /* per-dot opacity on light slides (0–255)        */
  },

};
