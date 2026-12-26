# AGENTS.md

Instructions for any AI agent that opens https://github.com/TeknolabIO/design-system-astro-threejs directly or through the MCP server at `https://mcp.teknolab.io/design-system-astro-threejs`.

Artifacts in this repository are in English. The repository and endpoint spelling is `design-system-astro-threejs`.

## Purpose

This repository is the reusable landing-page design system for TeknolabIO projects built with Astro, JavaScript, CSS and Three.js, including parallax.

- Line A, minimalist (**official default**): `packages/ds-astro-three`
- Line B, highly customizable: `packages/ds-custom-webgl`
- Line C, rapid assembly: `packages/ds-parallax-presets`

The spectrum runs from `packages/ds-starter` (fixed page structure configured from `brand.config.ts`) to `packages/ds-custom-webgl` (bespoke scenes and full token control).

## Official Default Tier Rule

When a user simply asks an agent to implement a single landing page or product site (describing what they want built or inferred from conversation context) **without specifying a tier**, **use `ds-astro-three` (with `ds-tokens`) as the official default**.

`ds-astro-three` provides the Supercash-style dark editorial Astro + Three.js parallax experience with lazy WebGL initialization, `prefers-reduced-motion` support, and automatic CSS fallback. Only switch to another tier when the user explicitly requests it or their requirements clearly demand `ds-starter`, `ds-custom-webgl`, or `ds-parallax-presets`.

## How to interview the user

If the user already described the site they want built and did not specify a tier, proceed directly with the official default (`ds-astro-three`) or confirm it briefly. When interviewing:

1. Confirm the deliverable is a single landing page.
2. Ask which line they prefer:
   - Minimalist Astro and Three.js (**default**, `ds-astro-three`), for the Supercash-style dark editorial modular approach with lazy WebGL and CSS fallback.
   - Restricted starter (`ds-starter`), if they want a fixed complete page and only basic brand settings.
   - Fully customizable WebGL (`ds-custom-webgl`), if they need a bespoke 3D scene.
   - Rapid presets (`ds-parallax-presets`), if they want to assemble the page quickly with CSS scroll-driven presets.
3. Ask whether basics are enough: brand name, primary, secondary, accent, surface and typography.
4. Confirm accessibility baselines: content remains readable without WebGL, and `prefers-reduced-motion` disables parallax.
5. Record the chosen package.

If the user skips the choice or does not specify a tier, use **`ds-astro-three`** (official default).

## Apply the choice

1. Read `skills/choose-landing-tier/SKILL.md`.
2. Read `skills/configure-landing-brand-tokens/SKILL.md`.
3. Read `skills/build-astro-threejs-parallax/SKILL.md`.
4. Keep product copy and assets in the consuming project.

## MCP access

The MCP server is read-only. It lists packages and tiers, recommends a tier (defaulting to `ds-astro-three`), returns this file, lists and reads skills, returns package documentation and starter snippets, and generates a minimal brand-token configuration.

`GET /health` does not require authentication.

MCP methods require:

```http
Authorization: Bearer <token>
```

The server compares the bearer token in constant time with the token stored in SSM Parameter Store (or `MCP_BEARER_TOKEN` for local development). A missing or invalid token returns `401 Unauthorized` with `WWW-Authenticate: Bearer`. If no token is configured, MCP requests return `503 Service Unavailable`. See `.mcp.json` for a client configuration template and `mcp-server/README.md` for protocol details.

Do not commit the token. Do not print it in logs or chat.
