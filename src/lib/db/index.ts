import "server-only";
import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { serverEnv } from "@/lib/env/server";
import { leagues, matches, matchStatusEnum, teams } from "@/modules/fixtures";
import { venues } from "@/modules/venues";

const schema = {
  leagues,
  matches,
  matchStatusEnum,
  teams,
  venues,
};

export type Database = NodePgDatabase<typeof schema>;

let poolInstance: Pool | null = null;
let dbInstance: Database | null = null;

export function getDb(): Database {
  if (dbInstance) {
    return dbInstance;
  }

  const databaseUrl = serverEnv.DATABASE_URL;
  if (!databaseUrl) {
    throw new Error(
      "DATABASE_URL is missing. Set DATABASE_URL in your environment before connecting to PostgreSQL."
    );
  }

  poolInstance = new Pool({ connectionString: databaseUrl });
  dbInstance = drizzle(poolInstance, { schema });
  return dbInstance;
}

export const db: Database = new Proxy({} as Database, {
  get(_target, prop, receiver) {
    const instance = getDb();
    const value = Reflect.get(instance, prop, receiver);
    return typeof value === "function" ? value.bind(instance) : value;
  },
});

export async function closeDb(): Promise<void> {
  if (poolInstance) {
    await poolInstance.end();
    poolInstance = null;
    dbInstance = null;
  }
}
