"use client";

import { useEffect } from "react";
import { MotionConfig } from "framer-motion";
import { gsap } from "gsap";
import { usePrefersReducedMotion } from "@/hooks/usePrefersReducedMotion";

/**
 * Respects the OS "Reduce motion" setting across the whole site:
 * - Framer Motion: reducedMotion="user" drops transform/layout animations
 * - GSAP: the global timeline runs ~1000x faster, so every animation
 *   (loader, entrances, scroll reveals) jumps to its end state instantly
 * CSS animations are handled in globals.css.
 */
export default function MotionPreferences({ children }: { children: React.ReactNode }) {
  const reduceMotion = usePrefersReducedMotion();

  useEffect(() => {
    gsap.globalTimeline.timeScale(reduceMotion ? 1000 : 1);
  }, [reduceMotion]);

  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
