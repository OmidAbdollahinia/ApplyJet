import { apiError, asObject } from "@/lib/api/http";
import { hashPassword } from "@/lib/auth/password";
import { createSession, sessionCookieName, sessionCookieOptions } from "@/lib/auth/session";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

const normalizeEmail = (value: string) => value.trim().toLocaleLowerCase("en");

export async function POST(request: Request) {
  const body = asObject(await request.json().catch(() => null));
  const email = typeof body?.email === "string" ? body.email.trim() : "";
  const password = typeof body?.password === "string" ? body.password : "";
  const displayName = typeof body?.displayName === "string" ? body.displayName.trim().slice(0, 120) : "";
  if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 10 || !displayName) {
    return apiError(400, "invalid_registration", "A display name, valid email, and password of at least 10 characters are required.");
  }
  const normalizedEmail = normalizeEmail(email);
  const existing = await database`SELECT id FROM user_accounts WHERE normalized_email = ${normalizedEmail} LIMIT 1`;
  if (existing.length) return apiError(409, "account_exists", "An account already exists for this email.");
  const passwordHash = await hashPassword(password);
  const [account] = await database`
    INSERT INTO user_accounts (email, normalized_email, password_hash, display_name)
    VALUES (${email}, ${normalizedEmail}, ${passwordHash}, ${displayName})
    RETURNING id, email, display_name
  `;
  const session = await createSession(account.id);
  const response = NextResponse.json({ account: { id: account.id, email: account.email, displayName: account.display_name } }, { status: 201 });
  response.cookies.set(sessionCookieName, session.token, sessionCookieOptions(session.expiresAt));
  return response;
}
