import { useEffect, useRef, useState } from "react";

// Keep a buffer around the viewport so the next row is ready before it appears.
const listeners = new Map<Element, (visible: boolean) => void>();
const observer = new IntersectionObserver(entries => {
  for (const entry of entries) listeners.get(entry.target)?.(entry.isIntersecting);
}, { rootMargin: "650px 0px" });

export function useNearViewport() {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const element = ref.current!;
    listeners.set(element, setVisible);
    observer.observe(element);
    return () => {
      observer.unobserve(element);
      listeners.delete(element);
    };
  }, []);
  return { ref, visible };
}
