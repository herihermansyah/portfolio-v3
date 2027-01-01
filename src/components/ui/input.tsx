"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/libs/utils";

/**
 * Inset neumorphic input variants matching "Email" & "Search" in UI kit.
 * Uses shadow-neo-in for depth and switches ring color on error/focus-visible.
 */
const inputVariants = cva(
  [
    "w-full rounded-xl bg-neo-base font-sans text-neo-dark shadow-neo-in",
    "placeholder:text-neo-muted/80",
    "transition-all duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base",
    "disabled:cursor-not-allowed disabled:opacity-55 disabled:shadow-neo-sm-in",
  ],
  {
    variants: {
      size: {
        sm: "h-9 px-3.5 text-sm",
        md: "h-11 px-4 text-sm",
        lg: "h-12 px-5 text-base",
      },
      // Error variant highlights border and focus ring for instant feedback
      hasError: {
        true: "ring-1 ring-neo-error focus-visible:ring-neo-error",
        false: "",
      },
    },
    defaultVariants: {
      size: "sm",
      hasError: false,
    },
  },
);

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size">,
    VariantProps<typeof inputVariants> {
  /** Visible accessible label linked to the input via htmlFor. */
  label?: string;
  /** Validation error message; activates error styling & aria-invalid. */
  error?: string;
  /** Supporting helper message shown when no error is present. */
  helperText?: string;
  /** Optional leading icon slot (e.g., Mail or Search icon). */
  leftIcon?: React.ReactNode;
  /** Optional trailing icon or action slot. */
  rightIcon?: React.ReactNode;
  /** Optional class override for the outer wrapper element. */
  wrapperClassName?: string;
}

/**
 * Reusable Neumorphic Input with label, inset surface, icons,
 * accessible validation messages, and forwardRef support.
 */
const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      wrapperClassName,
      size,
      hasError,
      label,
      error,
      helperText,
      leftIcon,
      rightIcon,
      id,
      type = "text",
      disabled,
      ...props
    },
    ref,
  ) => {
    // Generate a stable unique ID when caller does not supply one
    const generatedId = React.useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-message`;
    const isInvalid = Boolean(error) || Boolean(hasError);
    const feedback = error ?? helperText;

    return (
      <div className={cn("flex w-full flex-col gap-1.5", wrapperClassName)}>
        {label && (
          <label
            htmlFor={inputId}
            className="text-sm font-medium text-neo-dark"
          >
            {label}
          </label>
        )}

        <div className="relative flex w-full items-center">
          {leftIcon && (
            <span
              className="pointer-events-none absolute left-3.5 inline-flex items-center text-neo-muted"
              aria-hidden="true"
            >
              {leftIcon}
            </span>
          )}

          <input
            ref={ref}
            id={inputId}
            type={type}
            disabled={disabled}
            aria-invalid={isInvalid || undefined}
            aria-describedby={feedback ? messageId : undefined}
            className={cn(
              inputVariants({ size, hasError: isInvalid }),
              leftIcon && "pl-10",
              rightIcon && "pr-10",
              className,
            )}
            {...props}
          />

          {rightIcon && (
            <span className="absolute right-3.5 inline-flex items-center text-neo-muted">
              {rightIcon}
            </span>
          )}
        </div>

        {/* Accessible error or helper text linked via aria-describedby */}
        {feedback && (
          <p
            id={messageId}
            role={error ? "alert" : undefined}
            className={cn(
              "text-xs",
              error ? "font-medium text-neo-error" : "text-neo-muted",
            )}
          >
            {feedback}
          </p>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export { Input, inputVariants };
