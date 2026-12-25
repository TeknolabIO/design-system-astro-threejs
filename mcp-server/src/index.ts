import { createLambdaHandler, createNodeServer, type Catalog } from "./mcp.js";

export const catalog: Catalog = {
  name: "design-system-astro-threejs",
  endpoint: "/design-system-astro-threejs",
  kind: "astro",
  packages: [
    { id: "ds-tokens", tier: "shared", line: "all", path: "packages/ds-tokens", summary: "CSS custom properties and TypeScript BrandConfig." },
    { id: "ds-starter", tier: "restricted", line: "general", path: "packages/ds-starter", summary: "Opinionated Astro and Three.js landing kit." },
    { id: "ds-astro-three", tier: "minimalist", line: "A", path: "packages/ds-astro-three", summary: "Supercash-style modular Astro and Three.js components." },
    { id: "ds-custom-webgl", tier: "customizable", line: "B", path: "packages/ds-custom-webgl", summary: "Vanilla JS, CSS and Three.js primitives." },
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
