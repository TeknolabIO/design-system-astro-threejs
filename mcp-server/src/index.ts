import { createLambdaHandler, createNodeServer, type Catalog } from "./mcp.js";

export const catalog: Catalog = {
  name: "design-system-astro-threejs",
  title: "TeknolabIO - Astro+Threejs Design System",
  endpoint: "/design-system-astro-threejs",
  kind: "astro",
  defaultTier: "ds-astro-three",
  defaultRule:
    "When the user asks to build a single landing page or website without specifying a design-system tier (or when inferred from conversation context), default to ds-astro-three together with ds-tokens.",
  packages: [
    { id: "ds-tokens", tier: "shared", line: "all", path: "packages/ds-tokens", summary: "CSS custom properties and TypeScript BrandConfig." },
    { id: "ds-astro-three", tier: "minimalist", line: "A", path: "packages/ds-astro-three", summary: "Official default. Supercash-style dark editorial Astro and Three.js modular components with lazy WebGL and CSS fallback.", default: true },
    { id: "ds-starter", tier: "restricted", line: "general", path: "packages/ds-starter", summary: "Opinionated restricted Astro and Three.js landing kit." },
    { id: "ds-custom-webgl", tier: "customizable", line: "B", path: "packages/ds-custom-webgl", summary: "Vanilla JS, CSS and Three.js primitives for bespoke 3D scenes." },
    { id: "ds-parallax-presets", tier: "rapid", line: "C", path: "packages/ds-parallax-presets", summary: "CSS scroll-driven animations and hero presets." },
  ],
};

export const handler = createLambdaHandler(catalog);

const entry = process.argv[1] ?? "";
if (!process.env.AWS_LAMBDA_FUNCTION_NAME && (entry.endsWith("index.js") || process.env.MCP_STANDALONE === "1")) {
  const port = Number(process.env.PORT ?? 8788);
  createNodeServer(catalog).listen(port, () => {
    console.log("design-system-astro-threejs MCP listening on " + port);
  });
}
