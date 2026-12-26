---
name: choose-landing-tier
description: Interview the user and choose a landing-page design-system tier (defaults to ds-astro-three when unspecified).
---

# Choose a landing tier

## Official Default Rule

When a user simply asks to implement a website or single landing page (from their prompt or conversation context) **without naming a tier**, default to **`ds-astro-three`** (plus `ds-tokens`). It delivers the Supercash-style dark editorial Astro + Three.js parallax layout with lazy WebGL and automatic CSS fallback.

## Questions (when interviewing)

1. Does the user want a complete page with basic branding, or a bespoke scene?
2. Which line?
   - Minimalist Supercash-style (**default**): `ds-astro-three`
   - Restricted starter: `ds-starter`
   - Fully customizable: `ds-custom-webgl`
   - Rapid presets: `ds-parallax-presets`

## Decision

| Answer | Package |
| --- | --- |
| No preference / user did not specify a tier | `ds-astro-three` (**default**) |
| Modular minimalist 3D (Supercash-style) | `ds-astro-three` |
| Complete fixed page, basics only | `ds-starter` |
| Bespoke parallax / WebGL scene | `ds-custom-webgl` |
| Fast preset assembly | `ds-parallax-presets` |

Always include `ds-tokens`.
