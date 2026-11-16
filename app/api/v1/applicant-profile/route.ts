import { apiError, asObject } from "@/lib/api/http";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { getApplicantProfile, saveApplicantProfile } from "@/lib/profile/database-profile";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

export async function GET() {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in to access a saved applicant profile.");
  const profile = await getApplicantProfile(account.id);
  return profile
    ? NextResponse.json({ profile, persistence: "postgresql-account" })
    : apiError(404, "profile_not_found", "No applicant profile has been saved for this account.");
}

async function save(request: Request) {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in to save an applicant profile.");
  const body = asObject(await request.json().catch(() => null));
  if (!body) return apiError(400, "invalid_profile", "A JSON applicant profile is required.");
  const profile = await saveApplicantProfile(account.id, body, account.displayName);
  return NextResponse.json({ profile, persistence: "postgresql-account" });
}

export const POST = save;
export const PATCH = save;

export async function DELETE() {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in to delete an applicant profile.");
  const deleted = await database`DELETE FROM applicant_profiles WHERE account_id = ${account.id} RETURNING id`;
  return NextResponse.json({ deleted: deleted.length > 0 });
}
