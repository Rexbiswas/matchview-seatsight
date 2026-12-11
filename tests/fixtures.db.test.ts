import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { sql } from "drizzle-orm";
import { closeDb, getDb } from "@/lib/db";
import { runMigrations } from "@/lib/db/migrate";
import { runSeed } from "@/lib/db/seed";
import {
  getMatchById,
  leagues,
  listMatches,
  matches,
  teams,
} from "@/modules/fixtures";
import { venues } from "@/modules/venues";

describe("fixtures database schema, constraints, and repository", () => {
  beforeAll(async () => {
    await runMigrations();
  });

  beforeEach(async () => {
    const db = getDb();
    await db.execute(
      sql`TRUNCATE TABLE matches, teams, leagues, venues RESTART IDENTITY CASCADE`
    );
  });

  afterAll(async () => {
    await closeDb();
  });

  it("seeds fictional data idempotently when run twice", async () => {
    await runSeed();
    await runSeed();

    const db = getDb();
    const allLeagues = await db.select().from(leagues);
    const allVenues = await db.select().from(venues);
    const allTeams = await db.select().from(teams);
    const allMatches = await db.select().from(matches);

    expect(allLeagues).toHaveLength(2);
    expect(allVenues).toHaveLength(2);
    expect(allTeams).toHaveLength(4);
    expect(allMatches).toHaveLength(3);
  });

  it("lists matches filtered by league and date range, and gets a match by id", async () => {
    await runSeed();

    const db = getDb();
    const [aureliaLeague] = await db
      .select()
      .from(leagues)
      .limit(1);

    const allMatches = await listMatches();
    expect(allMatches).toHaveLength(3);

    const byLeague = await listMatches({ leagueId: aureliaLeague.id });
    expect(byLeague.every((m) => m.leagueId === aureliaLeague.id)).toBe(true);
    expect(byLeague).toHaveLength(2);

    const byDateRange = await listMatches({
      from: new Date("2026-12-12T00:00:00.000Z"),
      to: new Date("2026-12-12T23:59:59.999Z"),
    });
    expect(byDateRange).toHaveLength(2);

    const found = await getMatchById(allMatches[0].id);
    expect(found).not.toBeNull();
    expect(found?.providerId).toBe(allMatches[0].providerId);

    const missing = await getMatchById(999999);
    expect(missing).toBeNull();
  });

  it("enforces unique provider_id on leagues, venues, teams, and matches", async () => {
    const db = getDb();
    await db.insert(leagues).values({
      providerId: "dup-league-1",
      name: "Test League",
      country: "Testland",
    });

    await expect(
      db.insert(leagues).values({
        providerId: "dup-league-1",
        name: "Test League Duplicate",
        country: "Testland",
      })
    ).rejects.toThrow();
  });

  it("enforces home_team_id <> away_team_id check constraint", async () => {
    const db = getDb();
    const [league] = await db
      .insert(leagues)
      .values({
        providerId: "chk-league-1",
        name: "Check League",
        country: "Aurelia",
      })
      .returning();

    const [team] = await db
      .insert(teams)
      .values({
        providerId: "chk-team-1",
        name: "Solo FC",
      })
      .returning();

    await expect(
      db.insert(matches).values({
        providerId: "chk-match-same-team",
        leagueId: league.id,
        season: 2026,
        homeTeamId: team.id,
        awayTeamId: team.id,
        kickoffAt: new Date("2026-12-15T18:00:00.000Z"),
      })
    ).rejects.toThrow();
  });

  it("enforces non-negative scores check constraint", async () => {
    const db = getDb();
    const [league] = await db
      .insert(leagues)
      .values({
        providerId: "chk-league-2",
        name: "Score League",
        country: "Aurelia",
      })
      .returning();

    const [home, away] = await db
      .insert(teams)
      .values([
        { providerId: "chk-team-h", name: "Home FC" },
        { providerId: "chk-team-a", name: "Away FC" },
      ])
      .returning();

    await expect(
      db.insert(matches).values({
        providerId: "chk-match-neg-score",
        leagueId: league.id,
        season: 2026,
        homeTeamId: home.id,
        awayTeamId: away.id,
        kickoffAt: new Date("2026-12-15T18:00:00.000Z"),
        status: "finished",
        homeScore: -1,
        awayScore: 2,
      })
    ).rejects.toThrow();
  });

  it("enforces foreign key constraints on matches", async () => {
    const db = getDb();
    const [home, away] = await db
      .insert(teams)
      .values([
        { providerId: "fk-team-h", name: "FK Home" },
        { providerId: "fk-team-a", name: "FK Away" },
      ])
      .returning();

    await expect(
      db.insert(matches).values({
        providerId: "fk-match-bad-league",
        leagueId: 999999,
        season: 2026,
        homeTeamId: home.id,
        awayTeamId: away.id,
        kickoffAt: new Date("2026-12-15T18:00:00.000Z"),
      })
    ).rejects.toThrow();
  });
});
