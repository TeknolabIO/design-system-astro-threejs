# AGENTS.md

Instructions for any AI agent that opens https://github.com/TeknolabIO/design-system-astro-threejs directly or through the MCP server at `https://mcp.teknolab.io/design-system-astro-threejs`.

Artifacts in this repository are in English. The repository and endpoint spelling is `design-system-astro-threejs`.

## Purpose

This repository is the reusable landing-page design system for TeknolabIO projects built with Astro, JavaScript, CSS and Three.js, including parallax.

- Line A, minimalist: `packages/ds-astro-three`
- Line B, highly customizable: `packages/ds-custom-webgl`
- Line C, rapid assembly: `packages/ds-parallax-presets`

The spectrum runs from `packages/ds-starter` (fixed page structure configured from `brand.config.ts`) to `packages/ds-custom-webgl` (bespoke scenes and full token control).

## How to interview the user

1. Confirm the deliverable is a single landing page.
2. Ask which line they prefer:
   - Restricted starter, if they want a complete page and only basic brand settings.
   - Minimalist Astro and Three.js, if they want the Supercash-style modular approach.
   - Fully customizable WebGL, if they need a bespoke 3D scene.
   - Rapid presets, if they want to assemble the page quickly.
3. Ask whether basics are enough: brand name, primary, secondary, accent, surface and typography.
4. Confirm accessibility baselines: content remains readable without WebGL, and `prefers-reduced-motion` disables parallax.
5. Record the chosen package.

If the user skips the choice, use `ds-starter`.

## Apply the choice

1. Read `skills/choose-landing-tier/SKILL.md`.
2. Read `skills/configure-landing-brand-tokens/SKILL.md`.
3. Read `skills/build-astro-threejs-parallax/SKILL.md`.
4. Keep product copy and assets in the consuming project.

## MCP access

The MCP server is read-only. It lists packages and tiers, returns this file, lists and reads skills, returns package documentation and starter snippets, and generates a minimal brand-token configuration.

`GET /health` does not require authentication.

MCP methods require:

```http
Authorization: Bearer <token>
```

The server compares the bearer token in constant time with the token stored in SSM Parameter Store (or `MCP_BEARER_TOKEN` for local development). A missing or invalid token returns `401 Unauthorized` with `WWW-Authenticate: Bearer`. If no token is configured, MCP requests return `503 Service Unavailable`. See `.mcp.json` for a client configuration template and `mcp-server/README.md` for protocol details.

Do not commit the token. Do not print it in logs or chat.
