"use client";

import * as React from "react";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type HTMLMotionProps,
  type Transition,
  type Variants,
} from "motion/react";

import { cn } from "@/libs/utils";
import {
  animationPresets,
  createStaggerContainer,
  defaultViewport,
  exitFade,
  hoverLift,
  smoothLayout,
  tapScale,
  transitions,
  type AnimationPresetName,
  type TransitionPresetName,
} from "./presets";

/** Resolve a preset transition name or custom transition object. */
function resolveTransition(
  transition?: TransitionPresetName | Transition,
  delay?: number,
  duration?: number,
): Transition | undefined {
  const base =
    typeof transition === "string" ? transitions[transition] : transition;

  if (!base && delay === undefined && duration === undefined) {
    return undefined;
  }

  return {
    ...(base ?? transitions.smooth),
    ...(delay !== undefined ? { delay } : {}),
    ...(duration !== undefined ? { duration } : {}),
  };
}

/* -------------------------------------------------------------------------- */
/*                               1. MotionWrapper                             */
/* -------------------------------------------------------------------------- */

export interface MotionWrapperProps extends Omit<
  HTMLMotionProps<"div">,
  "transition" | "variants" | "tap"
> {
  /** Named preset from `src/animation/presets.ts` (default: `"fadeUp"`). */
  preset?: AnimationPresetName;
  /** Custom variants overriding the named preset when supplied. */
  variants?: Variants;
  /**
   * How the entrance animation triggers:
   * - `"inView"`  -> While In View (scroll reveal, default)
   * - `"mount"`   -> Enter / While Opening immediately on mount
   * - `"inherit"` -> Inherits `hidden` / `visible` / `exit` from a parent `MotionStagger`
   */
  trigger?: "inView" | "mount" | "inherit";
  /** Transition preset name or custom Motion transition object. */
  transition?: TransitionPresetName | Transition;
  /** Optional delay override in seconds. */
  delay?: number;
  /** Optional duration override in seconds. */
  duration?: number;
  /** Enable interactive `hoverLift` feedback on hover. */
  hover?: boolean;
  /** Enable tactile `tapScale` feedback on press/tap. */
  tap?: boolean;
  /** Enable `smoothLayout` animation when element size/position changes. */
  layout?: boolean;
  /** Trigger `whileInView` only once (default: `true`). */
  once?: boolean;
  /** Fraction of element visible before `whileInView` triggers (default: `0.2`). */
  amount?: number | "some" | "all";
}

/**
 * Core reusable Motion wrapper for Server Components.
 * Encapsulates `"use client"` so pages can stay Server Components while using
 * While In View, Enter/Opening, Hover, Tap, Layout, Exit, Tween, and Spring animations.
 */
export const MotionWrapper = React.forwardRef<
  HTMLDivElement,
  MotionWrapperProps
