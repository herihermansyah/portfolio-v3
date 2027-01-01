import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import { cn } from "@/libs/utils";

/**
 * CVA (class-variance-authority) defines type-safe style variants.
 * Base classes handle neumorphic transitions, rounded-xl shape,
 * accessible focus-visible ring, and disabled interaction rules.
 */
const buttonVariants = cva(
  [
    "inline-flex shrink-0 items-center justify-center gap-2 font-sans font-medium whitespace-nowrap select-none",
    "rounded-xl transition-all duration-200 ease-out",
    "cursor-pointer active:scale-[1]",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base",
    "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 disabled:shadow-neo-sm disabled:text-neo-muted",
  ],
  {
    variants: {
      variant: {
        // Primary: soft raised surface matching "Save" / "Cancel" / "Small" in UI kit
        primary: [
          "bg-neo-base text-neo-dark shadow-neo-out",
          "hover:-translate-y-0.5 hover:shadow-neo-out-hover",
          "active:translate-y-0 active:shadow-neo-in",
        ],

        // Secondary: high-contrast dark pill matching "Get started" in UI kit
        secondary: [
          "bg-neo-dark text-neo-light shadow-neo-out",
          "hover:-translate-y-0.5 hover:shadow-neo-out-hover hover:opacity-95",
          "active:translate-y-0 active:shadow-neo-dark-in",
          "dark:text-neo-base dark:shadow-neo-out dark:active:shadow-neo-dark-in",
        ],
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-5 text-sm",
        lg: "h-12 px-7 text-base",
      },
      // Toggle equal width/height circular shape for icon-only buttons
      circle: {
        true: "rounded-full p-0 aspect-square",
        false: "",
      },
    },
    // Adjust square dimensions when both `circle` and `size` are active
    compoundVariants: [
      { circle: true, size: "sm", className: "h-9 w-9" },
      { circle: true, size: "md", className: "h-11 w-11" },
      { circle: true, size: "lg", className: "h-12 w-12" },
    ],
    // Defaults required by PRD: size = Small, variant = Primary
    defaultVariants: {
      variant: "primary",
      size: "sm",
      circle: false,
    },
  },
);

export interface ButtonProps
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  /** Shows a spinning loader and disables user interaction. */
  isLoading?: boolean;
  /** Optional icon rendered before button text. */
  leftIcon?: React.ReactNode;
  /** Optional icon rendered after button text. */
  rightIcon?: React.ReactNode;
}

/**
 * Reusable Neumorphic Button supporting primary/secondary variants,
 * three sizes, circle icon mode, icons, loading state, and forwardRef.
 */
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      circle,
      isLoading = false,
      leftIcon,
      rightIcon,
      disabled,
      type = "button",
      children,
      ...props
    },
    ref,
  ) => {
    const isDisabled = disabled || isLoading;

    return (
      <button
        ref={ref}
        type={type}
        disabled={isDisabled}
        aria-busy={isLoading || undefined}
        className={cn(buttonVariants({ variant, size, circle }), className)}
        {...props}
      >
        {isLoading ? (
          <>
            <Loader2
              className="size-4 shrink-0 animate-spin"
              aria-hidden="true"
            />
            {/* Preserve visible children only for non-circle buttons while loading */}
            {!circle && children}
          </>
        ) : (
          <>
            {leftIcon && (
              <span
                className="inline-flex shrink-0 items-center"
                aria-hidden="true"
              >
                {leftIcon}
              </span>
            )}
            {children}
            {rightIcon && (
              <span
                className="inline-flex shrink-0 items-center"
                aria-hidden="true"
              >
                {rightIcon}
              </span>
            )}
          </>
        )}
      </button>
    );
  },
);

Button.displayName = "Button";

export { Button, buttonVariants };
