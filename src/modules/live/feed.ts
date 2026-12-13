import type { MockMatch } from "@/modules/fixtures";
import type { GoalSide } from "./timeline";

export type ConnectionState = "live" | "reconnecting" | "stale";

export interface LiveGoalNotification {
  id: string;
  matchId: number;
  minute: number;
  scorer: string;
  side: GoalSide;
  teamName: string;
}

export interface LiveFeedSnapshot {
  matches: readonly MockMatch[];
  connectionState: ConnectionState;
  lastUpdatedAt: number;
  lastGoal: LiveGoalNotification | null;
}

export interface LiveFeed {
  getSnapshot(): LiveFeedSnapshot;
  subscribe(listener: () => void): () => void;
  start(): void;
  stop(): void;
}

export interface SimulatedLiveFeedOptions {
  initialMatches: readonly MockMatch[];
  tickMs?: number;
  goalProbability?: number;
  rng?: () => number;
  now?: () => number;
}

const FICTIONAL_SCORERS = [
  "Vos",
  "Peeters",
  "Owen",
  "Bakker",
  "De Vries",
  "Koster",
  "Hendriks",
  "Meijer",
];

export function formatStaleAge(lastUpdatedAt: number, now: number): string {
  const seconds = Math.max(0, Math.floor((now - lastUpdatedAt) / 1000));
  return `last updated ${seconds}s ago`;
}

export class SimulatedLiveFeed implements LiveFeed {
  private snapshot: LiveFeedSnapshot;
  private listeners = new Set<() => void>();
  private timer: ReturnType<typeof setInterval> | null = null;
  private readonly tickMs: number;
  private readonly goalProbability: number;
  private readonly rng: () => number;
  private readonly now: () => number;
  private tickCount = 0;

  constructor(options: SimulatedLiveFeedOptions) {
    this.tickMs = options.tickMs ?? 3500;
    this.goalProbability = options.goalProbability ?? 0.06;
    this.rng = options.rng ?? Math.random;
    this.now = options.now ?? Date.now;
    this.snapshot = {
      matches: options.initialMatches.map((m) => ({
        ...m,
        goals: [...m.goals],
      })),
      connectionState: "live",
      lastUpdatedAt: this.now(),
      lastGoal: null,
    };
  }

  getSnapshot(): LiveFeedSnapshot {
    return this.snapshot;
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  start(): void {
    if (this.timer) return;
    this.timer = setInterval(() => {
      this.tick();
    }, this.tickMs);
  }

  stop(): void {
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
  }

  setConnectionState(state: ConnectionState): void {
    this.snapshot = {
      ...this.snapshot,
      connectionState: state,
    };
    this.emit();
  }

  /**
   * Advances live match minutes by 1 and optionally records a fictional goal.
   * Exposed publicly so tests can drive ticks deterministically.
   */
  tick(): void {
    this.tickCount += 1;
    const currentTime = this.now();
    let newestGoal: LiveGoalNotification | null = this.snapshot.lastGoal;

    const updatedMatches = this.snapshot.matches.map((match) => {
      if (match.status !== "live") {
        // Promote first scheduled match at tick 6 to demonstrate live reordering
        if (this.tickCount === 6 && match.id === 2) {
          return {
            ...match,
            status: "live" as const,
            liveMinute: 1,
            homeScore: 0,
            awayScore: 0,
            updatedAt: new Date(currentTime),
          };
        }
        return match;
      }

      const nextMinute = (match.liveMinute ?? 0) + 1;
      if (nextMinute >= 90) {
        return {
          ...match,
          status: "finished" as const,
          liveMinute: 90,
          kickoffLabel: "FT",
          updatedAt: new Date(currentTime),
        };
      }

      let homeScore = match.homeScore ?? 0;
      let awayScore = match.awayScore ?? 0;
      let goals = match.goals;

      if (goals.length < 6 && this.rng() < this.goalProbability) {
        const side: GoalSide = this.rng() < 0.55 ? "home" : "away";
        const scorerIndex = Math.floor(this.rng() * FICTIONAL_SCORERS.length);
        const scorer = FICTIONAL_SCORERS[scorerIndex] ?? "Vos";
        const goalId = `sim-${match.id}-${nextMinute}-${goals.length + 1}`;

        if (side === "home") {
          homeScore += 1;
        } else {
          awayScore += 1;
        }

        goals = [
          ...goals,
          { id: goalId, minute: nextMinute, scorer, side },
        ];

        newestGoal = {
          id: goalId,
          matchId: match.id,
          minute: nextMinute,
          scorer,
          side,
          teamName: side === "home" ? match.homeTeam.name : match.awayTeam.name,
        };
      }

      return {
        ...match,
        liveMinute: nextMinute,
        homeScore,
        awayScore,
        goals,
        updatedAt: new Date(currentTime),
      };
    });

    this.snapshot = {
      matches: updatedMatches,
      connectionState: "live",
      lastUpdatedAt: currentTime,
      lastGoal: newestGoal,
    };
    this.emit();
  }

  private emit(): void {
    for (const listener of this.listeners) {
      listener();
    }
  }
}
