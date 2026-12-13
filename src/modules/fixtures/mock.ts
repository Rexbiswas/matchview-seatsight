import type { TimelineGoalEvent } from "@/modules/live";
import type { League, Match, MatchStatus, Team } from "./schema";

export type StatusFilter = "all" | "live" | "upcoming" | "finished";

export interface MockVenue {
  id: number;
  providerId: string;
  name: string;
  city: string;
  capacity: number | null;
}

export interface MockMatch extends Match {
  league: League;
  homeTeam: Team;
  awayTeam: Team;
  venue: MockVenue;
  /** Display kickoff string in 24h local programme format (e.g., "20:00"). */
  kickoffLabel: string;
  /** Current minute when status === "live". */
  liveMinute?: number;
  /** Starting ticket price in EUR, or null when sold out / unavailable. */
  startingPriceEur: number | null;
  /** Whether tickets are sold out. */
  soldOut?: boolean;
  /** Goal events for the live/finished timeline. */
  goals: TimelineGoalEvent[];
}

export const MOCK_LEAGUES: League[] = [
  {
    id: 1,
    providerId: "mock-league-matchday",
    name: "Matchday League",
    country: "Lowlands",
    logoUrl: null,
  },
  {
    id: 2,
    providerId: "mock-league-northern-cup",
    name: "Northern Cup",
    country: "Northsea",
    logoUrl: null,
  },
];

export const MOCK_VENUES: MockVenue[] = [
  {
    id: 1,
    providerId: "mock-venue-north-stand",
    name: "North Stand Arena",
    city: "Amstelhaven",
    capacity: 48200,
  },
  {
    id: 2,
    providerId: "mock-venue-harbor-park",
    name: "Harbor Park",
    city: "Rottermeer",
    capacity: 36400,
  },
  {
    id: 3,
    providerId: "mock-venue-delta-ground",
    name: "Delta Ground",
    city: "Utrechtstad",
    capacity: 29800,
  },
];

export const MOCK_TEAMS: Team[] = [
  { id: 1, providerId: "mock-team-ams", name: "AMS United", shortName: "AU", logoUrl: null },
  { id: 2, providerId: "mock-team-maas", name: "Maas City FC", shortName: "MC", logoUrl: null },
  { id: 3, providerId: "mock-team-rhine", name: "Rhine Rovers", shortName: "RR", logoUrl: null },
  { id: 4, providerId: "mock-team-harbor", name: "Harbor FC", shortName: "HF", logoUrl: null },
  { id: 5, providerId: "mock-team-delta", name: "Delta Athletic", shortName: "DA", logoUrl: null },
  { id: 6, providerId: "mock-team-northgate", name: "Northgate Town", shortName: "NT", logoUrl: null },
  { id: 7, providerId: "mock-team-union", name: "Union Lakes", shortName: "UL", logoUrl: null },
  { id: 8, providerId: "mock-team-westbridge", name: "Westbridge", shortName: "WB", logoUrl: null },
  { id: 9, providerId: "mock-team-eastport", name: "Eastport SC", shortName: "ES", logoUrl: null },
  { id: 10, providerId: "mock-team-stonebridge", name: "Stonebridge", shortName: "SB", logoUrl: null },
];

const UPDATED_AT = new Date("2026-05-23T19:00:00.000Z");

