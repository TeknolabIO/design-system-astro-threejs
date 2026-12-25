export interface BrandTypography {
  sans: string;
  mono: string;
  display: string;
}

export interface BrandMotion {
  durationMs: number;
  easing: string;
  parallaxStrength: number;
}

export interface BrandConfig {
  brandName: string;
  primary: string;
  secondary: string;
  accent: string;
  surface: string;
  ink: string;
  muted: string;
  typography: BrandTypography;
  spacing: {
    sm: string;
    md: string;
    lg: string;
    xl: string;
  };
  motion: BrandMotion;
  respectReducedMotion: boolean;
}

export const defaultBrandConfig: BrandConfig = {
  brandName: "Teknolab",
  primary: "#1D4ED8",
  secondary: "#0F766E",
  accent: "#F59E0B",
  surface: "#F8FAFC",
  ink: "#111827",
  muted: "#4B5563",
  typography: {
    sans: "Inter, system-ui, sans-serif",
    mono: "JetBrains Mono, ui-monospace, monospace",
    display: "Inter, system-ui, sans-serif",
  },
  spacing: {
    sm: "0.5rem",
    md: "1rem",
    lg: "2rem",
    xl: "4rem",
  },
  motion: {
    durationMs: 600,
    easing: "cubic-bezier(0.22, 1, 0.36, 1)",
    parallaxStrength: 0.35,
  },
  respectReducedMotion: true,
};

export interface BasicBrandInput {
  brandName?: string;
  primary?: string;
  secondary?: string;
  accent?: string;
  surface?: string;
  fontFamily?: string;
}

const HEX = /^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export function assertHexColor(value: string, field: string): string {
  if (!HEX.test(value)) {
    throw new Error(field + " must be a #RGB or #RRGGBB color");
  }
  return value;
}

/** Restricted entry point: basics only, everything else stays at defaults. */
export function createBrandConfig(input: BasicBrandInput = {}): BrandConfig {
  const font = input.fontFamily;
  return {
    ...defaultBrandConfig,
    brandName: input.brandName ?? defaultBrandConfig.brandName,
    primary: assertHexColor(input.primary ?? defaultBrandConfig.primary, "primary"),
    secondary: assertHexColor(input.secondary ?? defaultBrandConfig.secondary, "secondary"),
    accent: assertHexColor(input.accent ?? defaultBrandConfig.accent, "accent"),
    surface: assertHexColor(input.surface ?? defaultBrandConfig.surface, "surface"),
    typography: font
      ? { sans: font, mono: defaultBrandConfig.typography.mono, display: font }
      : defaultBrandConfig.typography,
  };
}

export function brandConfigToCss(brand: BrandConfig): string {
  const lines = [
    ":root {",
    "  --ds-brand-name: " + JSON.stringify(brand.brandName) + ";",
    "  --ds-color-primary: " + brand.primary + ";",
    "  --ds-color-secondary: " + brand.secondary + ";",
    "  --ds-color-accent: " + brand.accent + ";",
    "  --ds-color-surface: " + brand.surface + ";",
    "  --ds-color-ink: " + brand.ink + ";",
    "  --ds-color-muted: " + brand.muted + ";",
    "  --ds-font-sans: " + brand.typography.sans + ";",
    "  --ds-font-mono: " + brand.typography.mono + ";",
    "  --ds-font-display: " + brand.typography.display + ";",
    "  --ds-space-sm: " + brand.spacing.sm + ";",
    "  --ds-space-md: " + brand.spacing.md + ";",
    "  --ds-space-lg: " + brand.spacing.lg + ";",
    "  --ds-space-xl: " + brand.spacing.xl + ";",
    "  --ds-motion-duration: " + brand.motion.durationMs + "ms;",
    "  --ds-motion-easing: " + brand.motion.easing + ";",
    "  --ds-parallax-strength: " + String(brand.motion.parallaxStrength) + ";",
    "}",
  ];
  if (brand.respectReducedMotion) {
    lines.push(
      "@media (prefers-reduced-motion: reduce) {",
      "  :root {",
      "    --ds-motion-duration: 0ms;",
      "    --ds-parallax-strength: 0;",
      "  }",
      "}",
    );
  }
  return lines.join("\n") + "\n";
}
