import "server-only";
import { z } from "zod";

const serverEnvSchema = z.object({
  FOOTBALL_API_KEY: z.string().min(1, "cannot be empty when set").optional(),
  DATABASE_URL: z.string().url("must be a valid URL when set").optional(),
  REDIS_URL: z.string().url("must be a valid URL when set").optional(),
  VERCEL_ENV: z.enum(["development", "preview", "production"]).optional(),
  NODE_ENV: z.enum(["development", "production", "test"]).optional(),
});

export type ServerEnv = z.infer<typeof serverEnvSchema> & {
  APP_ENV: "development" | "preview" | "production" | "test";
};

function formatEnvErrors(issues: z.ZodIssue[]): string {
  const details = issues.map((issue) => {
    const key = issue.path.join(".") || "UNKNOWN";
    return `- ${key}: ${issue.message}`;
  });
  return `Invalid server environment variables:\n${details.join("\n")}`;
}

export function parseServerEnv(
  input: Record<string, string | undefined>
): ServerEnv {
  const result = serverEnvSchema.safeParse({
    FOOTBALL_API_KEY: input.FOOTBALL_API_KEY,
    DATABASE_URL: input.DATABASE_URL,
    REDIS_URL: input.REDIS_URL,
    VERCEL_ENV: input.VERCEL_ENV,
    NODE_ENV: input.NODE_ENV,
  });

  if (!result.success) {
    throw new Error(formatEnvErrors(result.error.issues));
  }

  const appEnv = result.data.VERCEL_ENV ?? result.data.NODE_ENV ?? "development";
  return {
    ...result.data,
    APP_ENV: appEnv,
  };
}

export const serverEnv: ServerEnv = parseServerEnv(process.env);