>(
  (
    {
      preset = "fadeUp",
      variants,
      trigger = "inView",
      transition,
      delay,
      duration,
      hover = false,
      tap = false,
      layout = false,
      once = defaultViewport.once,
      amount = defaultViewport.amount,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const selectedVariants = variants ?? animationPresets[preset];
    const resolvedTransition = resolveTransition(transition, delay, duration);

    // Map trigger mode to the matching Motion lifecycle props
    const triggerProps =
      trigger === "inView"
        ? {
            initial: "hidden",
            whileInView: "visible",
            exit: "exit",
            viewport: { once, amount },
          }
        : trigger === "mount"
          ? {
              initial: "hidden",
              animate: "visible",
              exit: "exit",
            }
          : {};

    return (
      <motion.div
        ref={ref}
        variants={selectedVariants}
        transition={resolvedTransition ?? (layout ? smoothLayout : undefined)}
        whileHover={hover ? hoverLift : undefined}
        whileTap={tap ? tapScale : undefined}
        layout={layout || undefined}
        className={className}
        {...triggerProps}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

MotionWrapper.displayName = "MotionWrapper";

/* -------------------------------------------------------------------------- */
/*                       2. MotionStagger & MotionItem                        */
/* -------------------------------------------------------------------------- */

export interface MotionStaggerProps extends Omit<
  HTMLMotionProps<"div">,
  "variants"
> {
  /** Delay between each direct `MotionItem` child (seconds). */
  stagger?: number;
  /** Initial delay before the first child animates (seconds). */
  delayChildren?: number;
  /** Trigger when scrolling into view (`"inView"`) or on mount (`"mount"`). */
  trigger?: "inView" | "mount";
  /** Trigger `whileInView` only once (default: `true`). */
  once?: boolean;
  /** Viewport intersection threshold (default: `0.15`). */
  amount?: number | "some" | "all";
}

/**
 * Orchestration container for sequential / staggered child animations.
 * Direct `MotionItem` children automatically inherit `hidden`, `visible`, and `exit`.
 */
export const MotionStagger = React.forwardRef<
  HTMLDivElement,
  MotionStaggerProps
>(
  (
    {
      stagger = 0.08,
      delayChildren = 0.05,
      trigger = "inView",
      once = true,
      amount = 0.15,
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const variants = React.useMemo(
      () => createStaggerContainer(stagger, delayChildren),
      [stagger, delayChildren],
    );

    const triggerProps =
      trigger === "inView"
        ? {
            initial: "hidden",
            whileInView: "visible",
            exit: "exit",
            viewport: { once, amount },
          }
        : {
            initial: "hidden",
            animate: "visible",
            exit: "exit",
          };

    return (
      <motion.div
        ref={ref}
        variants={variants}
        className={className}
        {...triggerProps}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

MotionStagger.displayName = "MotionStagger";

export interface MotionItemProps extends MotionWrapperProps {
  /** Defaults to `"inherit"` so it coordinates seamlessly with `MotionStagger`. */
  trigger?: "inView" | "mount" | "inherit";
}

/**
 * Child item designed for `MotionStagger` using Inheritance Transition.
 */
export const MotionItem = React.forwardRef<HTMLDivElement, MotionItemProps>(
  ({ trigger = "inherit", preset = "fadeUp", ...props }, ref) => (
    <MotionWrapper ref={ref} trigger={trigger} preset={preset} {...props} />
  ),
);

MotionItem.displayName = "MotionItem";

/* -------------------------------------------------------------------------- */
/*                              3. MotionPresence                             */
/* -------------------------------------------------------------------------- */

export interface MotionPresenceProps extends Omit<
  HTMLMotionProps<"div">,
  "variants"
> {
  /** Controls mount/unmount with smooth open & exit fade transitions. */
  isOpen: boolean;
  /** Optional custom variants (defaults to `exitFade`). */
  variants?: Variants;
  /** AnimatePresence mode (`"wait"`, `"sync"`, or `"popLayout"`). */
  mode?: "wait" | "sync" | "popLayout";
}

/**
 * Wrapper around `<AnimatePresence>` for While Opening and Exit Animations
 * (e.g., mobile menus, modals, alerts, or conditional panels).
 */
export const MotionPresence = React.forwardRef<
  HTMLDivElement,
  MotionPresenceProps
>(
  (
    {
      isOpen,
      variants = exitFade,
      mode = "wait",
      className,
      children,
      ...props
    },
    ref,
  ) => (
    <AnimatePresence mode={mode}>
      {isOpen && (
        <motion.div
          key="motion-presence-content"
          ref={ref}
          variants={variants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className={className}
          {...props}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  ),
);

MotionPresence.displayName = "MotionPresence";

/* -------------------------------------------------------------------------- */
/*                               4. MotionScroll                              */
/* -------------------------------------------------------------------------- */

export interface MotionScrollProps extends HTMLMotionProps<"div"> {
  /**
   * Scroll-linked animation mode:
   * - `"parallax"` -> subtle vertical offset tied to scroll
   * - `"fade"`     -> opacity reveal tied to scroll
   * - `"scale"`    -> subtle zoom tied to scroll
   * - `"progress"` -> horizontal scroll progress bar (`scaleX`)
   */
  effect?: "parallax" | "fade" | "scale" | "progress";
  /** Maximum pixel travel for `"parallax"` effect (default: `32`). */
  offset?: number;
}

/**
 * Scroll-linked animation wrapper (While Scrolling) using `useScroll` +
 * `useTransform` + `useSpring`. Respects `prefers-reduced-motion`.
 */
export const MotionScroll = React.forwardRef<HTMLDivElement, MotionScrollProps>(
  (
    { effect = "parallax", offset = 32, className, style, children, ...props },
    ref,
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const { scrollYProgress } = useScroll();
    const smoothProgress = useSpring(scrollYProgress, {
      stiffness: 180,
      damping: 30,
      restDelta: 0.001,
    });

    const y = useTransform(smoothProgress, [0, 1], [0, -offset]);
    const opacity = useTransform(
      smoothProgress,
      [0, 0.15, 0.85, 1],
      [0.85, 1, 1, 0.85],
    );
    const scale = useTransform(smoothProgress, [0, 0.5, 1], [0.98, 1, 0.99]);

    // When reduced motion is preferred, keep element static for comfort
    const motionStyle = prefersReducedMotion
      ? style
      : effect === "progress"
        ? { scaleX: smoothProgress, transformOrigin: "0% 50%", ...style }
        : effect === "fade"
          ? { opacity, ...style }
          : effect === "scale"
            ? { scale, ...style }
            : { y, ...style };

    return (
      <motion.div
        ref={ref}
        style={motionStyle}
        className={cn(
          effect === "progress" && "h-1 w-full bg-neo-dark",
          className,
        )}
        {...props}
      >
        {children}
      </motion.div>
    );
  },
);

MotionScroll.displayName = "MotionScroll";

/* -------------------------------------------------------------------------- */
/*                               5. MotionLayout                              */
/* -------------------------------------------------------------------------- */

export interface MotionLayoutProps extends HTMLMotionProps<"div"> {
  /** Custom layout transition (defaults to `smoothLayout`). */
  transition?: Transition;
}

/**
 * Dedicated wrapper for smooth layout shifts (tabs, filtered grids, accordions).
 */
export const MotionLayout = React.forwardRef<HTMLDivElement, MotionLayoutProps>(
  ({ transition = smoothLayout, className, children, ...props }, ref) => (
    <motion.div
      ref={ref}
      layout
      transition={transition}
      className={className}
      {...props}
    >
      {children}
    </motion.div>
  ),
);

MotionLayout.displayName = "MotionLayout";

/* -------------------------------------------------------------------------- */
/*                             6. MotionTypewriter                            */
/* -------------------------------------------------------------------------- */

export interface MotionTypewriterProps extends Omit<
  HTMLMotionProps<"span">,
  "children"
> {
  /** Text string to animate character by character. */
  text: string;
  /** Delay between characters in seconds (default: `0.035`). */
  speed?: number;
  /** Delay before typing begins in seconds (default: `0.1`). */
  delay?: number;
  /** Show a subtle blinking caret after the text (default: `true`). */
  showCursor?: boolean;
}

/**
 * Accessible Typewriter text animation.
 * Screen readers receive the full `aria-label`, while visual characters animate
 * sequentially and render instantly when `prefers-reduced-motion` is enabled.
 */
export const MotionTypewriter = React.forwardRef<
  HTMLSpanElement,
  MotionTypewriterProps
>(
  (
    {
      text,
      speed = 0.035,
      delay = 0.1,
      showCursor = true,
      className,
      ...props
    },
    ref,
  ) => {
    const prefersReducedMotion = useReducedMotion();
    const characters = React.useMemo(() => Array.from(text), [text]);

    if (prefersReducedMotion) {
      return (
        <span ref={ref} className={className}>
          {text}
        </span>
      );
    }

    return (
      <motion.span
        ref={ref}
        aria-label={text}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.4 }}
        variants={{
          hidden: {},
          visible: {
            transition: {
              staggerChildren: speed,
              delayChildren: delay,
            },
          },
        }}
        className={cn("inline-flex flex-wrap items-center", className)}
        {...props}
      >
        {characters.map((char, index) => (
          <motion.span
            key={`${index}-${char}`}
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0 },
              visible: { opacity: 1, transition: { duration: 0.01 } },
            }}
          >
            {char === " " ? "\u00A0" : char}
          </motion.span>
        ))}

        {showCursor && (
          <motion.span
            aria-hidden="true"
            className="ml-0.5 inline-block h-[1em] w-0.5 bg-current"
            animate={{ opacity: [1, 0, 1] }}
            transition={{
              duration: 0.9,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        )}
      </motion.span>
    );
  },
);

MotionTypewriter.displayName = "MotionTypewriter";

/* -------------------------------------------------------------------------- */
/*                            7. MotionThemeToggle                            */
/* -------------------------------------------------------------------------- */

export interface MotionThemeToggleProps extends HTMLMotionProps<"span"> {
  /** Key representing the current theme (e.g., `"light"` or `"dark"`). */
  themeKey: string;
}

/**
 * Smooth Theme Toggle icon transition wrapper.
 * Rotates, scales, and fades icons cleanly when switching between light and dark mode.
 */
export const MotionThemeToggle = React.forwardRef<
  HTMLSpanElement,
  MotionThemeToggleProps
>(({ themeKey, className, children, ...props }, ref) => (
  <AnimatePresence mode="wait" initial={false}>
    <motion.span
      ref={ref}
      key={themeKey}
      initial={{ opacity: 0, rotate: -45, scale: 0.75 }}
      animate={{ opacity: 1, rotate: 0, scale: 1 }}
      exit={{ opacity: 0, rotate: 45, scale: 0.75 }}
      transition={transitions.snappy}
      className={cn("inline-flex items-center justify-center", className)}
      {...props}
    >
      {children}
    </motion.span>
  </AnimatePresence>
));

MotionThemeToggle.displayName = "MotionThemeToggle";
