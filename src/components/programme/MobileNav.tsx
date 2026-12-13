"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import * as m from "motion/react-m";
import type { StatusFilter } from "@/modules/fixtures";

export type MobileTabKey = "matches" | "live" | "venues" | "tickets";

interface MobileNavProps {
  activeFilter?: StatusFilter;
  activeRoute?: MobileTabKey;
}

function TabIcon({ tab }: { tab: MobileTabKey }) {
  switch (tab) {
    case "matches":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <rect x="3" y="4.5" width="14" height="12" rx="2" stroke="currentColor" strokeWidth="1.5" />
          <path d="M3 8.5H17M7 2.5V5.5M13 2.5V5.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "live":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <circle cx="10" cy="10" r="2.2" fill="currentColor" />
          <path
            d="M6.2 13.8a5.4 5.4 0 0 1 0-7.6M13.8 6.2a5.4 5.4 0 0 1 0 7.6M3.8 16.2a8.8 8.8 0 0 1 0-12.4M16.2 3.8a8.8 8.8 0 0 1 0 12.4"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "venues":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <ellipse cx="10" cy="11.5" rx="7" ry="4.5" stroke="currentColor" strokeWidth="1.5" />
          <ellipse cx="10" cy="12" rx="3.8" ry="2" stroke="currentColor" strokeWidth="1.3" />
          <path d="M5 7V4.5M15 7V4.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case "tickets":
      return (
        <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-4 w-4">
          <path
            d="M3.5 6.5A1.5 1.5 0 0 1 5 5h10a1.5 1.5 0 0 1 1.5 1.5v1.8a1.7 1.7 0 0 0 0 3.4v1.8A1.5 1.5 0 0 1 15 15H5a1.5 1.5 0 0 1-1.5-1.5v-1.8a1.7 1.7 0 0 0 0-3.4V6.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path d="M12.5 5.5V14.5" stroke="currentColor" strokeWidth="1.3" strokeDasharray="2 2" />
        </svg>
      );
  }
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
    icon: ReactNode;
  }> = [
    { key: "matches", label: "Matches", href: "/", icon: <TabIcon tab="matches" /> },
    { key: "live", label: "Live", href: "/?status=live", icon: <TabIcon tab="live" /> },
    { key: "venues", label: "Venues", href: "/stadiums", icon: <TabIcon tab="venues" /> },
    { key: "tickets", label: "Tickets", href: "/tickets", icon: <TabIcon tab="tickets" /> },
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
                className={`relative z-10 flex min-h-[48px] flex-col items-center justify-center gap-0.5 rounded-full px-2 py-1 text-[11px] font-medium transition-colors duration-200 ${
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
                <span className="relative z-10">{item.icon}</span>
                <span className="relative z-10 leading-none">{item.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
