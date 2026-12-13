import { describe, expect, it } from "vitest";
import {
  countMatchesByStatus,
  filterMatchesByStatus,
  MOCK_MATCHES,
  normalizeStatusFilter,
} from "@/modules/fixtures";
import {
  buildMatchTimeline,
  computeLeagueStandings,
  computeTimelinePosition,
} from "@/modules/live";
import { formatConvertedPrice } from "@/components/programme/currency";

describe("match timeline position math", () => {
  it("maps 0, 45, and 90 minutes to 0%, 50%, and 100%", () => {
    expect(computeTimelinePosition(0)).toBe(0);
    expect(computeTimelinePosition(45)).toBe(50);
    expect(computeTimelinePosition(90)).toBe(100);
  });

  it("clamps negative, stoppage-time (>90), and non-finite minutes", () => {
    expect(computeTimelinePosition(-5)).toBe(0);
    expect(computeTimelinePosition(94)).toBe(100);
    expect(computeTimelinePosition(Number.NaN)).toBe(0);
  });

  it("splits and sorts home goals above and away goals below", () => {
    const timeline = buildMatchTimeline(67, [
      { id: "g3", minute: 64, scorer: "Owen", side: "home" },
      { id: "g2", minute: 38, scorer: "Peeters", side: "away" },
      { id: "g1", minute: 12, scorer: "Vos", side: "home" },
    ]);

    expect(timeline.progressPercent).toBeCloseTo(74.44, 2);
    expect(timeline.homeGoals.map((g) => g.scorer)).toEqual(["Vos", "Owen"]);
    expect(timeline.awayGoals.map((g) => g.scorer)).toEqual(["Peeters"]);
    expect(timeline.awayGoals[0].positionPercent).toBeCloseTo(42.22, 2);
  });
});

describe("match status URL filter", () => {
  it("normalizes valid and unknown status query values", () => {
    expect(normalizeStatusFilter(undefined)).toBe("all");
    expect(normalizeStatusFilter("LIVE")).toBe("live");
    expect(normalizeStatusFilter("upcoming")).toBe("upcoming");
    expect(normalizeStatusFilter("finished")).toBe("finished");
    expect(normalizeStatusFilter(["live", "all"])).toBe("live");
    expect(normalizeStatusFilter("unknown")).toBe("all");
  });

  it("filters mock matches by status group and computes tab counts", () => {
    const counts = countMatchesByStatus(MOCK_MATCHES);
    expect(counts.all).toBe(MOCK_MATCHES.length);
    expect(counts.live).toBe(1);
    expect(counts.upcoming).toBe(3);
    expect(counts.finished).toBe(1);

    expect(filterMatchesByStatus(MOCK_MATCHES, "all")).toHaveLength(
      MOCK_MATCHES.length
    );
    expect(filterMatchesByStatus(MOCK_MATCHES, "live")).toHaveLength(1);
    expect(
      filterMatchesByStatus(MOCK_MATCHES, "upcoming").every(
        (m) => m.status === "scheduled"
      )
    ).toBe(true);
    expect(
      filterMatchesByStatus(MOCK_MATCHES, "finished").every(
        (m) => m.status === "finished"
      )
    ).toBe(true);
  });
});

describe("league standings computation", () => {
  it("computes and sorts points table rows from live and finished matches", () => {
    const standings = computeLeagueStandings(MOCK_MATCHES, 1);
    expect(standings.length).toBeGreaterThanOrEqual(4);
    expect(standings[0].points).toBeGreaterThanOrEqual(standings[1].points);
    expect(standings.some((row) => row.isLive)).toBe(true);
  });
});

describe("currency conversion helper", () => {
  it("converts and formats EUR prices to country currencies", () => {
    expect(formatConvertedPrice(55, "EUR")).toBe("€55");
    expect(formatConvertedPrice(55, "INR")).toBe("₹5,033");
    expect(formatConvertedPrice(55, "USD")).toBe("$59");
    expect(formatConvertedPrice(55, "GBP")).toBe("£47");
  });
});
