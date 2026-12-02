import type React from "react";

export type RippleTone = "ink" | "light" | "lime";

/**
 * Spawns a transient CSS click-ripple centered on the pointer (or element
 * center for keyboard activation) without triggering React state updates.
 */
export function triggerClickRipple(
  event: React.MouseEvent<HTMLElement>,
  tone: RippleTone = "ink",
) {
  if (
    typeof window === "undefined" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const host = event.currentTarget;
  const rect = host.getBoundingClientRect();
  if (rect.width === 0 || rect.height === 0) return;

  const isKeyboardClick = event.detail === 0;
  const x = isKeyboardClick ? rect.width / 2 : event.clientX - rect.left;
  const y = isKeyboardClick ? rect.height / 2 : event.clientY - rect.top;
  const diameter = Math.hypot(rect.width, rect.height) * 2;

  const ripple = document.createElement("span");
  ripple.setAttribute("aria-hidden", "true");
  ripple.className = `vault-ripple vault-ripple--${tone}`;
  ripple.style.width = `${diameter}px`;
  ripple.style.height = `${diameter}px`;
  ripple.style.left = `${x - diameter / 2}px`;
  ripple.style.top = `${y - diameter / 2}px`;

  host.appendChild(ripple);

  let removed = false;
  const cleanup = () => {
    if (removed) return;
    removed = true;
    ripple.remove();
  };

  ripple.addEventListener("animationend", cleanup, { once: true });
  window.setTimeout(cleanup, 520);
}
