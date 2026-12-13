"use client";

import type { MockMatch, StatusFilter } from "@/modules/fixtures";
import { useLiveMatches } from "@/modules/live";
import { LiveScoreboard } from "./LiveScoreboard";
import { MatchList } from "./MatchList";
import { StadiumPreview } from "./StadiumPreview";
import { StandingsAndUpcoming } from "./StandingsAndUpcoming";

interface LiveProgrammeProps {
  initialMatches: readonly MockMatch[];
  activeFilter: StatusFilter;
}

function filterByStatus(
  items: readonly MockMatch[],
  filter: StatusFilter
): MockMatch[] {
  if (filter === "all") return [...items];
  if (filter === "live") return items.filter((m) => m.status === "live");
  if (filter === "upcoming")
    return items.filter((m) => m.status === "scheduled");
  return items.filter((m) => m.status === "finished");
}

function countByStatus(
  items: readonly MockMatch[]
): Record<StatusFilter, number> {
  return {
    all: items.length,
    live: items.filter((m) => m.status === "live").length,
    upcoming: items.filter((m) => m.status === "scheduled").length,
    finished: items.filter((m) => m.status === "finished").length,
  };
}

export function LiveProgramme({
  initialMatches,
  activeFilter,
}: LiveProgrammeProps) {
  const { matches, connectionState, lastUpdatedAt, lastGoal } =
    useLiveMatches(initialMatches);

  // Keep live matches ordered at the top when a scheduled match goes live
  const orderedMatches = [...matches].sort((a, b) => {
    if (a.status === "live" && b.status !== "live") return -1;
    if (a.status !== "live" && b.status === "live") return 1;
    return 0;
  });

  const filteredMatches = filterByStatus(orderedMatches, activeFilter);
  const counts = countByStatus(orderedMatches);
  const featuredMatch =
    orderedMatches.find((m) => m.status === "live") ?? orderedMatches[0];

  return (
    <main className="mx-auto w-full max-w-[1200px] flex-1 px-4 pt-6 sm:px-6 md:pt-8 lg:px-8">
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <LiveScoreboard
          match={featuredMatch}
          connectionState={connectionState}
          lastUpdatedAt={lastUpdatedAt}
          lastGoal={lastGoal}
        />
        <StadiumPreview match={featuredMatch} />
      </div>

      <MatchList
        matches={filteredMatches}
        activeFilter={activeFilter}
        counts={counts}
      />

      <StandingsAndUpcoming matches={orderedMatches} />
    </main>
  );
}
