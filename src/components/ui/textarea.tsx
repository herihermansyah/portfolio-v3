"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/libs/utils";

/**
 * Inset neumorphic textarea variants matching "Notes" in UI kit.
 * Supports configurable size, resize behavior, and error styling.
 */
const textareaVariants = cva(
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
        sm: "min-h-24 px-3.5 py-2.5 text-sm",
        md: "min-h-32 px-4 py-3 text-sm",
        lg: "min-h-40 px-5 py-3.5 text-base",
      },
      resize: {
        none: "resize-none",
        vertical: "resize-y",
        horizontal: "resize-x",
        both: "resize",
      },
      hasError: {
        true: "ring-1 ring-neo-error focus-visible:ring-neo-error",
        false: "",
      },
    },
    defaultVariants: {
      size: "sm",
      resize: "vertical",
      hasError: false,
    },
  },
);

export interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    VariantProps<typeof textareaVariants> {
  /** Visible accessible label linked via htmlFor. */
  label?: string;
  /** Validation error message; activates error styling & aria-invalid. */
  error?: string;
  /** Supporting helper message shown when no error is present. */
  helperText?: string;
  /** Show live character counter (best paired with maxLength). */
  showCount?: boolean;
  /** Optional class override for the outer wrapper element. */
  wrapperClassName?: string;
}

/**
 * Reusable Neumorphic Textarea with inset surface, configurable resize/height,
 * optional character count, accessible validation messages, and forwardRef.
 */
const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  (
    {
      className,
      wrapperClassName,
      size,
      resize,
      hasError,
      label,
      error,
      helperText,
      showCount = false,
      id,
      value,
      defaultValue,
      maxLength,
      onChange,
      disabled,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const textareaId = id ?? generatedId;
    const messageId = `${textareaId}-message`;
    const isInvalid = Boolean(error) || Boolean(hasError);
    const feedback = error ?? helperText;

    // Track length for uncontrolled usage while deferring to `value` when controlled
    const [uncontrolledLength, setUncontrolledLength] = React.useState(
      () => String(defaultValue ?? "").length,
    );
    const charCount =
      value !== undefined ? String(value).length : uncontrolledLength;

    const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
      if (value === undefined) {
        setUncontrolledLength(event.target.value.length);
      }
      onChange?.(event);
    };

    return (
      <div className={cn("flex w-full flex-col gap-1.5", wrapperClassName)}>
        {label && (
          <label
            htmlFor={textareaId}
            className="text-sm font-medium text-neo-dark"
          >
            {label}
          </label>
        )}

        <textarea
          ref={ref}
          id={textareaId}
          disabled={disabled}
          value={value}
          defaultValue={defaultValue}
          maxLength={maxLength}
          onChange={handleChange}
          aria-invalid={isInvalid || undefined}
          aria-describedby={feedback ? messageId : undefined}
          className={cn(
            textareaVariants({ size, resize, hasError: isInvalid }),
            className,
          )}
          {...props}
        />

        {(feedback || showCount) && (
          <div className="flex items-center justify-between gap-3">
            {feedback ? (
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
            ) : (
              <span />
            )}

            {showCount && (
              <span className="font-mono text-xs text-neo-muted">
                {charCount}
                {maxLength !== undefined ? ` / ${maxLength}` : ""}
              </span>
            )}
          </div>
        )}
      </div>
    );
  },
);

Textarea.displayName = "Textarea";

export { Textarea, textareaVariants };
