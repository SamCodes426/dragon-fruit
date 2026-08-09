import { NextResponse } from "next/server";

import { env } from "@/env";

/** Liveness/readiness probe for load balancers and container orchestrators. */
export const dynamic = "force-dynamic";
export const revalidate = 0;

export function GET() {
  return NextResponse.json(
    {
      status: "ok",
      environment: env.NEXT_PUBLIC_APP_ENV,
      uptimeSeconds: Math.round(process.uptime()),
      timestamp: new Date().toISOString(),
    },
    { headers: { "Cache-Control": "no-store" } },
  );
}
