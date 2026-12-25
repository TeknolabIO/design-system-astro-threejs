---
name: choose-landing-tier
description: Interview the user and choose a landing-page design-system tier.
---

# Choose a landing tier

## Questions

1. Does the user want a complete page with basic branding, or a bespoke scene?
2. Which line?
   - Restricted starter: `ds-starter`
   - Minimalist Supercash-style: `ds-astro-three`
   - Fully customizable: `ds-custom-webgl`
   - Rapid presets: `ds-parallax-presets`

## Decision

| Answer | Package |
| --- | --- |
| Complete page, basics only | `ds-starter` |
| Modular minimalist 3D | `ds-astro-three` |
| Bespoke parallax scene | `ds-custom-webgl` |
| Fast preset assembly | `ds-parallax-presets` |
| No preference | `ds-starter` |

Always include `ds-tokens`.
