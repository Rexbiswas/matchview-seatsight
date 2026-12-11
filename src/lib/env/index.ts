export { clientEnv, parseClientEnv, type ClientEnv } from "./client";
// Server-only env must be imported directly from "@/lib/env/server"
// so client bundles never pull in "server-only".