export const MOCK_MATCHES: MockMatch[] = [
  {
    id: 1,
    providerId: "mock-match-1",
    leagueId: 1,
    season: 2026,
    round: "Matchday 17",
    homeTeamId: 1,
    awayTeamId: 2,
    venueId: 1,
    kickoffAt: new Date("2026-05-23T18:00:00.000Z"),
    status: "live",
    homeScore: 2,
    awayScore: 1,
    updatedAt: UPDATED_AT,
    league: MOCK_LEAGUES[0],
    homeTeam: MOCK_TEAMS[0],
    awayTeam: MOCK_TEAMS[1],
    venue: MOCK_VENUES[0],
    kickoffLabel: "18:00",
    liveMinute: 67,
    startingPriceEur: 55,
    goals: [
      { id: "g1", minute: 12, scorer: "Vos", side: "home" },
      { id: "g2", minute: 38, scorer: "Peeters", side: "away" },
      { id: "g3", minute: 64, scorer: "Owen", side: "home" },
    ],
  },
  {
    id: 2,
    providerId: "mock-match-2",
    leagueId: 1,
    season: 2026,
    round: "Matchday 17",
    homeTeamId: 3,
    awayTeamId: 4,
    venueId: 2,
    kickoffAt: new Date("2026-05-23T20:00:00.000Z"),
    status: "scheduled",
    homeScore: null,
    awayScore: null,
    updatedAt: UPDATED_AT,
    league: MOCK_LEAGUES[0],
    homeTeam: MOCK_TEAMS[2],
    awayTeam: MOCK_TEAMS[3],
    venue: MOCK_VENUES[1],
    kickoffLabel: "20:00",
    startingPriceEur: 45,
    goals: [],
  },
  {
    id: 3,
    providerId: "mock-match-3",
    leagueId: 2,
    season: 2026,
    round: "Quarter-final",
    homeTeamId: 5,
    awayTeamId: 6,
    venueId: 3,
    kickoffAt: new Date("2026-05-23T20:45:00.000Z"),
    status: "scheduled",
    homeScore: null,
    awayScore: null,
    updatedAt: UPDATED_AT,
    league: MOCK_LEAGUES[1],
    homeTeam: MOCK_TEAMS[4],
    awayTeam: MOCK_TEAMS[5],
    venue: MOCK_VENUES[2],
    kickoffLabel: "20:45",
    startingPriceEur: 38,
    goals: [],
  },
  {
    id: 4,
    providerId: "mock-match-4",
    leagueId: 2,
    season: 2026,
    round: "Quarter-final",
    homeTeamId: 7,
    awayTeamId: 8,
    venueId: 1,
    kickoffAt: new Date("2026-05-23T22:00:00.000Z"),
    status: "scheduled",
    homeScore: null,
    awayScore: null,
    updatedAt: UPDATED_AT,
    league: MOCK_LEAGUES[1],
    homeTeam: MOCK_TEAMS[6],
    awayTeam: MOCK_TEAMS[7],
    venue: MOCK_VENUES[0],
    kickoffLabel: "22:00",
    startingPriceEur: null,
    soldOut: true,
    goals: [],
  },
  {
    id: 5,
    providerId: "mock-match-5",
    leagueId: 1,
    season: 2026,
    round: "Matchday 17",
    homeTeamId: 9,
    awayTeamId: 10,
    venueId: 2,
    kickoffAt: new Date("2026-05-23T15:30:00.000Z"),
    status: "finished",
    homeScore: 1,
    awayScore: 1,
    updatedAt: UPDATED_AT,
    league: MOCK_LEAGUES[0],
    homeTeam: MOCK_TEAMS[8],
    awayTeam: MOCK_TEAMS[9],
    venue: MOCK_VENUES[1],
    kickoffLabel: "FT",
    startingPriceEur: null,
    goals: [],
  },
];

export function normalizeStatusFilter(raw?: string | string[]): StatusFilter {
  const value = Array.isArray(raw) ? raw[0] : raw;
  switch (value?.toLowerCase()) {
    case "live":
      return "live";
    case "upcoming":
      return "upcoming";
    case "finished":
      return "finished";
    default:
      return "all";
  }
}

export function matchesStatusGroup(
  status: MatchStatus,
  filter: StatusFilter
): boolean {
  if (filter === "all") return true;
  if (filter === "live") return status === "live";
  if (filter === "upcoming") return status === "scheduled";
  if (filter === "finished") return status === "finished";
  return true;
}

export function filterMatchesByStatus<T extends { status: MatchStatus }>(
  items: readonly T[],
  filter: StatusFilter
): T[] {
  return items.filter((item) => matchesStatusGroup(item.status, filter));
}

export function countMatchesByStatus<T extends { status: MatchStatus }>(
  items: readonly T[]
): Record<StatusFilter, number> {
  return {
    all: items.length,
    live: items.filter((m) => m.status === "live").length,
    upcoming: items.filter((m) => m.status === "scheduled").length,
    finished: items.filter((m) => m.status === "finished").length,
  };
}

export function getMockMatchById(id: number): MockMatch | null {
  return MOCK_MATCHES.find((m) => m.id === id) ?? null;
}
