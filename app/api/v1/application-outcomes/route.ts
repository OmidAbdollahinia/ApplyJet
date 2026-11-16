import { apiError, asObject } from "@/lib/api/http";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { getProgramDatabase } from "@/lib/catalog/database-repository";
import { sourceBackedCatalogDataMode, type ApplicationOutcomeStatus } from "@/lib/catalog/types";
import { getApplicantProfile } from "@/lib/profile/database-profile";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

const statuses: ApplicationOutcomeStatus[] = ["applied", "interviewed", "admitted", "rejected", "waitlisted", "withdrawn"];

export async function GET() {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in to view application outcomes.");
  const rows = await database`
    SELECT outcome.* FROM application_outcomes outcome
    JOIN applicant_profiles profile ON profile.id = outcome.applicant_profile_id
    WHERE profile.account_id = ${account.id}
    ORDER BY outcome.created_at DESC
  `;
  return NextResponse.json({ items: rows, dataMode: sourceBackedCatalogDataMode });
}

export async function POST(request: Request) {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in before reporting an application outcome.");
  const body = asObject(await request.json().catch(() => null));
  if (!body || typeof body.programId !== "string" || typeof body.intake !== "string" || !statuses.includes(body.status as ApplicationOutcomeStatus)) {
    return apiError(400, "invalid_outcome", "programId, intake, and a valid status are required.");
  }
  const status = body.status as ApplicationOutcomeStatus;
  const [profile, program] = await Promise.all([getApplicantProfile(account.id), getProgramDatabase(body.programId)]);
  if (!profile) return apiError(404, "profile_not_found", "Save an applicant profile first.");
  if (!program) return apiError(404, "program_not_found", "Program was not found.");
  const [outcome] = await database`
    INSERT INTO application_outcomes (
      applicant_profile_id, program_id, intake, application_date, status,
      funding_result, consent_to_anonymized_analysis
    ) VALUES (
      ${profile.id}, ${program.id}, ${body.intake.slice(0, 80)},
      ${typeof body.applicationDate === "string" ? body.applicationDate : null},
      ${status}, ${typeof body.fundingResult === "string" ? body.fundingResult.slice(0, 240) : null},
      ${body.consentToAnonymizedAnalysis === true}
    )
    RETURNING *
  `;
  return NextResponse.json({ ...outcome, dataMode: sourceBackedCatalogDataMode }, { status: 201 });
}
