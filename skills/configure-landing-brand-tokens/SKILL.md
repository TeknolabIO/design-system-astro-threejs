---
name: configure-landing-brand-tokens
description: Configure landing brand tokens from basic inputs.
---

# Configure landing brand tokens

## Minimum inputs

- Brand name
- Primary color
- Secondary color
- Optional accent, surface and font family

## Restricted configuration

```ts
import { createBrandConfig } from "@teknolabio/ds-tokens";

export const brand = createBrandConfig({
  brandName: "Acme",
  primary: "#1D4ED8",
  secondary: "#0F766E",
});
```

Write the result into `brand.config.ts` for `ds-starter`. Generate CSS variables with `brandConfigToCss`.

## MCP helper

Call `generate_brand_tokens` with the basic inputs and use the returned TypeScript and CSS.
