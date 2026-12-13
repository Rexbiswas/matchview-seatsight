import type { MockMatch } from "@/modules/fixtures";

export interface StandingRow {
  teamId: number;
  teamName: string;
  shortName: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  goalDiff: number;
  points: number;
  isLive: boolean;
}

/**
 * Baseline prior-matchday records (Matchdays 1–16) for fictional Matchday League clubs
 * so the Matchday 17 table reflects a full season and updates live with current fixtures.
 */
const BASELINE_RECORDS: Record<
  number,
  { played: number; won: number; drawn: number; lost: number; goalDiff: number }
> = {
  1: { played: 16, won: 11, drawn: 3, lost: 2, goalDiff: 18 }, // AMS United
  2: { played: 16, won: 10, drawn: 3, lost: 3, goalDiff: 14 }, // Maas City FC
  3: { played: 16, won: 9, drawn: 4, lost: 3, goalDiff: 11 }, // Rhine Rovers
  4: { played: 16, won: 8, drawn: 4, lost: 4, goalDiff: 6 }, // Harbor FC
  9: { played: 16, won: 6, drawn: 5, lost: 5, goalDiff: -2 }, // Eastport SC
  10: { played: 16, won: 5, drawn: 4, lost: 7, goalDiff: -7 }, // Stonebridge
};

export function computeLeagueStandings(
  matches: readonly MockMatch[],
  leagueId = 1
): StandingRow[] {
  const table = new Map<number, StandingRow>();

  for (const match of matches) {
    if (match.leagueId !== leagueId) continue;

    for (const team of [match.homeTeam, match.awayTeam]) {
      if (!table.has(team.id)) {
        const base = BASELINE_RECORDS[team.id] ?? {
          played: 0,
          won: 0,
          drawn: 0,
          lost: 0,
          goalDiff: 0,
        };
        table.set(team.id, {
          teamId: team.id,
          teamName: team.name,
          shortName: team.shortName ?? team.name.slice(0, 2).toUpperCase(),
          played: base.played,
          won: base.won,
          drawn: base.drawn,
          lost: base.lost,
          goalDiff: base.goalDiff,
          points: base.won * 3 + base.drawn,
          isLive: false,
        });
      }
    }

    if (match.status === "live" || match.status === "finished") {
      const home = table.get(match.homeTeamId);
      const away = table.get(match.awayTeamId);
      if (!home || !away) continue;

      const hs = match.homeScore ?? 0;
      const as = match.awayScore ?? 0;

      home.played += 1;
      away.played += 1;
      home.goalDiff += hs - as;
      away.goalDiff += as - hs;

      if (match.status === "live") {
        home.isLive = true;
        away.isLive = true;
      }

      if (hs > as) {
        home.won += 1;
        home.points += 3;
        away.lost += 1;
      } else if (hs < as) {
        away.won += 1;
        away.points += 3;
        home.lost += 1;
      } else {
        home.drawn += 1;
        away.drawn += 1;
        home.points += 1;
        away.points += 1;
      }
    }
  }

  return [...table.values()].sort((a, b) => {
    if (b.points !== a.points) return b.points - a.points;
    if (b.goalDiff !== a.goalDiff) return b.goalDiff - a.goalDiff;
    if (b.won !== a.won) return b.won - a.won;
    return a.teamName.localeCompare(b.teamName);
  });
}
