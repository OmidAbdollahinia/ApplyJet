import { apiError, asObject } from "@/lib/api/http";
import { verifyPassword } from "@/lib/auth/password";
import { createSession, sessionCookieName, sessionCookieOptions } from "@/lib/auth/session";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = asObject(await request.json().catch(() => null));
  const email = typeof body?.email === "string" ? body.email.trim().toLocaleLowerCase("en") : "";
  const password = typeof body?.password === "string" ? body.password : "";
  if (!email || !password) return apiError(400, "credentials_required", "Email and password are required.");
  const [account] = await database`
    SELECT id, email, display_name, password_hash
    FROM user_accounts
    WHERE normalized_email = ${email} AND deleted_at IS NULL
    LIMIT 1
  `;
  if (!account || !await verifyPassword(password, account.password_hash)) {
    return apiError(401, "invalid_credentials", "Email or password is incorrect.");
  }
  const session = await createSession(account.id);
  const response = NextResponse.json({ account: { id: account.id, email: account.email, displayName: account.display_name } });
  response.cookies.set(sessionCookieName, session.token, sessionCookieOptions(session.expiresAt));
  return response;
}
