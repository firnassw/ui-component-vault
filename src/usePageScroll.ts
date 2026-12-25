import { useEffect, useLayoutEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

let scroller: Lenis | undefined;

/** Lenis scrolls from the main thread, so leave it off on pages whose live previews keep that thread busy. */
export function usePageScroll(smooth: boolean) {
  useEffect(() => {
    if (!smooth) return;
    const motion = matchMedia("(prefers-reduced-motion: no-preference) and (any-pointer: fine)");
    function sync() {
      scroller?.destroy();
      scroller = motion.matches ? new Lenis({
        autoRaf: true,
        lerp: 0.16,
        syncTouch: false,
        stopInertiaOnNavigate: true,
        prevent: node => node.matches("dialog, .vault-menu, [data-native-scroll]"),
      }) : undefined;
    }
    sync();
    motion.addEventListener("change", sync);
    return () => {
      motion.removeEventListener("change", sync);
      scroller?.destroy();
      scroller = undefined;
    };
  }, [smooth]);
}

// Reposition only when a control changed while the toolbar was pinned.
export function useResultsStart(key: string) {
  const ref = useRef<HTMLDivElement>(null);
  const previous = useRef(key);
  useLayoutEffect(() => {
    if (previous.current === key) return;
    previous.current = key;
    const start = ref.current;
    if (!start) return;
    const header = document.querySelector(".site-header");
    const inset = header && getComputedStyle(header).position === "sticky" ? header.clientHeight : 0;
    const distance = start.getBoundingClientRect().top - inset;
    if (distance >= -1) return;
    const top = Math.max(0, window.scrollY + distance);
    if (scroller) {
      scroller.resize();
      scroller.scrollTo(top, { immediate: true });
    } else {
      window.scrollTo({ top, behavior: "instant" });
    }
  }, [key]);
  return ref;
}
