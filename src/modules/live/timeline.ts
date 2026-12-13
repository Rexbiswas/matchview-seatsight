export type GoalSide = "home" | "away";

export interface TimelineGoalEvent {
  id: string;
  minute: number;
  scorer: string;
  side: GoalSide;
}

export interface PositionedTimelineGoal extends TimelineGoalEvent {
  /** Clamped percentage (0..100) along the 0–90' timeline bar. */
  positionPercent: number;
}

export const MATCH_DURATION_MINUTES = 90;

/**
 * Maps a match minute to a clamped 0..100 percentage along a 90-minute timeline.
 */
export function computeTimelinePosition(minute: number): number {
  if (!Number.isFinite(minute)) {
    return 0;
  }
  const clamped = Math.max(0, Math.min(MATCH_DURATION_MINUTES, minute));
  return Math.round((clamped / MATCH_DURATION_MINUTES) * 10000) / 100;
}

/**
 * Computes timeline progress and positioned goal markers sorted by minute.
 */
export function buildMatchTimeline(
  currentMinute: number,
  goals: readonly TimelineGoalEvent[]
): {
  progressPercent: number;
  homeGoals: PositionedTimelineGoal[];
  awayGoals: PositionedTimelineGoal[];
} {
  const progressPercent = computeTimelinePosition(currentMinute);
  const positioned = [...goals]
    .sort((a, b) => a.minute - b.minute)
    .map((goal) => ({
      ...goal,
      positionPercent: computeTimelinePosition(goal.minute),
    }));

  return {
    progressPercent,
    homeGoals: positioned.filter((g) => g.side === "home"),
    awayGoals: positioned.filter((g) => g.side === "away"),
  };
}
