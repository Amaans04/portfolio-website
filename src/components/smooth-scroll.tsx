"use client";

import React from "react";
import { ReactLenis } from "@/lib/lenis";
import { usePerformanceFlags } from "@/hooks/use-performance";

interface LenisProps {
  children: React.ReactNode;
  isInsideModal?: boolean;
}

function SmoothScroll({ children, isInsideModal = false }: LenisProps) {
  const { ready, enableSmoothScroll } = usePerformanceFlags();

  // Native scroll on mobile / reduced-motion / until flags resolve
  if (!ready || !enableSmoothScroll || isInsideModal) {
    return <>{children}</>;
  }

  return (
    <ReactLenis
      root
      options={{
        duration: 1.1,
        smoothWheel: true,
        prevent: (node) => {
          if (isInsideModal) return true;
          return node.classList.contains("modall");
        },
      }}
    >
      {children}
    </ReactLenis>
  );
}

export default SmoothScroll;
