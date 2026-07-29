import { NextResponse } from "next/server";
import { prisma } from "@/lib/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const checks: Record<string, string | boolean | number> = {
    ok: true,
    time: new Date().toISOString(),
    hasDatabaseUrl: Boolean(process.env.DATABASE_URL),
    database: "unknown",
  };

  if (!process.env.DATABASE_URL) {
    checks.ok = false;
    checks.database = "missing DATABASE_URL env var";
    return NextResponse.json(checks, { status: 503 });
  }

  try {
    const count = await prisma.product.count();
    checks.database = "connected";
    checks.productCount = count;
  } catch (error) {
    checks.ok = false;
    checks.database =
      error instanceof Error ? error.message : "connection failed";
    return NextResponse.json(checks, { status: 503 });
  }

  return NextResponse.json(checks);
}
