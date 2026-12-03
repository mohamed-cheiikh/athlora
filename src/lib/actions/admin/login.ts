"use server";

import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import bcrypt from "bcryptjs";
import { db } from "@/db";
import { usersAdmin } from "@/db/schema";
import { eq } from "drizzle-orm";
import { verifyPassword } from "@/lib/auth/password";
import { createSessionToken, SESSION_COOKIE } from "@/lib/auth/session";
import { isBlocked, recordFailure, recordSuccess } from "@/lib/auth/rate-limit";

export type LoginState = { error: string } | null;

// Precomputed at module load so bcrypt.compare runs even when no user matches,
// giving a constant-time response that hides email enumeration.
const DUMMY_HASH = bcrypt.hashSync("placeholder-for-timing-safe-compare", 12);

export async function loginAction(prevState: LoginState, formData: FormData): Promise<LoginState> {
  const email = formData.get("email")?.toString().trim().toLowerCase() ?? "";
  const mdp   = formData.get("mdp")?.toString() ?? "";

  if (!email || !mdp) return { error: "invalidCredentials" };

  const headersList = await headers();
  const ip =
    headersList.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    headersList.get("x-real-ip") ??
    "unknown";
  const rlKey = `login:${ip}`;

  if (isBlocked(rlKey)) return { error: "invalidCredentials" };

  const [user] = await db.select().from(usersAdmin).where(eq(usersAdmin.email, email));
  const hash = user?.motDePasseHash ?? DUMMY_HASH;
  const ok = await verifyPassword(mdp, hash);

  if (!user || !ok) {
    recordFailure(rlKey);
    return { error: "invalidCredentials" };
  }

  recordSuccess(rlKey);

  const token = await createSessionToken({ sub: String(user.id), email: user.email });

  const jar = await cookies();
  jar.set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 7 * 24 * 60 * 60,
    secure: process.env.NODE_ENV === "production",
  });

  await db.update(usersAdmin).set({ derniereConnexion: new Date() }).where(eq(usersAdmin.id, user.id));

  redirect("/admin");
}
