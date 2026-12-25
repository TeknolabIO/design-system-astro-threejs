---
name: build-astro-threejs-parallax
description: Scaffold an Astro and Three.js parallax landing page from the chosen tier.
---

# Build an Astro and Three.js parallax page

## Restricted starter sections

1. Hero with lazy WebGL canvas and CSS fallback.
2. Scroll storytelling chapters.
3. Proof and metrics.
4. Feature showcase.
5. Call to action.
6. Footer.

## Rules

- Load Three.js near the viewport, not in the initial critical path.
- Keep a fallback when WebGL is unavailable.
- Mark decorative canvases `aria-hidden`.
- Respect `prefers-reduced-motion`.
- Cap pixel ratio on small screens when using `ds-astro-three`.

## Tier notes

- `ds-starter`: copy the page kit and edit `brand.config.ts`.
- `ds-astro-three`: compose `SceneCanvas.astro` and `hydrateSceneWhenVisible`.
- `ds-custom-webgl`: implement `CustomScene` and bind parallax layers.
- `ds-parallax-presets`: use `presets.css` and `getHeroPreset`.
