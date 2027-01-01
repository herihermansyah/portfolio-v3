import Image from "next/image";
import Link from "next/link";

import { cn } from "@/libs/utils";

export interface LogoProps {
  /** Optional class override for the outer link container. */
  className?: string;
}

/**
 * Brand logo showing the author's circular profile image, name, and role.
 * - Mobile:  horizontal row (`flex items-center gap-3`)
 * - Desktop: centered vertical stack (`lg:flex-col lg:justify-center lg:gap-3`)
 * Clicking navigates back to the homepage (`/`).
 */
export function Logo({ className }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="Heri Hermansyah — Go to Home"
      className={cn(
        "group flex items-center gap-3 rounded-xl transition-opacity duration-200 hover:opacity-90",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-neo-ring focus-visible:ring-offset-2 focus-visible:ring-offset-neo-base",
        "lg:flex-col lg:justify-center lg:gap-3 lg:text-center",
        className,
      )}
    >
      {/* Circular neumorphic avatar container */}
      <div className="relative size-11 shrink-0 overflow-hidden rounded-full bg-neo-base p-0.5 shadow-neo-sm lg:size-20">
        <Image
          src="/author.webp"
          alt="Heri Hermansyah portrait"
          fill
          sizes="(min-width: 1024px) 80px, 44px"
          priority
          className="rounded-full object-cover"
        />
      </div>

      {/* Author identity text stack */}
      <div className="flex flex-col gap-0.5 lg:gap-1">
        <h1 className="font-heading text-base font-bold leading-tight text-neo-dark lg:text-lg">
          Heri Hermansyah
        </h1>
        <h2 className="font-sans text-xs font-medium text-neo-muted lg:text-sm">
          Frontend Development
        </h2>
      </div>
    </Link>
  );
}
