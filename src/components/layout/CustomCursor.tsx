"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap } from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

// Only for a real mouse/trackpad (not touch screens).
const FINE_POINTER = "(hover: hover) and (pointer: fine)";

function subscribeFinePointer(onChange: () => void) {
  const mql = window.matchMedia(FINE_POINTER);
  mql.addEventListener("change", onChange);
  return () => mql.removeEventListener("change", onChange);
}

// Links and buttons make the ring grow; text fields hide it so it never covers what you type.
const INTERACTIVE = "a, button, [role='button'], [data-cursor-hover]";
const TEXT_ENTRY = "input, textarea, select, [contenteditable='true']";

/**
 * Decorative ring + dot that follow the (still visible) system cursor.
 * Moves are applied straight to the DOM with gsap.quickTo, so mouse
 * movement never re-renders React; state changes only on hover changes.
 */
export default function CustomCursor() {
  const hasFinePointer = useSyncExternalStore(
    subscribeFinePointer,
    () => window.matchMedia(FINE_POINTER).matches,
    () => false, // server render: no cursor
  );
  const reduceMotion = usePrefersReducedMotion();
  const enabled = hasFinePointer && !reduceMotion;

  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);
  const [overTextField, setOverTextField] = useState(false);

  useEffect(() => {
    if (!enabled || !outerRef.current || !innerRef.current) return;

    // quickTo reuses one tween per axis instead of creating a tween per mousemove.
    const outerX = gsap.quickTo(outerRef.current, "x", { duration: 0.15, ease: "power2.out" });
    const outerY = gsap.quickTo(outerRef.current, "y", { duration: 0.15, ease: "power2.out" });
    const innerX = gsap.quickTo(innerRef.current, "x", { duration: 0.05, ease: "none" });
    const innerY = gsap.quickTo(innerRef.current, "y", { duration: 0.05, ease: "none" });

    const handleMove = (e: MouseEvent) => {
      outerX(e.clientX - 20);
      outerY(e.clientY - 20);
      innerX(e.clientX - 4);
      innerY(e.clientY - 4);
      setIsVisible(true); // no re-render once already true
    };

    const handleOver = (e: MouseEvent) => {
      const target = e.target as Element | null;
      setIsHovering(!!target?.closest(INTERACTIVE));
      setOverTextField(!!target?.closest(TEXT_ENTRY));
    };

    const hide = () => setIsVisible(false);

    document.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseover", handleOver, { passive: true });
    document.documentElement.addEventListener("mouseleave", hide);

    return () => {
      document.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.documentElement.removeEventListener("mouseleave", hide);
    };
  }, [enabled]);

  if (!enabled) return null;

  const opacity = isVisible && !overTextField ? 1 : 0;
  const color = isHovering ? "var(--accent-cyan)" : "var(--accent-violet)";

  return (
    <>
      {/* Outer ring */}
      <div
        ref={outerRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-99998"
        style={{
          width: 40,
          height: 40,
          borderRadius: "50%",
          border: `1.5px solid ${color}`,
          opacity,
          scale: isHovering ? 1.6 : 1,
          transition: "scale 0.3s ease, border-color 0.3s ease, opacity 0.3s ease",
          mixBlendMode: "difference",
        }}
      />
      {/* Inner dot */}
      <div
        ref={innerRef}
        aria-hidden="true"
        className="fixed top-0 left-0 pointer-events-none z-99999"
        style={{
          width: 8,
          height: 8,
          borderRadius: "50%",
          background: color,
          opacity,
          transition: "background 0.3s ease, opacity 0.2s ease",
        }}
      />
    </>
  );
}
