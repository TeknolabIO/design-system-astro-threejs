# ds-astro-three

Minimalist tier inspired by the Supercash staging pages: Astro components, Three.js loaded on demand, a non-WebGL fallback, mobile pixel-ratio caps, and reduced-motion handling.

- `src/budgets.ts` records the performance budget.
- `src/lazy-scene.ts` hydrates a scene near the viewport.
- `src/SceneCanvas.astro` provides the canvas plus fallback layer.

Use this tier when the page should stay modular and restrained, while still allowing section-level composition.
