import { and, asc, eq, gte, lte, type SQL } from "drizzle-orm";
import { getDb } from "@/lib/db";
import { matches, type Match } from "./schema";

export interface ListMatchesFilter {
  leagueId?: number;
  from?: Date;
  to?: Date;
}

export async function listMatches(
  filter: ListMatchesFilter = {}
): Promise<Match[]> {
  const db = getDb();
  const conditions: SQL[] = [];

  if (filter.leagueId !== undefined) {
    conditions.push(eq(matches.leagueId, filter.leagueId));
  }
  if (filter.from !== undefined) {
    conditions.push(gte(matches.kickoffAt, filter.from));
  }
  if (filter.to !== undefined) {
    conditions.push(lte(matches.kickoffAt, filter.to));
  }

  return db
    .select()
    .from(matches)
    .where(conditions.length > 0 ? and(...conditions) : undefined)
    .orderBy(asc(matches.kickoffAt), asc(matches.id));
}

export async function getMatchById(id: number): Promise<Match | null> {
  const db = getDb();
  const rows = await db
    .select()
    .from(matches)
    .where(eq(matches.id, id))
    .limit(1);
  return rows[0] ?? null;
}
