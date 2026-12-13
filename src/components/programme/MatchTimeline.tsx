"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import {
  buildMatchTimeline,
  type PositionedTimelineGoal,
  type TimelineGoalEvent,
} from "@/modules/live";

interface MatchTimelineProps {
  currentMinute: number;
  goals: readonly TimelineGoalEvent[];
}

function filterNonOverlappingLabels(
  goals: readonly PositionedTimelineGoal[],
  minGapPercent = 14
): PositionedTimelineGoal[] {
  const visible: PositionedTimelineGoal[] = [];
  for (const goal of goals) {
    const prev = visible[visible.length - 1];
    if (!prev || goal.positionPercent - prev.positionPercent >= minGapPercent) {
      visible.push(goal);
    }
  }
  return visible;
}

export function MatchTimeline({ currentMinute, goals }: MatchTimelineProps) {
  const { progressPercent, homeGoals, awayGoals } = buildMatchTimeline(
    currentMinute,
    goals
  );
  const visibleHomeLabels = filterNonOverlappingLabels(homeGoals);
  const visibleAwayLabels = filterNonOverlappingLabels(awayGoals);

  return (
    <div
      className="pt-4"
      aria-label={`Match timeline at ${currentMinute} minutes`}
    >
      {/* Home goal labels above the bar */}
      <div className="relative h-5 text-[11px] font-medium text-muted-on-ink tabular-nums">
        <AnimatePresence initial={false}>
          {visibleHomeLabels.map((goal) => (
            <m.span
              key={goal.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ left: `${goal.positionPercent}%` }}
              className="absolute bottom-0 -translate-x-1/2 whitespace-nowrap"
            >
              {goal.minute}&apos; {goal.scorer}
            </m.span>
          ))}
        </AnimatePresence>
      </div>

      {/* 0–90 minute progress track (GPU scaleX only) */}
      <div className="relative my-2.5 h-[3px] w-full rounded-full bg-white/15">
        <div
          data-timeline-bar
          className="h-full w-full origin-left rounded-full bg-paper transition-transform duration-500 ease-out"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
        <AnimatePresence initial={false}>
          {[...homeGoals, ...awayGoals].map((goal) => (
            <m.span
              key={goal.id}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              style={{ left: `${goal.positionPercent}%` }}
              title={`${goal.minute}' ${goal.scorer}`}
              className="absolute top-1/2 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-signal ring-2 ring-ink"
            />
          ))}
        </AnimatePresence>
      </div>

      {/* Away goal labels below the bar */}
      <div className="relative h-5 text-[11px] font-medium text-muted-on-ink tabular-nums">
        <AnimatePresence initial={false}>
          {visibleAwayLabels.map((goal) => (
            <m.span
              key={goal.id}
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              style={{ left: `${goal.positionPercent}%` }}
              className="absolute top-0 -translate-x-1/2 whitespace-nowrap"
            >
              {goal.minute}&apos; {goal.scorer}
            </m.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
