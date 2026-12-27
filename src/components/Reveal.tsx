import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { gsap, prefersReducedMotion } from "@/lib/gsap";
import { cn } from "@/lib/utils";

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Animate direct children one after another instead of the block as a whole. */
  stagger?: boolean;
}

/** Fades content up as it scrolls into view. */
export function Reveal({ children, className, delay = 0, stagger = false }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || prefersReducedMotion()) return;
    const context = gsap.context(() => {
      gsap.from(stagger ? element.children : element, {
        autoAlpha: 0,
        y: 36,
        duration: 1.1,
        delay,
        ease: "power3.out",
        stagger: stagger ? 0.12 : 0,
        scrollTrigger: { trigger: element, start: "top 88%", once: true },
      });
    }, element);
    return () => context.revert();
  }, [delay, stagger]);

  return (
    <div ref={ref} className={cn(className)}>
      {children}
    </div>
  );
}
