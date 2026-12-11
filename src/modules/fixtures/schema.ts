import { sql } from "drizzle-orm";
import {
  check,
  index,
  integer,
  pgEnum,
  pgTable,
  serial,
  text,
  timestamp,
} from "drizzle-orm/pg-core";
import { venues } from "@/modules/venues";

export const matchStatusEnum = pgEnum("match_status", [
  "scheduled",
  "live",
  "finished",
  "postponed",
  "cancelled",
]);

export const leagues = pgTable("leagues", {
  id: serial("id").primaryKey(),
  providerId: text("provider_id").notNull().unique(),
  name: text("name").notNull(),
  country: text("country").notNull(),
  logoUrl: text("logo_url"),
});

export const teams = pgTable("teams", {
  id: serial("id").primaryKey(),
  providerId: text("provider_id").notNull().unique(),
  name: text("name").notNull(),
  shortName: text("short_name"),
  logoUrl: text("logo_url"),
});

export const matches = pgTable(
  "matches",
  {
    id: serial("id").primaryKey(),
    providerId: text("provider_id").notNull().unique(),
    leagueId: integer("league_id")
      .notNull()
      .references(() => leagues.id, { onDelete: "restrict" }),
    season: integer("season").notNull(),
    round: text("round"),
    homeTeamId: integer("home_team_id")
      .notNull()
      .references(() => teams.id, { onDelete: "restrict" }),
    awayTeamId: integer("away_team_id")
      .notNull()
      .references(() => teams.id, { onDelete: "restrict" }),
    venueId: integer("venue_id").references(() => venues.id, {
      onDelete: "set null",
    }),
    kickoffAt: timestamp("kickoff_at", { withTimezone: true }).notNull(),
    status: matchStatusEnum("status").notNull().default("scheduled"),
    homeScore: integer("home_score"),
    awayScore: integer("away_score"),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [
    index("matches_kickoff_at_idx").on(table.kickoffAt),
    index("matches_league_kickoff_idx").on(table.leagueId, table.kickoffAt),
    check(
      "matches_different_teams_check",
      sql`${table.homeTeamId} <> ${table.awayTeamId}`
    ),
    check(
      "matches_non_negative_scores_check",
      sql`(${table.homeScore} IS NULL OR ${table.homeScore} >= 0) AND (${table.awayScore} IS NULL OR ${table.awayScore} >= 0)`
    ),
  ]
);

export type League = typeof leagues.$inferSelect;
export type NewLeague = typeof leagues.$inferInsert;
export type Team = typeof teams.$inferSelect;
export type NewTeam = typeof teams.$inferInsert;
export type Match = typeof matches.$inferSelect;
export type NewMatch = typeof matches.$inferInsert;
export type MatchStatus = (typeof matchStatusEnum.enumValues)[number];
