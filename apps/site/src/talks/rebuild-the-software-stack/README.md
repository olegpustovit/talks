# What if we rebuilt the software stack?

DevFest 2026. 34 slides at 1920×1080, live at `/t/rebuild-the-software-stack`.

This deck was designed as a standalone HTML file and ported here without
redrawing it. The original renderers produce the same markup, so every entrance
animation and slide-to-slide hand-off matches the rehearsed version.

- `deck.ts`: slide data (`S`), HTML renderers (`T`), the design system sheet,
  glyph fields and the live canvas of the first takeaway. It is the original code
  with `// @ts-nocheck`; edit slides here.
- `notes.ts`: one speaker note per slide, in slide order.
- `App.tsx`: mounts each slide on the engine (`layout="canvas"`,
  `transition="cut"`, no counter). It replays the `.on` entrance class on
  every entry and runs the glyph flicker and canvas only while the slide is on
  screen.
- `talk.css`: the original styles, scoped under `.rbs`, keyframes prefixed
  `rbs-`, plus self-hosted fonts (SIL OFL) in `assets/fonts/`.
- `assets/img-NN.*`: screenshots and memes, extracted from the inline base64.

"Step" moments are separate consecutive slides that hand off positions: the
three layers slides, METR chart → hand-drawn curve, the takeaways overview →
bottom row, takeaway fly-ins and fly-backs, Rust → CRDT. Keep them adjacent.

Keys: arrows, Space, Page Up/Down, Home/End, `N` notes, `Y` (or `D`) design
system, `I` outline, `F` fullscreen. The slide number is in the URL hash.
