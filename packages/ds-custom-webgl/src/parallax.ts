export interface ParallaxLayer {
  element: HTMLElement;
  speed: number;
}

/** Applies scroll-linked translation. No-ops when reduced motion is requested. */
export function bindParallax(layers: ParallaxLayer[], strength = 1): () => void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce) return () => undefined;

  const onScroll = () => {
    const y = window.scrollY;
    for (const layer of layers) {
      layer.element.style.transform = "translate3d(0, " + y * layer.speed * strength + "px, 0)";
    }
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  return () => window.removeEventListener("scroll", onScroll);
}
