import { apiError } from "@/lib/api/http";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

export async function GET() {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in to export account data.");
  const [profiles, estimates, results, outcomes, resumes] = await Promise.all([
    database`SELECT * FROM applicant_profiles WHERE account_id = ${account.id}`,
    database`SELECT run.* FROM estimate_runs run JOIN applicant_profiles profile ON profile.id = run.applicant_profile_id WHERE profile.account_id = ${account.id}`,
    database`SELECT result.* FROM estimate_results result JOIN estimate_runs run ON run.id = result.estimate_run_id JOIN applicant_profiles profile ON profile.id = run.applicant_profile_id WHERE profile.account_id = ${account.id}`,
    database`SELECT outcome.* FROM application_outcomes outcome JOIN applicant_profiles profile ON profile.id = outcome.applicant_profile_id WHERE profile.account_id = ${account.id}`,
    database`SELECT id, original_filename, media_type, byte_size, sha256, malware_scan_status, retention_mode, extracted_fields, deleted_at, created_at FROM resume_assets WHERE account_id = ${account.id}`,
  ]);
  const response = NextResponse.json({ exportedAt: new Date().toISOString(), account, profiles, estimates, results, outcomes, resumes });
  response.headers.set("content-disposition", `attachment; filename="apply-jet-export-${account.id}.json"`);
  return response;
}
