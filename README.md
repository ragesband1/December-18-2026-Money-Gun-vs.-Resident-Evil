# Money Gun vs. Resident Evil

A browser-based arcade survival prototype with aurora effects, 100 stages, selectable money-shot damage, enemy shields, a timer, and local save/resume.

The arena is a 3D-inspired CSS scene with animated aurora and lightning effects; it is not a WebXR/headset build.

## Run

Open `index.html` in a modern browser. No build step or external dependencies are required.

## Prototype notes

- Score and peso denominations are fictional in-game points. No payment, purchase, or cash-out is processed.
- Progress and the chosen player name are saved in this browser with `localStorage`.
- Access control is intentionally not implemented in the browser: a client-side password would be visible or bypassable. Add server-side authentication and payment verification before any real access gate.
- The game uses CSS-generated visuals and text labels; it does not include official character artwork, voice lines, or licensed assets.
