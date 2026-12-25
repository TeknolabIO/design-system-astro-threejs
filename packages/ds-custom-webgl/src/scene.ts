export interface CustomSceneOptions {
  canvas: HTMLCanvasElement;
  reducedMotion?: boolean;
}

/** Minimal scene contract for bespoke Three.js work. */
export interface CustomScene {
  resize(width: number, height: number): void;
  render(timeMs: number): void;
  dispose(): void;
}

export function canUseWebGL(canvas: HTMLCanvasElement): boolean {
  try {
    return Boolean(canvas.getContext("webgl") || canvas.getContext("experimental-webgl"));
  } catch {
    return false;
  }
}
