"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/libs/utils";

export interface MenuNavigationItem {
  title: string;
  link: string;
}

/**
 * Centralized navigation items matching the multipage sitemap in PRD Section 3.1.
 */
export const menuNavigationData: MenuNavigationItem[] = [
  { title: "Home", link: "/" },
  { title: "Skills", link: "/skills" },
  { title: "Projects", link: "/projects" },
  { title: "Experiences", link: "/experiences" },
  { title: "Services", link: "/services" },
  { title: "Contact", link: "/contact" },
];

export interface MenuNavigationProps {
  /** Optional callback fired when a link is clicked (closes mobile drawer). */
  onNavigate?: () => void;
  /** Optional class override for the outer <nav> element. */
  className?: string;
}

/**
 * Primary vertical navigation list rendered semantically (`nav > ul > li > Link`).
 * the exact Neumorphic appearance, hover, active, and focus-visible states.
 */
export function MenuNavigation({ onNavigate, className }: MenuNavigationProps) {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className={cn("w-full", className)}>
      <ul className="flex flex-col gap-3">
        {menuNavigationData.map((item) => {
          // Exact match for Home; prefix match for nested sub-routes
          const isActive =
            item.link === "/"
              ? pathname === "/"
              : pathname.startsWith(item.link);

          return (
            <li key={item.link}>
              <Link
                href={item.link}
                onClick={onNavigate}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "w-full flex justify-center rounded-xl h-10 items-center transition-all",
                  "bg-neo-base text-neo-dark",
                  isActive
                    ? "translate-y-0 shadow-neo-in"
                    : "shadow-neo-out hover:-translate-y-0.5 hover:shadow-neo-out-hover active:translate-y-0 active:shadow-neo-in",
                )}
              >
                {item.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
