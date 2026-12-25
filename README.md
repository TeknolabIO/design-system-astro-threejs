# design-system-astro-threejs

Reusable Astro and Three.js design system for TeknolabIO single landing pages with parallax.

Repository: https://github.com/TeknolabIO/design-system-astro-threejs

The repository name uses `threejs`, matching Three.js. This repository is public so agents can read the packages, `AGENTS.md` and `skills/` with less friction. A later discussion may restrict access to authorized TeknolabIO projects.

## Tiers

| Tier | Package | Line | Customization |
| --- | --- | --- | --- |
| Shared tokens | `packages/ds-tokens` | All | Brand name, primary, secondary, accent, surface, typography, spacing, motion |
| Restricted starter | `packages/ds-starter` | General / opinionated | One `brand.config.ts` and a complete landing page kit |
| Minimalist | `packages/ds-astro-three` | A | Supercash-style modular Astro and Three.js components |
| Highly customizable | `packages/ds-custom-webgl` | B | Vanilla JS, CSS and Three.js primitives |
| Rapid assembly | `packages/ds-parallax-presets` | C | CSS scroll-driven animations and hero presets |

## Agent skills

- `skills/choose-landing-tier/SKILL.md`
- `skills/configure-landing-brand-tokens/SKILL.md`
- `skills/build-astro-threejs-parallax/SKILL.md`

## MCP server

`mcp-server/` is a read-only TypeScript MCP server intended for `https://mcp.teknolab.io/design-system-astro-threejs`.

- `POST /` speaks MCP Streamable HTTP (JSON-RPC 2.0).
- `GET /health` is unauthenticated.
- Every MCP request requires `Authorization: Bearer <token>`, compared in constant time with the token stored in SSM Parameter Store (or `MCP_BEARER_TOKEN` locally).
- Missing or invalid tokens receive `401 Unauthorized` with `WWW-Authenticate: Bearer`; if the server has no token configured it answers `503 Service Unavailable`.
- Client configuration template: `.mcp.json`.

See `mcp-server/README.md`.
