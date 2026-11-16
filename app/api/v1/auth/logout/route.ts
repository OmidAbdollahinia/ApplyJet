import { destroyCurrentSession, sessionCookieName, sessionCookieOptions } from "@/lib/auth/session";
import { NextResponse } from "next/server";

export async function POST() {
  await destroyCurrentSession();
  const response = NextResponse.json({ signedOut: true });
  response.cookies.set(sessionCookieName, "", sessionCookieOptions(new Date(0)));
  return response;
}
