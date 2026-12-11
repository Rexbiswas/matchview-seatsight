import { afterEach, describe, expect, it, vi } from "vitest";

describe("database client & seed guards", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.resetModules();
  });

  it("throws a clear error naming DATABASE_URL when missing", async () => {
    vi.resetModules();
    vi.stubEnv("DATABASE_URL", "");
    // Empty string is invalid URL in serverEnv; also test undefined:
    vi.stubEnv("DATABASE_URL", undefined as unknown as string);
    const { getDb } = await import("@/lib/db");
    expect(() => getDb()).toThrowError(/DATABASE_URL/);
  });

  it("refuses to run db:seed in production", async () => {
    vi.resetModules();
    vi.stubEnv("NODE_ENV", "production");
    const { runSeed } = await import("@/lib/db/seed");
    await expect(runSeed()).rejects.toThrowError(/production/i);
  });
});
