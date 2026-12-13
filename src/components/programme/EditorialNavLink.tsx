"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import * as m from "motion/react-m";

interface EditorialNavLinkProps {
  href: string;
  label: string;
  active?: boolean;
  underlineId: string;
  suffix?: ReactNode;
  className?: string;
}

/**
 * Editorial nav link with dual-layer same-font text roll on hover/focus,
 * a sweeping hover hairline, and a shared-layout spring underline when active.
 */
export function EditorialNavLink({
  href,
  label,
  active = false,
  underlineId,
  suffix,
  className = "",
}: EditorialNavLinkProps) {
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={`group relative inline-flex min-h-[44px] items-center px-1 text-sm font-medium transition-colors ${
        active ? "text-ink" : "text-muted hover:text-ink"
      } ${className}`}
    >
      {/* Dual-layer text roll (same Inter Tight font, clean clip) */}
      <span className="relative inline-flex overflow-hidden leading-[1.2]">
        <span className="inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[120%] group-focus-visible:-translate-y-[120%]">
          {label}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-block translate-y-[120%] text-ink transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0 group-focus-visible:translate-y-0"
        >
          {label}
        </span>
      </span>

      {suffix}

      {/* Hover sweep underline for inactive links */}
      {!active && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-1 bottom-1.5 h-[2px] origin-left scale-x-0 bg-ink/40 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"
        />
      )}

      {/* Shared-element spring underline for active link */}
      {active && (
        <m.span
          layoutId={underlineId}
          aria-hidden="true"
          transition={{ type: "spring", stiffness: 460, damping: 34 }}
          className="pointer-events-none absolute inset-x-1 bottom-1.5 h-[2px] bg-ink"
        />
      )}
    </Link>
  );
}
