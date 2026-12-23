import { CSSProperties, ReactNode, createContext, createElement, useContext, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Fade-and-rise when a block scrolls into view, using one IntersectionObserver and CSS transitions
// (see .reveal in index.css). Replaces framer-motion, which was the largest library sent to every visitor.

interface RevealState {
  shown: boolean;
  stagger: boolean;
  delay: number;
  next: () => number;
}

const RevealContext = createContext<RevealState | null>(null);

const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined" || prefersReducedMotion()) {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px 15% 0px", threshold: 0.01 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return { ref, shown };
}

interface ScrollRevealProps {
  children: ReactNode;
  className?: string;
  /** Seconds before the block starts to appear. */
  delay?: number;
  /** Distance in px the content travels in. Default 24. Set 0 for opacity-only. */
  y?: number;
  /** Reveal ScrollRevealItem children one after another. */
  stagger?: boolean;
  as?: "div" | "section" | "article" | "header" | "footer";
}

export function ScrollReveal({ children, className, delay = 0, y = 24, stagger = false, as = "div" }: ScrollRevealProps) {
  const { ref, shown } = useInView<HTMLElement>();
  const count = useRef(0);
  const state: RevealState = { shown, stagger, delay, next: () => count.current++ };
  // With stagger the items animate themselves; the wrapper stays visible.
  const style = { "--reveal-y": `${y}px`, transitionDelay: `${delay}s` } as CSSProperties;
  return (
    <RevealContext.Provider value={state}>
      {createElement(
        as,
        { ref, className: cn(!stagger && "reveal", !stagger && shown && "is-shown", className), style: stagger ? undefined : style },
        children,
      )}
    </RevealContext.Provider>
  );
}

/** A child item for use inside a stagger ScrollReveal. */
export function ScrollRevealItem({ children, className, y = 16 }: { children: ReactNode; className?: string; y?: number }) {
  const parent = useContext(RevealContext);
  const [index] = useState(() => (parent ? parent.next() : 0));
  const shown = parent ? parent.shown : true;
  const delay = parent?.stagger ? parent.delay + 0.05 + index * 0.08 : 0;
  return (
    <div
      className={cn("reveal reveal-item", shown && "is-shown", className)}
      style={{ "--reveal-y": `${y}px`, transitionDelay: `${delay}s` } as CSSProperties}
    >
      {children}
    </div>
  );
}
