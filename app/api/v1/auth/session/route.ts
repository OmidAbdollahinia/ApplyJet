import { getAuthenticatedAccount } from "@/lib/auth/session";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({ account: await getAuthenticatedAccount() });
}
