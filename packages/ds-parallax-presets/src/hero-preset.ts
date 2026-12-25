export type HeroPresetName = "orbit" | "grid" | "still";

export interface HeroPreset {
  name: HeroPresetName;
  wireframe: boolean;
  rotationSpeed: number;
}

export const heroPresets: Record<HeroPresetName, HeroPreset> = {
  orbit: { name: "orbit", wireframe: true, rotationSpeed: 0.003 },
  grid: { name: "grid", wireframe: false, rotationSpeed: 0.001 },
  still: { name: "still", wireframe: true, rotationSpeed: 0 },
};

export function getHeroPreset(name: HeroPresetName = "orbit"): HeroPreset {
  return heroPresets[name];
}
