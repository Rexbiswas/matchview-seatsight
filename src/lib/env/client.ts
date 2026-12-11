import { z } from "zod";

const clientEnvSchema = z.object({
  NEXT_PUBLIC_APP_URL: z
    .string({ message: "is required" })
    .min(1, "is required")
    .url("must be a valid URL"),
});

export type ClientEnv = z.infer<typeof clientEnvSchema>;

function formatEnvErrors(issues: z.ZodIssue[]): string {
  const details = issues.map((issue) => {
    const key = issue.path.join(".") || "UNKNOWN";
    return `- ${key}: ${issue.message}`;
  });
  return `Invalid client environment variables:\n${details.join("\n")}`;
}

export function parseClientEnv(input: {
  NEXT_PUBLIC_APP_URL: string | undefined;
}): ClientEnv {
  const result = clientEnvSchema.safeParse(input);
  if (!result.success) {
    throw new Error(formatEnvErrors(result.error.issues));
  }
  return result.data;
}

export const clientEnv: ClientEnv = parseClientEnv({
  NEXT_PUBLIC_APP_URL: process.env.NEXT_PUBLIC_APP_URL,
});
