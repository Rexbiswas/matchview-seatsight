"use client";

import { useEffect, useState } from "react";
import type { MockMatch } from "@/modules/fixtures";
import {
  SimulatedLiveFeed,
  type ConnectionState,
  type LiveFeedSnapshot,
  type LiveGoalNotification,
} from "./feed";

export interface UseLiveMatchesResult {
  matches: readonly MockMatch[];
  connectionState: ConnectionState;
  lastUpdatedAt: number;
  lastGoal: LiveGoalNotification | null;
}

export function useLiveMatches(
  initialMatches: readonly MockMatch[]
): UseLiveMatchesResult {
  const [snapshot, setSnapshot] = useState<LiveFeedSnapshot>(() => ({
    matches: initialMatches,
    connectionState: "live",
    lastUpdatedAt: 0,
    lastGoal: null,
  }));

  useEffect(() => {
    const feed = new SimulatedLiveFeed({ initialMatches });
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const unsubscribe = feed.subscribe(() => {
      setSnapshot(feed.getSnapshot());
    });

    // Respect prefers-reduced-motion: no continuous animation/tick loops
    if (!prefersReduced) {
      feed.start();
    }

    return () => {
      unsubscribe();
      feed.stop();
    };
  }, [initialMatches]);

  return snapshot;
}
