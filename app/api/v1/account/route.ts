import { apiError } from "@/lib/api/http";
import { getAuthenticatedAccount, sessionCookieName, sessionCookieOptions } from "@/lib/auth/session";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

export async function DELETE() {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in to delete the account.");
  await database`DELETE FROM user_accounts WHERE id = ${account.id}`;
  const response = NextResponse.json({ deleted: true });
  response.cookies.set(sessionCookieName, "", sessionCookieOptions(new Date(0)));
  return response;
}
