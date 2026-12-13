import { afterEach, describe, expect, it, vi } from "vitest";
import { MOCK_MATCHES } from "@/modules/fixtures";
import { formatStaleAge, SimulatedLiveFeed } from "@/modules/live";
import { isReducedMotionPreferred } from "@/components/programme/HomeSmoothScroll";

describe("SimulatedLiveFeed", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("ticks live match minutes and notifies subscribers", () => {
    let clock = 1_000_000;
    const feed = new SimulatedLiveFeed({
      initialMatches: MOCK_MATCHES,
      goalProbability: 0, // no goals
      now: () => clock,
    });

    const listener = vi.fn();
    const unsubscribe = feed.subscribe(listener);

    const before = feed.getSnapshot().matches.find((m) => m.id === 1);
    expect(before?.liveMinute).toBe(67);

    clock += 3500;
    feed.tick();

    const after = feed.getSnapshot().matches.find((m) => m.id === 1);
    expect(after?.liveMinute).toBe(68);
    expect(feed.getSnapshot().lastUpdatedAt).toBe(1_003_500);
    expect(listener).toHaveBeenCalledTimes(1);

    unsubscribe();
    feed.tick();
    expect(listener).toHaveBeenCalledTimes(1);
  });

  it("adds a goal and updates score and lastGoal when rng triggers", () => {
    const feed = new SimulatedLiveFeed({
      initialMatches: MOCK_MATCHES,
      goalProbability: 1, // guaranteed goal
      rng: () => 0.1, // home side, first scorer
      now: () => 2_000_000,
    });

    const initialLive = feed.getSnapshot().matches.find((m) => m.id === 1)!;
    const initialHomeScore = initialLive.homeScore ?? 0;
    const initialGoalCount = initialLive.goals.length;

    feed.tick();

    const snap = feed.getSnapshot();
    const updatedLive = snap.matches.find((m) => m.id === 1)!;
    expect(updatedLive.homeScore).toBe(initialHomeScore + 1);
    expect(updatedLive.goals).toHaveLength(initialGoalCount + 1);
    expect(snap.lastGoal?.matchId).toBe(1);
    expect(snap.lastGoal?.side).toBe("home");
  });

  it("handles live, reconnecting, and stale connection states", () => {
    const feed = new SimulatedLiveFeed({
      initialMatches: MOCK_MATCHES,
      now: () => 10_000,
    });

    expect(feed.getSnapshot().connectionState).toBe("live");

    feed.setConnectionState("reconnecting");
    expect(feed.getSnapshot().connectionState).toBe("reconnecting");

    feed.setConnectionState("stale");
    expect(feed.getSnapshot().connectionState).toBe("stale");
    expect(formatStaleAge(10_000, 22_000)).toBe("last updated 12s ago");
  });
});

describe("reduced motion preference detection", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("returns true when prefers-reduced-motion: reduce matches", () => {
    vi.stubGlobal("window", {
      matchMedia: vi.fn().mockReturnValue({ matches: true }),
    });
    expect(isReducedMotionPreferred()).toBe(true);
  });

  it("returns false when prefers-reduced-motion: reduce does not match", () => {
    vi.stubGlobal("window", {
      matchMedia: vi.fn().mockReturnValue({ matches: false }),
    });
    expect(isReducedMotionPreferred()).toBe(false);
  });
});
