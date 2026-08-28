"use client";

import dynamic from "next/dynamic";
import { usePerformanceFlags } from "@/hooks/use-performance";

const Particles = dynamic(() => import("@/components/Particles"), {
  ssr: false,
});
const ElasticCursor = dynamic(() => import("@/components/ui/ElasticCursor"), {
  ssr: false,
});
const RemoteCursors = dynamic(
  () => import("@/components/realtime/remote-cursors"),
  { ssr: false }
);
const EasterEggs = dynamic(() => import("@/components/easter-eggs"), {
  ssr: false,
});
const RadialMenu = dynamic(() => import("@/components/radial-menu/index"), {
  ssr: false,
});

export default function AppOverlays() {
  const { ready, enableFancyEffects } = usePerformanceFlags();

  if (!ready) return null;

  return (
    <>
      {enableFancyEffects && (
        <Particles
          className="fixed inset-0 -z-10 animate-fade-in"
          quantity={28}
        />
      )}
      {!enableFancyEffects && (
        <div
          className="fixed inset-0 -z-10 dark:bg-gradient-to-tl from-black via-zinc-900 to-black"
          aria-hidden="true"
        />
      )}
      {enableFancyEffects && <RemoteCursors />}
      {enableFancyEffects && <EasterEggs />}
      {enableFancyEffects && <ElasticCursor />}
      {enableFancyEffects && <RadialMenu />}
    </>
  );
}
