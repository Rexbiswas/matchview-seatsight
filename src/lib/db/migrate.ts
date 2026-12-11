import path from "node:path";
import { fileURLToPath } from "node:url";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { closeDb, getDb } from "./index";

export async function runMigrations(): Promise<void> {
  const db = getDb();
  const migrationsFolder = path.resolve(process.cwd(), "drizzle");
  await migrate(db, { migrationsFolder });
}

const isMain =
  process.argv[1] &&
  path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  runMigrations()
    .then(async () => {
      console.log("Migrations applied successfully.");
      await closeDb();
    })
    .catch(async (error: unknown) => {
      console.error(
        "Migration failed:",
        error instanceof Error ? error.message : "Unknown error"
      );
      await closeDb();
      process.exit(1);
    });
}
