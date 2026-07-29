import { NextResponse } from "next/server";
import { createSession, verifyCredentials } from "@/lib/auth";

export async function POST(request: Request) {
  const { username, password } = await request.json();

  if (!username || !password || !(await verifyCredentials(username, password))) {
    return NextResponse.json({ error: "Invalid username or password" }, { status: 401 });
  }

  await createSession();
  return NextResponse.json({ success: true });
}
