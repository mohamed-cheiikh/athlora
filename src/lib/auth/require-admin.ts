import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SESSION_COOKIE, verifySessionToken } from "./session";

export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!token) {
    console.error("[requireAdmin] NO TOKEN — cookie absent");
    redirect("/admin/login");
  }
  const session = await verifySessionToken(token);
  if (!session) {
    console.error("[requireAdmin] INVALID TOKEN — verify failed");
    redirect("/admin/login");
  }
  return session;
}
