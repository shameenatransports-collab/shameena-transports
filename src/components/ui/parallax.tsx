import { ReactNode, useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

interface ParallaxProps {
  children: ReactNode;
  className?: string;
  /** Pixels of vertical drift across the scroll range. Default 60. */
  distance?: number;
  /** Scale factor at end (1 = no scale). Default 1.08 for subtle zoom. */
  scaleTo?: number;
}

/**
 * Subtle parallax for hero backgrounds, on laptops and larger only.
 * Phones get a still image: moving a large picture while scrolling makes mid-range Android stutter.
 */
export function Parallax({ children, className, distance = 60, scaleTo = 1.08 }: ParallaxProps) {
  const outer = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wide = window.matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const o = outer.current, i = inner.current;
      if (!o || !i) return;
      if (!wide.matches) {
        i.style.transform = "";
        return;
      }
      const r = o.getBoundingClientRect();
      const range = window.innerHeight + r.height;
      const p = Math.min(1, Math.max(0, (window.innerHeight - r.top) / range));
      i.style.transform = `translate3d(0, ${(p * distance).toFixed(1)}px, 0) scale(${(1 + p * (scaleTo - 1)).toFixed(4)})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [distance, scaleTo]);

  return (
    <div ref={outer} className={cn("relative overflow-hidden", className)}>
      <div ref={inner} className="absolute inset-0">
        {children}
      </div>
    </div>
  );
}
