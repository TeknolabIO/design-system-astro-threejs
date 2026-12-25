import { performanceBudgets, pixelRatioCap, prefersReducedMotion } from "./budgets.js";

export interface LazySceneOptions {
  canvas: HTMLCanvasElement;
  loadScene: () => Promise<(context: SceneContext) => void>;
}

export interface SceneContext {
  reducedMotion: boolean;
  pixelRatio: number;
}

/** Hydrates a Three.js scene only when the canvas approaches the viewport. */
export function hydrateSceneWhenVisible(options: LazySceneOptions): void {
  const reducedMotion = prefersReducedMotion(
    typeof window === "undefined" ? null : window.matchMedia("(prefers-reduced-motion: reduce)"),
  );
  const webgl = Boolean(options.canvas.getContext("webgl"));
  if (!webgl || reducedMotion) {
    options.canvas.hidden = true;
    return;
  }

  const observer = new IntersectionObserver(
    async (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      const start = await options.loadScene();
      start({
        reducedMotion,
        pixelRatio: pixelRatioCap(window.innerWidth, window.devicePixelRatio),
      });
    },
    { rootMargin: performanceBudgets.lazyRootMargin },
  );
  observer.observe(options.canvas);
}
