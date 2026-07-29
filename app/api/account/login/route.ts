import { NextResponse } from "next/server";
import { createCustomerSession } from "@/lib/customer-auth";
import { authenticateUser } from "@/lib/users";

export async function POST(request: Request) {
  const { email, password } = await request.json();

  if (!email || !password) {
    return NextResponse.json({ error: "Email and password are required" }, { status: 400 });
  }

  const user = await authenticateUser(email, password);
  if (!user) {
    return NextResponse.json({ error: "Invalid email or password" }, { status: 401 });
  }

  await createCustomerSession(user.id);
  return NextResponse.json({ success: true });
}
