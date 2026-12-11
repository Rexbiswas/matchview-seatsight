import { defineConfig } from "drizzle-kit";

export default defineConfig({
  dialect: "postgresql",
  schema: [
    "./src/modules/venues/schema.ts",
    "./src/modules/fixtures/schema.ts",
  ],
  out: "./drizzle",
  strict: true,
  verbose: true,
});
