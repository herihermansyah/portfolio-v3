"use client";

import * as React from "react";
import { Menu, X } from "lucide-react";

import { MotionPresence } from "@/animation";
import { CurrentStack } from "@/components/current-stack";
import { Logo } from "@/components/logo";
import { MenuNavigation } from "@/components/menu-navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/libs/utils";
import { Card } from "@/components/ui";

export interface HeaderProps {
  /** Controls desktop sidebar layout vs mobile top bar + drawer layout. */
  /** Optional class override for the outer container. */
  variant?: "desktop" | "mobile";
  className?: string;
}

/**
 * Responsive navigation Header matching `doc/navbar.jpeg`:
 * - Desktop: vertical sidebar stack (`Logo`, `MenuNavigation`, `CurrentStack`)
 * - Mobile:  top bar (`Logo` + hamburger toggle) with animated drawer
 */
export function Header({ variant = "desktop", className }: HeaderProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  if (variant === "desktop") {
    return (
      <Card className="h-full p-3 flex flex-col gap-5 overflow-hidden">
        <div className="flex flex-col gap-5">
          <Logo />
          <MenuNavigation />
        </div>

        <CurrentStack />
      </Card>
    );
  }

  return (
    <Card className="p-3">
      {/* Mobile top bar: logo on the left, hamburger trigger on the right */}
      <div className="flex items-center justify-between gap-3">
        <Logo />

        <Button
          variant="secondary"
          size="md"
          circle
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation-drawer"
          aria-label={
            isMenuOpen ? "Close navigation menu" : "Open navigation menu"
          }
        >
          {isMenuOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </Button>
      </div>

      {/* Collapsible mobile menu animated with MotionPresence */}
      <MotionPresence
        isOpen={isMenuOpen}
        id="mobile-navigation-drawer"
        className="flex flex-col gap-3 pt-2"
      >
        <MenuNavigation onNavigate={() => setIsMenuOpen(false)} />
        <CurrentStack />
      </MotionPresence>
    </Card>
  );
}
