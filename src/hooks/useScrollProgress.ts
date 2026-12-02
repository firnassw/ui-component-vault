import { useEffect, useState } from "react";
import type React from "react";

function getScrollTop(container: HTMLElement | null): number {
  return container ? container.scrollTop : window.scrollY;
}

function getMaxScroll(container: HTMLElement | null): number {
  if (container) {
    return Math.max(0, container.scrollHeight - container.clientHeight);
  }
  const doc = document.documentElement;
  return Math.max(0, doc.scrollHeight - window.innerHeight);
}

/**
 * Updates a scroll progress indicator via transform scaleX without React
 * re-renders per scroll frame, and tracks header elevation + back-to-top state.
 */
export function useScrollProgress(
  progressBarRef: React.RefObject<HTMLDivElement | null>,
  containerRef?: React.RefObject<HTMLElement | null>,
  active = true,
) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    if (!active) {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = "scaleX(0)";
      }
      return;
    }

    const container = containerRef?.current ?? null;
    const scrollTarget: EventTarget = container ?? window;
    let rafId: number | null = null;

    const update = () => {
      rafId = null;
      const scrollTop = getScrollTop(container);
      const maxScroll = getMaxScroll(container);
      const progress =
        maxScroll > 0 ? Math.min(1, Math.max(0, scrollTop / maxScroll)) : 0;

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress})`;
      }

      const nextScrolled = scrollTop > 16;
      const nextBackToTop = scrollTop > 480;
      setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
      setShowBackToTop((prev) =>
        prev === nextBackToTop ? prev : nextBackToTop,
      );
    };

    const scheduleUpdate = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(update);
    };

    scheduleUpdate();
    scrollTarget.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      scrollTarget.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [active, containerRef, progressBarRef]);

  return {
    isScrolled: active && isScrolled,
    showBackToTop: active && showBackToTop,
  };
}
