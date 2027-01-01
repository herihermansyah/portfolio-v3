import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/libs/utils";

/**
 * Neumorphic Badge variants for tech tags, skill categories,
 * employment types, and professional labels.
 * Uses monospace typography per PRD Section 5.4.
 */
const badgeVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-1.5 rounded-xl font-mono font-medium whitespace-nowrap",
    "transition-all duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base",
  ],
  {
    variants: {
      variant: {
        // Primary: high-contrast dark label
        primary: [
          "bg-neo-dark text-neo-light shadow-neo-sm",
          "dark:text-neo-base",
        ],
        // Secondary: soft raised neumorphic chip
        secondary: ["bg-neo-base text-neo-dark shadow-neo-sm"],
      },
      size: {
        sm: "px-2.5 py-0.5 text-[11px]",
        md: "px-3 py-1 text-xs",
        lg: "px-3.5 py-1.5 text-sm",
      },
    },
    // Defaults required by PRD: size = Small, variant = Primary
    defaultVariants: {
      variant: "primary",
      size: "sm",
    },
  },
);

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    VariantProps<typeof badgeVariants> {
  /** Optional leading icon rendered before badge text. */
  icon?: React.ReactNode;
}

/**
 * Reusable Neumorphic Badge for technology tags, skill categories,
 * employment types, and status labels. Supports forwardRef.
 */
const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, size, icon, children, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    >
      {icon && (
        <span className="inline-flex shrink-0 items-center" aria-hidden="true">
          {icon}
        </span>
      )}
      {children}
    </span>
  ),
);

Badge.displayName = "Badge";

export { Badge, badgeVariants };
