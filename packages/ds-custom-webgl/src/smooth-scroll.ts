/**
 * Optional smooth scrolling hook.
 *
 * Lenis and GSAP ScrollTrigger are optional peer choices for bespoke scenes.
 * This helper keeps native scrolling when those libraries are not installed
 * or when the user prefers reduced motion.
 */
export function enableNativeSmoothScroll(): void {
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.style.scrollBehavior = reduce ? "auto" : "smooth";
}
