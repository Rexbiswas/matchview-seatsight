"use client";

import Link from "next/link";
import * as m from "motion/react-m";
import type { StatusFilter } from "@/modules/fixtures";

interface MobileNavProps {
  activeFilter?: StatusFilter;
}

export function MobileNav({ activeFilter = "all" }: MobileNavProps) {
  const isLive = activeFilter === "live";

  const items: ReadonlyArray<{
    label: string;
    href: string;
    active: boolean;
  }> = [
    { label: "Matches", href: "/", active: !isLive },
    { label: "Live", href: "/?status=live", active: isLive },
    { label: "Venues", href: "/#match-list", active: false },
    { label: "Tickets", href: "/#match-list", active: false },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md rounded-full border border-hairline bg-paper/85 p-1.5 shadow-lg backdrop-blur-md md:hidden"
    >
      <ul className="grid grid-cols-4 gap-1">
        {items.map((item) => (
          <li key={item.label} className="relative">
            <Link
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`relative z-10 flex min-h-[44px] items-center justify-center rounded-full px-3 text-xs font-medium transition-colors ${
                item.active ? "text-paper" : "text-muted hover:text-ink"
              }`}
            >
              {item.active && (
                <m.span
                  layoutId="mobile-nav-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                  className="absolute inset-0 -z-10 rounded-full bg-ink"
                />
              )}
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  );
}
