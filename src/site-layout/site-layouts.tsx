import * as React from "react";

import { Breadcrumb } from "@/components/breadcrumb";
import { ToggleTheme } from "@/components/toggle-theme";
import { Header } from "./header";
import { Card } from "@/components/ui";

export interface SiteLayoutsProps {
  children: React.ReactNode;
}

/**
 * Global site layout shell matching `doc/navbar.jpeg`:
 * - Desktop (`lg:`): sticky left `<aside>` sidebar + right `<main>` content area
 * - Mobile (`< lg`): sticky top `<header>` bar + `<main>` content area
 * Both views include a sticky utility bar (`Breadcrumb` + `ToggleTheme`) and `<footer>`.
 */
export function SiteLayouts({ children }: SiteLayoutsProps) {
  const currentYear = new Date().getFullYear();

  return (
    <div className="min-h-screen w-full bg-neo-base text-neo-dark transition-colors duration-200 h-screen overflow-hidden">
      <div className="mx-auto flex min-h-screen w-full flex-col lg:flex-row gap-3 p-4 lg:gap-6 lg:p-6 h-full">
        {/* Desktop view: sticky left sidebar */}
        <aside
          aria-label="Sidebar navigation"
          className="hidden lg:sticky lg:top-6 lg:left-0 lg:z-10 lg:block lg:h-[calc(100vh-3rem)] lg:w-64 lg:shrink-0"
        >
          <Header variant="desktop" />
        </aside>

        {/* Mobile view: sticky top header with hamburger menu */}
        <header className="sticky top-4 z-30 lg:hidden">
          <Header variant="mobile" />
        </header>

        {/* Main content column (shared by desktop & mobile) */}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col gap-3">
          {/* Sticky breadcrumb & theme toggle utility bar */}
          <Card className="sticky top-0 lg:top-0 z-20 flex items-center justify-between gap-4 px-5 py-3 ">
            <Breadcrumb />
            <ToggleTheme />
          </Card>

          {/* Page content */}
          <Card className="grow p-2 min-h-0 overflow-y-auto scrollbar-none px-5">
            {children}
          </Card>
        </main>
      </div>
    </div>
  );
}
