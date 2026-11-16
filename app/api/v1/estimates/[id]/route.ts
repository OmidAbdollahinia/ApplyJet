import { apiError } from "@/lib/api/http";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { sourceBackedCatalogDataMode, type EstimateResult } from "@/lib/catalog/types";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in to view a saved estimate.");
  const { id } = await params;
  const [run] = await database`
    SELECT run.* FROM estimate_runs run
    JOIN applicant_profiles profile ON profile.id = run.applicant_profile_id
    WHERE run.id = ${id} AND profile.account_id = ${account.id}
    LIMIT 1
  `;
  if (!run) return apiError(404, "estimate_not_found", "Estimate run was not found.");
  const rows = await database`SELECT explanation FROM estimate_results WHERE estimate_run_id = ${id} ORDER BY created_at, id`;
  return NextResponse.json({
    id: run.id,
    profileId: run.applicant_profile_id,
    createdAt: new Date(run.created_at).toISOString(),
    results: rows.map((row) => row.explanation as EstimateResult),
    scoringVersion: run.scoring_version,
    dataMode: sourceBackedCatalogDataMode,
  });
}
