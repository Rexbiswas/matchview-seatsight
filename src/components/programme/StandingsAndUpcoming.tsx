"use client";

import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { MockMatch } from "@/modules/fixtures";
import { computeLeagueStandings } from "@/modules/live";
import { AnimatedArrow } from "./AnimatedArrow";
import { formatConvertedPrice } from "./currency";
import { useCurrency } from "./CurrencyProvider";
import { LiveDot } from "./LiveDot";

interface StandingsAndUpcomingProps {
  matches: readonly MockMatch[];
}

export function StandingsAndUpcoming({ matches }: StandingsAndUpcomingProps) {
  const { currency } = useCurrency();
  const standings = computeLeagueStandings(matches, 1);
  const upcomingMatches = matches.filter((m) => m.status === "scheduled");

  return (
    <section
      aria-label="League standings and upcoming matches"
      className="mt-4 grid grid-cols-1 gap-10 pb-28 md:pb-16 lg:grid-cols-[1.25fr_1fr] lg:gap-12"
    >
      {/* Left: Points Table */}
      <div>
        <div className="flex items-baseline justify-between gap-4 pb-4">
          <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.25rem)] leading-none tracking-tight text-ink">
            Points <span className="italic text-muted">Table</span>
          </h2>
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted">
            Matchday League
          </span>
        </div>

        <div className="overflow-x-auto border-y border-hairline">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-hairline text-[11px] font-semibold uppercase tracking-[0.06em] text-muted">
                <th className="py-3 pr-2 font-semibold">#</th>
                <th className="py-3 pr-3 font-semibold">Club</th>
                <th className="px-2 py-3 text-right font-semibold">P</th>
                <th className="hidden px-2 py-3 text-right font-semibold sm:table-cell">
                  W
                </th>
                <th className="hidden px-2 py-3 text-right font-semibold sm:table-cell">
                  D
                </th>
                <th className="hidden px-2 py-3 text-right font-semibold sm:table-cell">
                  L
                </th>
                <th className="px-2 py-3 text-right font-semibold">GD</th>
                <th className="py-3 pl-2 text-right font-semibold text-ink">
                  Pts
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-hairline">
              {standings.map((row, idx) => (
                <tr
                  key={row.teamId}
                  className="transition-colors hover:bg-ink/[0.03]"
                >
                  <td className="py-3.5 pr-2 text-xs font-medium text-muted tabular-nums">
                    {idx + 1}
                  </td>
                  <td className="py-3.5 pr-3 font-medium text-ink">
                    <span className="inline-flex items-center gap-2">
                      {row.isLive && (
                        <LiveDot size="sm" label="Currently playing live" />
                      )}
                      <span className="truncate">{row.teamName}</span>
                    </span>
                  </td>
                  <td className="px-2 py-3.5 text-right text-muted tabular-nums">
                    {row.played}
                  </td>
                  <td className="hidden px-2 py-3.5 text-right text-muted tabular-nums sm:table-cell">
                    {row.won}
                  </td>
                  <td className="hidden px-2 py-3.5 text-right text-muted tabular-nums sm:table-cell">
                    {row.drawn}
                  </td>
                  <td className="hidden px-2 py-3.5 text-right text-muted tabular-nums sm:table-cell">
                    {row.lost}
                  </td>
                  <td className="px-2 py-3.5 text-right text-muted tabular-nums">
                    {row.goalDiff > 0 ? `+${row.goalDiff}` : row.goalDiff}
                  </td>
                  <td className="py-3.5 pl-2 text-right font-semibold text-ink tabular-nums">
                    {row.points}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Right: Upcoming Matches */}
      <div>
        <div className="flex items-baseline justify-between gap-4 pb-4">
          <h2 className="font-serif text-[clamp(1.75rem,3.5vw,2.25rem)] leading-none tracking-tight text-ink">
            Upcoming <span className="italic text-muted">Fixtures</span>
          </h2>
          <span className="text-[11px] font-semibold uppercase tracking-[0.08em] text-muted tabular-nums">
            {upcomingMatches.length} scheduled
          </span>
        </div>

        {upcomingMatches.length === 0 ? (
          <div className="border-y border-hairline py-8 text-center text-sm text-muted">
            All today&apos;s fixtures are underway or finished.
          </div>
        ) : (
          <ul className="divide-y divide-hairline border-y border-hairline">
            <AnimatePresence initial={false} mode="popLayout">
              {upcomingMatches.map((match) => (
                <m.li
                  key={match.id}
                  layout
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-center justify-between gap-4 py-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs font-medium text-muted tabular-nums">
                      <span>{match.kickoffLabel}</span>
                      <span aria-hidden="true">&middot;</span>
                      <span className="truncate">{match.venue.name}</span>
                    </div>
                    <p className="mt-1 truncate text-base font-medium text-ink">
                      {match.homeTeam.name}{" "}
                      <span className="mx-1 font-serif italic text-muted">
                        v
                      </span>{" "}
                      {match.awayTeam.name}
                    </p>
                    <p className="mt-0.5 text-xs text-muted tabular-nums">
                      {match.league.name} &middot;{" "}
                      {match.soldOut
                        ? "Sold out"
                        : match.startingPriceEur !== null
                          ? `from ${formatConvertedPrice(match.startingPriceEur, currency)}`
                          : "TBA"}
                    </p>
                  </div>

                  <Link
                    href={`/matches/${match.id}/seats`}
                    aria-label={`Choose seats for ${match.homeTeam.name} vs ${match.awayTeam.name}`}
                    className="group inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-hairline bg-transparent text-ink transition-all duration-200 hover:scale-105 hover:border-ink hover:bg-ink hover:text-paper active:scale-95"
                  >
                    <AnimatedArrow />
                  </Link>
                </m.li>
              ))}
            </AnimatePresence>
          </ul>
        )}
      </div>
    </section>
  );
}
