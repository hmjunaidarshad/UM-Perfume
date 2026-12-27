import { Component, Suspense, lazy, useEffect, useState } from "react";
import type { ReactNode } from "react";

import type { BottleStyle } from "@/data/types";
import { cn } from "@/lib/utils";

// three.js is only ever loaded in the browser, on demand.
const BottleScene = lazy(() => import("./BottleScene"));

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

class SceneBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { failed: boolean }
> {
  override state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  override render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

function Loader() {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center gap-6" role="status">
      <div className="relative h-56 w-28 overflow-hidden rounded-sm border border-gold/25">
        <div className="animate-shimmer absolute inset-0" />
      </div>
      <p className="eyebrow">Preparing 3D view</p>
    </div>
  );
}

interface Bottle3DProps {
  bottle: BottleStyle;
  mode: "hero" | "inspect";
  fallbackImage: string;
  fallbackAlt: string;
  className?: string;
}

export function Bottle3D({ bottle, mode, fallbackImage, fallbackAlt, className }: Bottle3DProps) {
  const [support, setSupport] = useState<"checking" | "yes" | "no">("checking");
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setSupport(webglAvailable() ? "yes" : "no");
  }, []);

  const fallback = (
    <img
      src={fallbackImage}
      alt={fallbackAlt}
      className="absolute inset-0 h-full w-full object-contain"
    />
  );

  return (
    <div className={cn("relative h-full w-full", className)}>
      {support === "no" && fallback}
      {support === "checking" && <Loader />}
      {support === "yes" && (
        <SceneBoundary fallback={fallback}>
          {!ready && <Loader />}
          <Suspense fallback={null}>
            <div
              className={cn(
                "h-full w-full transition-opacity duration-1000",
                ready ? "opacity-100" : "opacity-0",
              )}
            >
              <BottleScene bottle={bottle} mode={mode} onReady={() => setReady(true)} />
            </div>
          </Suspense>
        </SceneBoundary>
      )}
    </div>
  );
}
