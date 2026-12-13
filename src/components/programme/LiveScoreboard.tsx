"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import type { MockMatch } from "@/modules/fixtures";
import {
  formatStaleAge,
  type ConnectionState,
  type LiveGoalNotification,
} from "@/modules/live";
import { AnimatedArrow } from "./AnimatedArrow";
import { LiveDot } from "./LiveDot";
import { MatchTimeline } from "./MatchTimeline";

interface LiveScoreboardProps {
  match: MockMatch;
  connectionState: ConnectionState;
  lastUpdatedAt: number;
  lastGoal: LiveGoalNotification | null;
}

function RollingScore({ value }: { value: number }) {
  return (
    <span className="relative inline-flex h-[1.05em] min-w-[0.7em] items-center justify-end overflow-hidden font-sans text-[clamp(2.25rem,4.5vw,3rem)] font-semibold leading-none tabular-nums">
      <AnimatePresence mode="popLayout" initial={false}>
        <m.span
          key={value}
          initial={{ y: -24, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 24, opacity: 0 }}
          transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="inline-block"
        >
          {value}
        </m.span>
      </AnimatePresence>
    </span>
  );
}

export function LiveScoreboard({
  match,
  connectionState,
  lastUpdatedAt,
  lastGoal,
}: LiveScoreboardProps) {
  const minute = match.liveMinute ?? 0;
  const [nowTick, setNowTick] = useState(lastUpdatedAt);
  const [dismissedGoalId, setDismissedGoalId] = useState<string | null>(null);

  const activeGoal =
    lastGoal && lastGoal.matchId === match.id ? lastGoal : null;
  const showGoalBanner =
    activeGoal !== null && dismissedGoalId !== activeGoal.id;

  useEffect(() => {
    if (!activeGoal) return;
    const timeout = setTimeout(() => setDismissedGoalId(activeGoal.id), 3200);
    return () => clearTimeout(timeout);
  }, [activeGoal]);

  useEffect(() => {
    if (connectionState !== "stale" || !lastUpdatedAt) return;
    const timer = setInterval(() => setNowTick(Date.now()), 1000);
    return () => clearInterval(timer);
  }, [connectionState, lastUpdatedAt]);

  const homeJustScored = showGoalBanner && activeGoal?.side === "home";
  const awayJustScored = showGoalBanner && activeGoal?.side === "away";

  return (
    <section
      data-hero-intro
      aria-label="Featured live match scoreboard"
      className="flex flex-col justify-between rounded-[8px] bg-ink p-[clamp(1.25rem,3vw,2rem)] text-paper"
    >
      {/* Screen-reader goal announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {activeGoal
          ? `Goal! ${activeGoal.minute}th minute, ${activeGoal.scorer} scores for ${activeGoal.teamName}.`
          : ""}
      </div>

      <div>
        {/* Top meta & connection state row */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-[11px] font-semibold uppercase tracking-[0.08em]">
          <span className="inline-flex items-center gap-2 text-paper tabular-nums">
            <LiveDot
              ping={connectionState === "live"}
              colorClass={
                connectionState === "live"
                  ? "bg-signal"
                  : connectionState === "reconnecting"
                    ? "bg-amber-400"
                    : "bg-muted-on-ink"
              }
            />
            {connectionState === "live" && `LIVE · ${minute}'`}
            {connectionState === "reconnecting" && "Reconnecting..."}
            {connectionState === "stale" &&
              `Stale · ${formatStaleAge(lastUpdatedAt, Math.max(nowTick, lastUpdatedAt))}`}
          </span>
          <span className="text-muted-on-ink">
            {match.league.name} &middot; {match.round ?? `Season ${match.season}`}
          </span>
        </div>

        {/* Short Goal banner */}
        <AnimatePresence>
          {showGoalBanner && activeGoal && (
            <m.div
              key={activeGoal.id}
              role="status"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="mt-4 flex items-center justify-between rounded-[8px] bg-signal px-3.5 py-2 text-xs font-semibold text-ink tabular-nums"
            >
              <span>
                GOAL! {activeGoal.minute}&apos; {activeGoal.scorer}
              </span>
              <span>{activeGoal.teamName}</span>
            </m.div>
          )}
        </AnimatePresence>

        {/* Team rows */}
        <div className="mt-6 divide-y divide-white/12 border-y border-white/12">
          <div className="relative flex items-center justify-between gap-4 py-4 sm:py-5">
            <m.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: homeJustScored ? 0.14 : 0 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute inset-0 rounded-[4px] bg-signal"
            />
            <div className="relative flex min-w-0 items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs font-semibold tracking-wider text-paper"
              >
                {match.homeTeam.shortName ?? "HM"}
              </span>
              <span className="truncate font-serif text-[clamp(1.75rem,3.6vw,2.625rem)] leading-none tracking-tight">
                {match.homeTeam.name}
              </span>
            </div>
            <RollingScore value={match.homeScore ?? 0} />
          </div>

          <div className="relative flex items-center justify-between gap-4 py-4 sm:py-5">
            <m.div
              aria-hidden="true"
              initial={false}
              animate={{ opacity: awayJustScored ? 0.14 : 0 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-none absolute inset-0 rounded-[4px] bg-signal"
            />
            <div className="relative flex min-w-0 items-center gap-3.5">
              <span
                aria-hidden="true"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 text-xs font-semibold tracking-wider text-paper"
              >
                {match.awayTeam.shortName ?? "AW"}
              </span>
              <span className="truncate font-serif text-[clamp(1.75rem,3.6vw,2.625rem)] leading-none tracking-tight">
                {match.awayTeam.name}
              </span>
            </div>
            <RollingScore value={match.awayScore ?? 0} />
          </div>
        </div>
      </div>

      {/* 0–90' timeline */}
      <div className="mt-6">
        <MatchTimeline currentMinute={minute} goals={match.goals} />
      </div>

      {/* Mobile-only CTA button */}
      <div className="mt-5 md:hidden">
        <Link
          href={`/matches/${match.id}/seats`}
          className="group flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-signal px-6 py-3 text-sm font-semibold text-ink transition-opacity hover:opacity-90"
        >
          <span>Choose seats</span>
          <AnimatedArrow />
        </Link>
      </div>
    </section>
  );
}
