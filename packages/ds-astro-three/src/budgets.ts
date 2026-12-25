/** Performance and accessibility budgets for the minimalist tier. */
export const performanceBudgets = {
  maxPixelRatioDesktop: 1.75,
  maxPixelRatioMobile: 1.25,
  mobileMaxWidth: 768,
  lazyRootMargin: "200px",
  maxInitialThreeKb: 180,
} as const;

export function pixelRatioCap(width: number, devicePixelRatio: number): number {
  const cap = width < performanceBudgets.mobileMaxWidth
    ? performanceBudgets.maxPixelRatioMobile
    : performanceBudgets.maxPixelRatioDesktop;
  return Math.min(devicePixelRatio, cap);
}

export function prefersReducedMotion(query: { matches: boolean } | null): boolean {
  return Boolean(query?.matches);
}
