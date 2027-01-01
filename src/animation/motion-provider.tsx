"use client";

import * as React from "react";
import { MotionConfig } from "motion/react";

import { transitions } from "./presets";

export interface MotionProviderProps {
  children: React.ReactNode;
}

/**
 * Global Motion configuration boundary.
 * Place once in `src/app/layout.tsx` so all descendants automatically
 * respect the user's `prefers-reduced-motion` OS setting and share a
 * default smooth transition without making pages Client Components.
 */
export function MotionProvider({ children }: MotionProviderProps) {
  return (
    <MotionConfig reducedMotion="user" transition={transitions.smooth}>
      {children}
    </MotionConfig>
  );
}

MotionProvider.displayName = "MotionProvider";
