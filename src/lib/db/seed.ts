import path from "node:path";
import { fileURLToPath } from "node:url";
import { inArray } from "drizzle-orm";
import { serverEnv } from "@/lib/env/server";
import { leagues, matches, teams } from "@/modules/fixtures";
import { venues } from "@/modules/venues";
import { closeDb, getDb } from "./index";

export async function runSeed(): Promise<void> {
  if (serverEnv.APP_ENV === "production") {
    throw new Error("Refusing to run db:seed in production environment.");
  }

  const db = getDb();

  const venueRows = [
    {
      providerId: "fictional-venue-solstice",
      name: "Solstice Arena",
      city: "Northhaven",
      capacity: 52000,
    },
    {
      providerId: "fictional-venue-harborfront",
      name: "Harborfront Park",
      city: "Port Aurelia",
      capacity: 38500,
    },
  ];

  await db
    .insert(venues)
    .values(venueRows)
    .onConflictDoNothing({ target: venues.providerId });

  const leagueRows = [
    {
      providerId: "fictional-league-aurelia",
      name: "Aurelia Premier Cup",
      country: "Aurelia",
      logoUrl: null,
    },
    {
      providerId: "fictional-league-nordic-star",
      name: "Nordic Star League",
      country: "Valen",
      logoUrl: null,
    },
  ];

  await db
    .insert(leagues)
    .values(leagueRows)
    .onConflictDoNothing({ target: leagues.providerId });

  const teamRows = [
    {
      providerId: "fictional-team-aurora",
      name: "FC Aurora",
      shortName: "AUR",
      logoUrl: null,
    },
    {
      providerId: "fictional-team-ironvale",
      name: "Ironvale United",
      shortName: "IRV",
      logoUrl: null,
    },
    {
      providerId: "fictional-team-crestwood",
      name: "Crestwood Rovers",
      shortName: "CRW",
      logoUrl: null,
    },
    {
      providerId: "fictional-team-vanguard",
      name: "Vanguard Athletic",
      shortName: "VAN",
      logoUrl: null,
    },
  ];

  await db
    .insert(teams)
    .values(teamRows)
    .onConflictDoNothing({ target: teams.providerId });

  const storedVenues = await db
    .select()
    .from(venues)
    .where(
      inArray(
        venues.providerId,
        venueRows.map((v) => v.providerId)
      )
    );
  const storedLeagues = await db
    .select()
    .from(leagues)
    .where(
      inArray(
        leagues.providerId,
        leagueRows.map((l) => l.providerId)
      )
    );
  const storedTeams = await db
    .select()
    .from(teams)
    .where(
      inArray(
        teams.providerId,
        teamRows.map((t) => t.providerId)
      )
    );

  const venueByProvider = new Map(
    storedVenues.map((v) => [v.providerId, v.id])
  );
  const leagueByProvider = new Map(
    storedLeagues.map((l) => [l.providerId, l.id])
  );
  const teamByProvider = new Map(storedTeams.map((t) => [t.providerId, t.id]));

  const aureliaId = leagueByProvider.get("fictional-league-aurelia");
  const nordicId = leagueByProvider.get("fictional-league-nordic-star");
  const auroraId = teamByProvider.get("fictional-team-aurora");
  const ironvaleId = teamByProvider.get("fictional-team-ironvale");
  const crestwoodId = teamByProvider.get("fictional-team-crestwood");
  const vanguardId = teamByProvider.get("fictional-team-vanguard");
  const solsticeId = venueByProvider.get("fictional-venue-solstice");
  const harborfrontId = venueByProvider.get("fictional-venue-harborfront");

  if (
    !aureliaId ||
    !nordicId ||
    !auroraId ||
    !ironvaleId ||
    !crestwoodId ||
    !vanguardId
  ) {
    throw new Error("Seed prerequisites missing after upsert.");
  }

  await db
    .insert(matches)
    .values([
      {
        providerId: "fictional-match-1001",
        leagueId: aureliaId,
        season: 2026,
        round: "Matchweek 1",
        homeTeamId: auroraId,
        awayTeamId: ironvaleId,
        venueId: solsticeId ?? null,
        kickoffAt: new Date("2026-12-12T18:00:00.000Z"),
        status: "scheduled",
        homeScore: null,
        awayScore: null,
      },
      {
        providerId: "fictional-match-1002",
        leagueId: aureliaId,
        season: 2026,
        round: "Matchweek 1",
        homeTeamId: crestwoodId,
        awayTeamId: vanguardId,
        venueId: harborfrontId ?? null,
        kickoffAt: new Date("2026-12-12T20:30:00.000Z"),
        status: "live",
        homeScore: 2,
        awayScore: 1,
      },
      {
        providerId: "fictional-match-1003",
        leagueId: nordicId,
        season: 2026,
        round: "Round 4",
        homeTeamId: ironvaleId,
        awayTeamId: crestwoodId,
        venueId: solsticeId ?? null,
        kickoffAt: new Date("2026-12-10T19:00:00.000Z"),
        status: "finished",
        homeScore: 1,
        awayScore: 1,
      },
    ])
    .onConflictDoNothing({ target: matches.providerId });
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  runSeed()
    .then(async () => {
      console.log("Seed completed successfully.");
      await closeDb();
    })
    .catch(async (error: unknown) => {
      console.error(
        "Seed failed:",
        error instanceof Error ? error.message : "Unknown error"
      );
      await closeDb();
      process.exit(1);
    });
}
