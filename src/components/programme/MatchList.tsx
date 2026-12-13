"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { MockMatch, StatusFilter } from "@/modules/fixtures";
import { AnimatedArrow } from "./AnimatedArrow";
import { formatConvertedPrice, type CurrencyCode } from "./currency";
import { useCurrency } from "./CurrencyProvider";
import { EditorialNavLink } from "./EditorialNavLink";
import { LiveDot } from "./LiveDot";

interface MatchListProps {
  matches: readonly MockMatch[];
  activeFilter: StatusFilter;
  counts: Record<StatusFilter, number>;
}

const FILTER_TABS: ReadonlyArray<{
  key: StatusFilter;
  label: string;
  href: string;
}> = [
  { key: "all", label: "All", href: "/" },
  { key: "live", label: "Live", href: "/?status=live" },
  { key: "upcoming", label: "Upcoming", href: "/?status=upcoming" },
  { key: "finished", label: "Finished", href: "/?status=finished" },
];

function getPriceOrStatusLabel(
  match: MockMatch,
  currency: CurrencyCode
): string {
  if (match.status === "finished") return "Final";
  if (match.soldOut) return "Sold out";
  if (match.startingPriceEur !== null) {
    return `from ${formatConvertedPrice(match.startingPriceEur, currency)}`;
  }
  return "TBA";
}

export function MatchList({
  matches,
  activeFilter,
  counts,
}: MatchListProps) {
  const { currency } = useCurrency();
  return (
    <section
      id="match-list"
      aria-labelledby="today-heading"
      className="mt-12 pb-8 md:mt-14 md:pb-10"
    >
      {/* Section header */}
      <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5">
        <h2
          id="today-heading"
          className="font-serif text-[clamp(2rem,4.2vw,2.75rem)] leading-none tracking-tight text-ink"
        >
          Today <span className="italic text-muted">23 May</span>
        </h2>

        {/* Server-rendered status filter tabs */}
        <nav
          aria-label="Filter matches by status"
          className="flex flex-wrap items-center gap-2 sm:gap-5"
        >
          {FILTER_TABS.map((tab) => (
            <EditorialNavLink
              key={tab.key}
              href={tab.href}
              label={tab.label}
              active={activeFilter === tab.key}
              underlineId="match-filter-underline"
              suffix={
                <sup className="ml-1 text-[10px] tabular-nums">
                  {counts[tab.key]}
                </sup>
              }
            />
          ))}
        </nav>
      </div>

      {/* Hairline-divided match rows with enter/leave/reorder motion */}
      {matches.length === 0 ? (
        <div className="border-y border-hairline py-10 text-center text-sm text-muted">
          No matches found for this filter.
        </div>
      ) : (
        <ul className="divide-y divide-hairline border-y border-hairline">
          <AnimatePresence initial={false} mode="popLayout">
            {matches.map((match) => {
              const isLive = match.status === "live";
              const showScore =
                match.status === "live" || match.status === "finished";

              return (
                <m.li
                  key={match.id}
                  layout
                  data-match-row
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-between gap-4 py-4 sm:py-5"
                >
                  {/* Left: time or live minute */}
                  <div className="w-16 shrink-0 text-sm font-medium tabular-nums sm:w-20">
                    {isLive ? (
                      <span className="inline-flex items-center gap-1.5 font-semibold text-live-text">
                        <LiveDot size="sm" />
                        {match.liveMinute ?? 0}&apos;
                      </span>
                    ) : (
                      <span className="text-muted">{match.kickoffLabel}</span>
                    )}
                  </div>

                  {/* Center: teams + optional score */}
                  <div className="min-w-0 flex-1 md:grid md:grid-cols-[1.6fr_1fr_auto] md:items-center md:gap-6">
                    <div className="min-w-0">
                      <div className="flex flex-col text-base font-medium text-ink md:hidden">
                        <span className="truncate">
                          {match.homeTeam.name}
                          {showScore ? ` (${match.homeScore ?? 0})` : ""}
                        </span>
                        <span className="truncate text-muted">
                          {match.awayTeam.name}
                          {showScore ? ` (${match.awayScore ?? 0})` : ""}
                        </span>
                      </div>

                      <p className="hidden truncate text-[17px] font-medium text-ink md:block">
                        <span>{match.homeTeam.name}</span>
                        {showScore ? (
                          <span className="mx-3 font-semibold tabular-nums">
                            {match.homeScore ?? 0} &ndash;{" "}
                            {match.awayScore ?? 0}
                          </span>
                        ) : (
                          <span className="mx-2.5 font-serif italic text-muted">
                            v
                          </span>
                        )}
                        <span>{match.awayTeam.name}</span>
                      </p>
                    </div>

                    <p className="hidden truncate text-sm text-muted md:block">
                      {match.league.name}
                    </p>

                    <p className="hidden text-right text-sm font-medium text-muted tabular-nums md:block">
                      {getPriceOrStatusLabel(match, currency)}
                    </p>
                  </div>

                  {/* Right: 44px circular arrow action */}
                  <Link
                    href={`/matches/${match.id}/seats`}
                    aria-label={`Choose seats for ${match.homeTeam.name} vs ${match.awayTeam.name}`}
                    className={`group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border transition-all duration-200 hover:scale-105 active:scale-95 ${
                      isLive
                        ? "border-ink bg-ink text-paper hover:bg-signal hover:border-signal hover:text-ink"
                        : "border-hairline bg-transparent text-ink hover:border-ink hover:bg-ink hover:text-paper"
                    }`}
                  >
                    <AnimatedArrow />
                  </Link>
                </m.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </section>
  );
}
