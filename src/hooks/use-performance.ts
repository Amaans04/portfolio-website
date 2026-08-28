"use client";

import { useEffect, useState } from "react";
import {
  shouldEnableFancyEffects,
  shouldEnableSmoothScroll,
  shouldEnableSpline,
} from "@/lib/performance";

type PerformanceFlags = {
  ready: boolean;
  enableSpline: boolean;
  enableFancyEffects: boolean;
  enableSmoothScroll: boolean;
};

const DEFAULT: PerformanceFlags = {
  ready: false,
  enableSpline: false,
  enableFancyEffects: false,
  enableSmoothScroll: false,
};

export function usePerformanceFlags(): PerformanceFlags {
  const [flags, setFlags] = useState<PerformanceFlags>(DEFAULT);

  useEffect(() => {
    const update = () => {
      setFlags({
        ready: true,
        enableSpline: shouldEnableSpline(),
        enableFancyEffects: shouldEnableFancyEffects(),
        enableSmoothScroll: shouldEnableSmoothScroll(),
      });
    };

    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  return flags;
}
