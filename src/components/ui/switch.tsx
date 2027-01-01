"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/libs/utils";

/**
 * Switch track variants (pill shape matching UI kit "Notifications" & "Dark mode").
 * Uses `data-[state=checked]` attribute styling driven by React state.
 */
const switchTrackVariants = cva(
  [
    "relative inline-flex shrink-0 cursor-pointer items-center rounded-full p-0.5",
    "transition-all duration-200 ease-out",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base",
    "disabled:cursor-not-allowed disabled:opacity-50",
  ],
  {
    variants: {
      variant: {
        // Primary: dark filled track when checked (ideal for Dark mode toggle)
        primary: [
          "bg-neo-base shadow-neo-sm-in",
          "data-[state=checked]:bg-neo-dark data-[state=checked]:shadow-neo-dark-in",
        ],
        // Secondary: subtle raised/inset neumorphic surface in both states
        secondary: [
          "bg-neo-base shadow-neo-sm-in",
          "data-[state=checked]:bg-neo-light data-[state=checked]:shadow-neo-sm",
        ],
      },
      size: {
        sm: "h-6 w-11",
        md: "h-7 w-13",
        lg: "h-8 w-15",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "sm",
    },
  },
);

/**
 * Circular thumb variants paired with track sizes so horizontal translation
 * aligns cleanly inside the pill track with `p-0.5` padding.
 */
const switchThumbVariants = cva(
  [
    "pointer-events-none inline-flex items-center justify-center rounded-full",
    "bg-neo-light text-neo-dark shadow-neo-sm",
    "transition-transform duration-200 ease-out",
    "dark:bg-neo-base dark:text-neo-dark",
  ],
  {
    variants: {
      size: {
        sm: "size-5 translate-x-0 data-[state=checked]:translate-x-5",
        md: "size-6 translate-x-0 data-[state=checked]:translate-x-6",
        lg: "size-7 translate-x-0 data-[state=checked]:translate-x-7",
      },
    },
    defaultVariants: {
      size: "sm",
    },
  },
);

export interface SwitchProps
  extends Omit<
      React.ButtonHTMLAttributes<HTMLButtonElement>,
      "onChange" | "role"
    >,
    VariantProps<typeof switchTrackVariants> {
  /** Controlled checked state. */
  checked?: boolean;
  /** Initial checked state for uncontrolled usage. */
  defaultChecked?: boolean;
  /** Callback invoked when the user toggles the switch. */
  onCheckedChange?: (checked: boolean) => void;
  /** Icon rendered inside the thumb when unchecked (falls back to `icon`). */
  uncheckedIcon?: React.ReactNode;
  /** Icon rendered inside the thumb when checked (falls back to `icon`). */
  checkedIcon?: React.ReactNode;
  /** Shared icon rendered inside the thumb regardless of state. */
  icon?: React.ReactNode;
  /** Optional accessible label displayed beside the switch. */
  label?: string;
  /** Optional short description displayed under the label. */
  description?: string;
}

/**
 * Reusable Neumorphic Switch supporting controlled & uncontrolled modes,
 * accessible `role="switch"` semantics, keyboard toggle (Space/Enter),
 * smooth transition, and optional thumb icons (e.g., Sun / Moon).
 */
const Switch = React.forwardRef<HTMLButtonElement, SwitchProps>(
  (
    {
      className,
      variant,
      size,
      checked,
      defaultChecked = false,
      onCheckedChange,
      onClick,
      uncheckedIcon,
      checkedIcon,
      icon,
      label,
      description,
      disabled,
      id,
      ...props
    },
    ref,
  ) => {
    const generatedId = React.useId();
    const switchId = id ?? generatedId;

    // Support both controlled (`checked` prop) and uncontrolled (`defaultChecked`) modes
    const isControlled = checked !== undefined;
    const [uncontrolledChecked, setUncontrolledChecked] =
      React.useState(defaultChecked);
    const isChecked = isControlled ? checked : uncontrolledChecked;
    const state = isChecked ? "checked" : "unchecked";

    const handleClick = (event: React.MouseEvent<HTMLButtonElement>) => {
      if (!disabled) {
        const nextChecked = !isChecked;
        if (!isControlled) {
          setUncontrolledChecked(nextChecked);
        }
        onCheckedChange?.(nextChecked);
      }
      onClick?.(event);
    };

    const activeIcon = isChecked
      ? (checkedIcon ?? icon)
      : (uncheckedIcon ?? icon);

    const switchControl = (
      <button
        ref={ref}
        id={switchId}
        type="button"
        role="switch"
        aria-checked={isChecked}
        data-state={state}
        disabled={disabled}
        onClick={handleClick}
        className={cn(switchTrackVariants({ variant, size }), className)}
        {...props}
      >
        <span
          data-state={state}
          className={cn(switchThumbVariants({ size }))}
          aria-hidden="true"
        >
          {activeIcon && (
            <span className="inline-flex size-3.5 items-center justify-center">
              {activeIcon}
            </span>
          )}
        </span>
      </button>
    );

    // Return bare control when no label/description is provided
    if (!label && !description) {
      return switchControl;
    }

    return (
      <div className="inline-flex items-center justify-between gap-4">
        <label
          htmlFor={switchId}
          className={cn(
            "flex flex-col select-none",
            disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer",
          )}
        >
          {label && (
            <span className="text-sm font-medium text-neo-dark">{label}</span>
          )}
          {description && (
            <span className="text-xs text-neo-muted">{description}</span>
          )}
        </label>
        {switchControl}
      </div>
    );
  },
);

Switch.displayName = "Switch";

export { Switch, switchTrackVariants, switchThumbVariants };
