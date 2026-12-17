"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** Shared spring + automatic respect for `prefers-reduced-motion`. */
export const SPRING = { type: "spring", stiffness: 380, damping: 30, mass: 0.8 } as const;

export function MotionProvider({ children }: { children: ReactNode }) {
  return (
    <MotionConfig reducedMotion="user" transition={SPRING}>
      {children}
    </MotionConfig>
  );
}
