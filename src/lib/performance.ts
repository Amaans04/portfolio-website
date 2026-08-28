/** Shared helpers to keep the site smooth on mid/low-end devices. */

export function prefersReducedMotion(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export function isMobileViewport(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia("(max-width: 767px)").matches;
}

export function isLowEndDevice(): boolean {
  if (typeof navigator === "undefined") return false;

  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean; effectiveType?: string };
  };

  if (nav.connection?.saveData) return true;
  if (typeof nav.deviceMemory === "number" && nav.deviceMemory <= 4) return true;
  if (typeof nav.hardwareConcurrency === "number" && nav.hardwareConcurrency <= 4) {
    return true;
  }
  if (
    nav.connection?.effectiveType &&
    ["slow-2g", "2g", "3g"].includes(nav.connection.effectiveType)
  ) {
    return true;
  }

  return false;
}

/** 3D Spline keyboard — enable on mobile too; skip only for reduced-motion / data-saver. */
export function shouldEnableSpline(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion()) return false;

  const nav = navigator as Navigator & {
    connection?: { saveData?: boolean };
  };
  if (nav.connection?.saveData) return false;

  return true;
}

/** Particles / elastic cursor / fancy overlays. */
export function shouldEnableFancyEffects(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion()) return false;
  if (isMobileViewport()) return false;
  if (isLowEndDevice()) return false;
  return true;
}

/** Lenis smooth scroll — skip on mobile / reduced motion. */
export function shouldEnableSmoothScroll(): boolean {
  if (typeof window === "undefined") return false;
  if (prefersReducedMotion()) return false;
  if (isMobileViewport()) return false;
  return true;
}

export function scheduleIdle(callback: () => void, timeout = 1200) {
  if (typeof window === "undefined") return () => {};

  const ric = (
    window as Window & {
      requestIdleCallback?: (
        cb: IdleRequestCallback,
        opts?: IdleRequestOptions
      ) => number;
      cancelIdleCallback?: (id: number) => void;
    }
  ).requestIdleCallback;

  if (typeof ric === "function") {
    const id = ric(callback, { timeout });
    return () => window.cancelIdleCallback?.(id);
  }

  const id = window.setTimeout(callback, Math.min(timeout, 400));
  return () => window.clearTimeout(id);
}
