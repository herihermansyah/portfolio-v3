"use client";

import * as React from "react";
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";

import { MotionThemeToggle } from "@/animation";
import { Switch } from "@/components/ui/switch";

const emptySubscribe = () => () => {};

/**
 * Hydration-safe light/dark theme switcher powered by `next-themes`,
 * the reusable `Switch` component, and `MotionThemeToggle` animation wrapper.
 */
export function ToggleTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  // React 19 hydration-safe mount check without setState inside useEffect
  const mounted = React.useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );

  if (!mounted) {
    return (
      <div
        aria-hidden="true"
        className="h-6 w-11 rounded-full bg-neo-base shadow-neo-sm-in"
      />
    );
  }

  const isDark = resolvedTheme === "dark";

  return (
    <Switch
      variant="primary"
      size="sm"
      checked={isDark}
      onCheckedChange={(checked) => setTheme(checked ? "dark" : "light")}
      aria-label={isDark ? "Switch to light theme" : "Switch to dark theme"}
      icon={
        <MotionThemeToggle themeKey={isDark ? "dark" : "light"}>
          {isDark ? (
            <Moon className="size-3" aria-hidden="true" />
          ) : (
            <Sun className="size-3" aria-hidden="true" />
          )}
        </MotionThemeToggle>
      }
    />
  );
}
