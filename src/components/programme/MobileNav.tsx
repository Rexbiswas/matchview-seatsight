"use client";

import Link from "next/link";
import * as m from "motion/react-m";
import type { StatusFilter } from "@/modules/fixtures";

export type MobileTabKey = "matches" | "live" | "venues" | "tickets";

interface MobileNavProps {
  activeFilter?: StatusFilter;
  activeRoute?: MobileTabKey;
}

export function MobileNav({
  activeFilter = "all",
  activeRoute,
}: MobileNavProps) {
  const activeTab: MobileTabKey =
    activeRoute ?? (activeFilter === "live" ? "live" : "matches");

  const items: ReadonlyArray<{
    key: MobileTabKey;
    label: string;
    href: string;
  }> = [
    { key: "matches", label: "Matches", href: "/" },
    { key: "live", label: "Live", href: "/?status=live" },
    { key: "venues", label: "Venues", href: "/stadiums" },
    { key: "tickets", label: "Tickets", href: "/tickets" },
  ];

  return (
    <nav
      aria-label="Mobile navigation"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md rounded-full border border-white/60 bg-paper/70 p-1.5 shadow-[0_12px_36px_rgba(17,17,16,0.14),inset_0_1px_1px_rgba(255,255,255,0.75)] ring-1 ring-ink/10 backdrop-blur-xl backdrop-saturate-150 md:hidden"
    >
      <ul className="relative grid grid-cols-4 gap-1">
        {items.map((item) => {
          const isActive = activeTab === item.key;
          return (
            <li key={item.key} className="relative">
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative z-10 flex min-h-[44px] items-center justify-center rounded-full px-3 text-xs font-medium transition-colors duration-200 ${
                  isActive ? "text-paper" : "text-ink/75 hover:text-ink"
                }`}
              >
                {isActive && (
                  <m.span
                    layoutId="mobile-nav-pill"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 30,
                      mass: 0.85,
                    }}
                    className="absolute inset-0 -z-10 rounded-full bg-ink shadow-[0_4px_14px_rgba(17,17,16,0.28)]"
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
