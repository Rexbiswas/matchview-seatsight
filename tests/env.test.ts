import { describe, expect, it } from "vitest";
import { parseClientEnv } from "@/lib/env/client";
import { parseServerEnv } from "@/lib/env/server";

describe("client environment validation", () => {
  it("accepts a valid NEXT_PUBLIC_APP_URL", () => {
    const env = parseClientEnv({
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
    });
    expect(env.NEXT_PUBLIC_APP_URL).toBe("http://localhost:3000");
  });

  it("fails with variable name when NEXT_PUBLIC_APP_URL is missing", () => {
    expect(() =>
      parseClientEnv({ NEXT_PUBLIC_APP_URL: undefined })
    ).toThrowError(/NEXT_PUBLIC_APP_URL/);
  });

  it("fails with variable name and never prints the invalid value", () => {
    const badValue = "not-a-valid-url-secret-123";
    let caught: Error | undefined;
    try {
      parseClientEnv({ NEXT_PUBLIC_APP_URL: badValue });
    } catch (err) {
      caught = err as Error;
    }
    expect(caught).toBeDefined();
    expect(caught?.message).toContain("NEXT_PUBLIC_APP_URL");
    expect(caught?.message).not.toContain(badValue);
  });
});

describe("server environment validation", () => {
  it("accepts all optional Phase 1 variables omitted", () => {
    const env = parseServerEnv({
      NODE_ENV: "test",
    });
    expect(env.FOOTBALL_API_KEY).toBeUndefined();
    expect(env.DATABASE_URL).toBeUndefined();
    expect(env.REDIS_URL).toBeUndefined();
    expect(env.APP_ENV).toBe("test");
  });

  it("prefers VERCEL_ENV over NODE_ENV for APP_ENV", () => {
    const env = parseServerEnv({
      NODE_ENV: "production",
      VERCEL_ENV: "preview",
    });
    expect(env.APP_ENV).toBe("preview");
  });

  it("accepts valid optional Phase 1 variables", () => {
    const env = parseServerEnv({
      FOOTBALL_API_KEY: "test-key",
      DATABASE_URL: "postgresql://user:pass@localhost:5432/seatsight",
      REDIS_URL: "redis://localhost:6379",
      NODE_ENV: "development",
    });
    expect(env.FOOTBALL_API_KEY).toBe("test-key");
    expect(env.DATABASE_URL).toBe(
      "postgresql://user:pass@localhost:5432/seatsight"
    );
    expect(env.REDIS_URL).toBe("redis://localhost:6379");
  });

  it("fails when FOOTBALL_API_KEY is empty string without printing value", () => {
    expect(() => parseServerEnv({ FOOTBALL_API_KEY: "" })).toThrowError(
      /FOOTBALL_API_KEY/
    );
  });

  it("fails when DATABASE_URL is invalid without printing secret value", () => {
    const badDb = "postgres-invalid-secret-pw";
    let caught: Error | undefined;
    try {
      parseServerEnv({ DATABASE_URL: badDb });
    } catch (err) {
      caught = err as Error;
    }
    expect(caught).toBeDefined();
    expect(caught?.message).toContain("DATABASE_URL");
    expect(caught?.message).not.toContain(badDb);
  });

  it("fails when REDIS_URL is invalid without printing secret value", () => {
    const badRedis = "redis-invalid-secret-pw";
    let caught: Error | undefined;
    try {
      parseServerEnv({ REDIS_URL: badRedis });
    } catch (err) {
      caught = err as Error;
    }
    expect(caught).toBeDefined();
    expect(caught?.message).toContain("REDIS_URL");
    expect(caught?.message).not.toContain(badRedis);
  });
});
