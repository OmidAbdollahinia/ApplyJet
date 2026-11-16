import "server-only";

import crypto from "node:crypto";
import { cookies } from "next/headers";
import { database } from "@/lib/server/database";

export const sessionCookieName = "apply_jet_session";
const sessionDurationMs = 30 * 24 * 60 * 60 * 1000;

const tokenHash = (token: string) => crypto.createHash("sha256").update(token).digest("hex");

export type AuthenticatedAccount = {
  id: string;
  email: string;
  displayName: string;
};

export async function createSession(accountId: string) {
  const token = crypto.randomBytes(32).toString("base64url");
  const expiresAt = new Date(Date.now() + sessionDurationMs);
  await database`
    INSERT INTO user_sessions (account_id, token_hash, expires_at)
    VALUES (${accountId}, ${tokenHash(token)}, ${expiresAt})
  `;
  return { token, expiresAt };
}

export async function getAuthenticatedAccount(): Promise<AuthenticatedAccount | null> {
  const token = (await cookies()).get(sessionCookieName)?.value;
  if (!token) return null;
  const [row] = await database`
    SELECT account.id, account.email, account.display_name
    FROM user_sessions session
    JOIN user_accounts account ON account.id = session.account_id
    WHERE session.token_hash = ${tokenHash(token)}
      AND session.expires_at > now()
      AND account.deleted_at IS NULL
    LIMIT 1
  `;
  if (!row) return null;
  await database`UPDATE user_sessions SET last_seen_at = now() WHERE token_hash = ${tokenHash(token)}`;
  return { id: row.id, email: row.email, displayName: row.display_name };
}

export async function destroyCurrentSession() {
  const token = (await cookies()).get(sessionCookieName)?.value;
  if (token) await database`DELETE FROM user_sessions WHERE token_hash = ${tokenHash(token)}`;
}

export const sessionCookieOptions = (expires?: Date) => ({
  httpOnly: true,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  expires,
});
