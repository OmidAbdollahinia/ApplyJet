import { apiError, asObject } from "@/lib/api/http";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { getProgramsForEstimateDatabase } from "@/lib/catalog/database-repository";
import { sourceBackedCatalogDataMode, type EstimateRun } from "@/lib/catalog/types";
import { estimatePrograms, scoringVersion } from "@/lib/estimator/score";
import { getApplicantProfile } from "@/lib/profile/database-profile";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

const uuidPattern = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export async function GET() {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in to view saved estimates.");
  const rows = await database`
    SELECT run.id, run.scoring_version, run.created_at, count(result.id)::integer AS result_count
    FROM estimate_runs run
    JOIN applicant_profiles profile ON profile.id = run.applicant_profile_id
    LEFT JOIN estimate_results result ON result.estimate_run_id = run.id
    WHERE profile.account_id = ${account.id}
    GROUP BY run.id ORDER BY run.created_at DESC LIMIT 50
  `;
  return NextResponse.json({ items: rows.map((row) => ({ id: row.id, scoringVersion: row.scoring_version, createdAt: row.created_at, resultCount: row.result_count })) });
}

export async function POST(request: Request) {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in before running a saved estimate.");
  const body = asObject(await request.json().catch(() => null)) ?? {};
  const profile = await getApplicantProfile(account.id);
  if (!profile) return apiError(409, "profile_required", "Save an applicant profile before running an estimate.");
  if (!profile.confirmedAt) return apiError(409, "profile_confirmation_required", "Confirm the structured profile before running an estimate.");
  const requestedIds = Array.isArray(body.programIds)
    ? body.programIds.filter((item): item is string => typeof item === "string" && uuidPattern.test(item)).slice(0, 250)
    : [];
  const programs = await getProgramsForEstimateDatabase(requestedIds.length ? {
    programIds: requestedIds,
    limit: 250,
  } : {
    levels: profile.targetLevels,
    countryCodes: profile.destinationCountryCodes,
    limit: 120,
  });
  if (!programs.length) return apiError(404, "no_candidate_programs", "No source-backed programs match the current target filters.");
  const results = estimatePrograms(profile, programs);
  const runId = crypto.randomUUID();
  const createdAt = new Date();
  await database.begin(async (tx) => {
    await tx`
      INSERT INTO estimate_runs (id, applicant_profile_id, profile_snapshot, scoring_version, created_at)
      VALUES (${runId}, ${profile.id}, ${tx.json(profile)}, ${scoringVersion}, ${createdAt})
    `;
    for (let index = 0; index < results.length; index += 100) {
      const batch = results.slice(index, index + 100).map((result) => ({
        id: crypto.randomUUID(),
        estimate_run_id: runId,
        program_id: result.programId,
        program_snapshot: tx.json(programs.find((program) => program.id === result.programId)!),
        fit_band: result.fitBand,
        match_score: result.matchScore ?? null,
        confidence: result.confidence,
        confidence_score: result.confidenceScore,
        evidence_coverage: result.evidenceCoverage,
        explanation: tx.json(result),
        evidence_snapshot: tx.json(result.evidence),
        created_at: createdAt,
      }));
      await tx`
        INSERT INTO estimate_results ${tx(batch, "id", "estimate_run_id", "program_id", "program_snapshot", "fit_band", "match_score", "confidence", "confidence_score", "evidence_coverage", "explanation", "evidence_snapshot", "created_at")}
      `;
    }
  });
  const run: EstimateRun = {
    id: runId,
    profileId: profile.id,
    createdAt: createdAt.toISOString(),
    results,
    scoringVersion,
    dataMode: sourceBackedCatalogDataMode,
  };
  return NextResponse.json(run, { status: 201 });
}
