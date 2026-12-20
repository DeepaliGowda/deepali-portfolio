"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Gives its child a gentle idle float and an optional, subtle cursor-driven
 * tilt. The tilt only runs for fine pointers and is disabled for
 * `prefers-reduced-motion` (the CSS float is disabled globally for the same).
 */
export function FloatingTilt({
  children,
  maxTilt = 5,
  className,
}: {
  children: ReactNode;
  maxTilt?: number;
  className?: string;
}) {
  const tiltRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    const allowed = window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    if (!allowed.matches) return;

    let frame = 0;
    const onMove = (e: PointerEvent) => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect();
        // Normalised offset of the cursor from the device centre, clamped to [-1, 1]
        const dx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2)));
        const dy = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2)));
        el.style.setProperty("--tilt-y", `${dx * maxTilt}deg`);
        el.style.setProperty("--tilt-x", `${-dy * maxTilt}deg`);
      });
    };
    const reset = () => {
      el.style.setProperty("--tilt-x", "0deg");
      el.style.setProperty("--tilt-y", "0deg");
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", reset);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.removeEventListener("pointerleave", reset);
    };
  }, [maxTilt]);

  return (
    <div className={`device-float ${className ?? ""}`}>
      <div ref={tiltRef} className="device-tilt">
        {children}
      </div>
    </div>
  );
}
