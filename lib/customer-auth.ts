import { cookies } from "next/headers";
import { getUserById, sanitizeUser, type User } from "./users";

const SESSION_COOKIE = "customer_session";

export async function createCustomerSession(userId: string): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, userId, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 30,
    path: "/",
  });
}

export async function destroyCustomerSession(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
}

export async function getCustomerSession(): Promise<string | null> {
  const cookieStore = await cookies();
  return cookieStore.get(SESSION_COOKIE)?.value ?? null;
}

export async function getCurrentCustomer(): Promise<Omit<User, "passwordHash"> | null> {
  const userId = await getCustomerSession();
  if (!userId) return null;
  const user = await getUserById(userId);
  return user ? sanitizeUser(user) : null;
}

export async function isCustomerAuthenticated(): Promise<boolean> {
  return (await getCurrentCustomer()) !== null;
}
