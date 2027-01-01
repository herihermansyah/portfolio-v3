"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/libs/utils";

/** Format a URL segment (e.g., `"about"` or `"my-page"`) into a readable label. */
function formatSegment(segment: string): string {
  return segment
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export interface BreadcrumbProps {
  /** Optional class override for the outer <nav> element. */
  className?: string;
}

/**
 * Dynamic text-link breadcrumb derived from the current App Router pathname.
 * Example: `/` -> `Portfolio / Home`, `/skills` -> `Portfolio / Skills`.
 */
export function Breadcrumb({ className }: BreadcrumbProps) {
  const pathname = usePathname();
  const segments = pathname.split("/").filter(Boolean);

  return (
    <nav
      aria-label="Breadcrumb"
      className={cn("font-sans text-sm text-neo-muted", className)}
    >
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link
            href="/"
            className="transition-colors duration-200 hover:text-neo-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base rounded-md"
          >
            Portfolio
          </Link>
        </li>

        <li aria-hidden="true" className="select-none text-neo-muted/60">
          /
        </li>

        {segments.length === 0 ? (
          <li>
            <Link
              href="/"
              aria-current="page"
              className="font-medium text-neo-dark transition-opacity duration-200 hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base rounded-md"
            >
              Home
            </Link>
          </li>
        ) : (
          segments.map((segment, index) => {
            const href = `/${segments.slice(0, index + 1).join("/")}`;
            const isLast = index === segments.length - 1;
            const label = formatSegment(segment);

            return (
              <li key={href} className="flex items-center gap-2">
                {index > 0 && (
                  <span
                    aria-hidden="true"
                    className="select-none text-neo-muted/60"
                  >
                    /
                  </span>
                )}
                <Link
                  href={href}
                  aria-current={isLast ? "page" : undefined}
                  className={cn(
                    "rounded-md transition-colors duration-200 hover:text-neo-dark",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base",
                    isLast && "font-medium text-neo-dark",
                  )}
                >
                  {label}
                </Link>
              </li>
            );
          })
        )}
      </ol>
    </nav>
  );
}
