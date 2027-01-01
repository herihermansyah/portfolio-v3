import type {
  TargetAndTransition,
  Transition,
  Variants,
  ViewportOptions,
} from "motion/react";

/**
 * Shared transition presets for consistent movement and easing across the app.
 * Keep this file free of `"use client"` so presets can be imported anywhere.
 */
export const transitions = {
  /** Balanced cubic-bezier easing for everyday entrances and reveals. */
  smooth: {
    type: "tween",
    duration: 0.45,
    ease: [0.22, 1, 0.36, 1],
  } satisfies Transition,

  /** Explicit time-based tween animation. */
  tween: {
    type: "tween",
    duration: 0.5,
    ease: "easeInOut",
  } satisfies Transition,

  /** Physics-based spring for natural, tactile movement. */
  spring: {
    type: "spring",
    stiffness: 260,
    damping: 24,
    mass: 0.8,
  } satisfies Transition,

  /** Fast spring ideal for hover, tap, and micro-interactions. */
  snappy: {
    type: "spring",
    stiffness: 420,
    damping: 28,
  } satisfies Transition,

  /** Slower, calmer easing for hero elements or large surfaces. */
  gentle: {
    type: "tween",
    duration: 0.65,
    ease: [0.16, 1, 0.3, 1],
  } satisfies Transition,

  /** Crisp exit transition for unmounting components. */
  exit: {
    type: "tween",
    duration: 0.25,
    ease: [0.4, 0, 1, 1],
  } satisfies Transition,
} as const;

export type TransitionPresetName = keyof typeof transitions;

/**
 * Default viewport trigger options for scroll-reveal (`whileInView`) animations.
 * `once: true` avoids distracting re-animations and improves runtime performance.
 */
export const defaultViewport: ViewportOptions = {
  once: true,
  amount: 0.2,
};

/* -------------------------------------------------------------------------- */
/*                       11 Shared Animation Presets                          */
/* -------------------------------------------------------------------------- */

/** 1. Fade In — pure opacity reveal without movement. */
export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    transition: transitions.exit,
  },
};

/** 2. Fade Up — subtle upward reveal for sections and cards. */
export const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    y: 12,
    transition: transitions.exit,
  },
};

/** 3. Fade Down — subtle downward reveal for headers or banners. */
export const fadeDown: Variants = {
  hidden: { opacity: 0, y: -20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: transitions.exit,
  },
};

/** 4. Slide Left — enters from the right moving leftward. */
export const slideLeft: Variants = {
  hidden: { opacity: 0, x: 24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    x: -16,
    transition: transitions.exit,
  },
};

/** 5. Slide Right — enters from the left moving rightward. */
export const slideRight: Variants = {
  hidden: { opacity: 0, x: -24 },
  visible: {
    opacity: 1,
    x: 0,
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    x: 16,
    transition: transitions.exit,
  },
};

/** 6. Scale In — subtle zoom-in reveal for avatars, modals, and badges. */
export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.94 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: transitions.spring,
  },
  exit: {
    opacity: 0,
    scale: 0.96,
    transition: transitions.exit,
  },
};

/** 7. Stagger Children — parent orchestration container variant. */
export const staggerChildren: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
      when: "beforeChildren",
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
      when: "afterChildren",
    },
  },
};

/**
 * Helper to create a custom `staggerChildren` container variant
 * without duplicating variant objects across pages.
 */
export function createStaggerContainer(
  stagger = 0.08,
  delayChildren = 0.05,
): Variants {
  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: stagger,
        delayChildren,
        when: "beforeChildren",
      },
    },
    exit: {
      opacity: 0,
      transition: {
        staggerChildren: Math.max(stagger / 2, 0.02),
        staggerDirection: -1,
        when: "afterChildren",
      },
    },
  };
}

/** 8. Hover Lift — interactive hover target lifting element slightly upward. */
export const hoverLift: TargetAndTransition = {
  y: -4,
  transition: transitions.snappy,
};

/** 9. Tap Scale — tactile press feedback on click/tap. */
export const tapScale: TargetAndTransition = {
  scale: 0.97,
  transition: transitions.snappy,
};

/** 10. Smooth Layout — spring transition for `layout` prop changes. */
export const smoothLayout: Transition = {
  type: "spring",
  stiffness: 320,
  damping: 30,
  mass: 0.75,
};

/** 11. Exit Fade — clean fade-out for AnimatePresence unmounts. */
export const exitFade: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: transitions.smooth,
  },
  exit: {
    opacity: 0,
    transition: transitions.exit,
  },
};

/** Lookup map allowing wrapper components to select a preset by name. */
export const animationPresets = {
  fadeIn,
  fadeUp,
  fadeDown,
  slideLeft,
  slideRight,
  scaleIn,
  exitFade,
} as const;

export type AnimationPresetName = keyof typeof animationPresets;
