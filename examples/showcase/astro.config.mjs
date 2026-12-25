import { defineConfig } from "astro/config";
import { fileURLToPath } from "node:url";

export default defineConfig({
  base: "/astro-threejs/examples",
  trailingSlash: "always",
  output: "static",
  build: {
    format: "directory",
  },
  vite: {
    resolve: {
      alias: {
        three: fileURLToPath(new URL("./node_modules/three", import.meta.url)),
      },
    },
  },
});
