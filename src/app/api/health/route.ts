import { connection, NextResponse } from "next/server";
import { serverEnv } from "@/lib/env/server";

export async function GET() {
  await connection();
  return NextResponse.json({
    status: "ok",
    environment: serverEnv.APP_ENV,
  });
}
