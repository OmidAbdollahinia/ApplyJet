import { apiError, asObject } from "@/lib/api/http";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { getInstitutionDatabase, getProgramDatabase } from "@/lib/catalog/database-repository";
import { sourceBackedCatalogDataMode } from "@/lib/catalog/types";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = asObject(await request.json().catch(() => null));
  if (!body || typeof body.description !== "string" || body.description.trim().length < 10) return apiError(400, "invalid_correction", "A correction description of at least 10 characters is required.");
  const institutionId = typeof body.institutionId === "string" ? body.institutionId : null;
  const programId = typeof body.programId === "string" ? body.programId : null;
  if (institutionId && !await getInstitutionDatabase(institutionId)) return apiError(404, "institution_not_found", "University was not found.");
  if (programId && !await getProgramDatabase(programId)) return apiError(404, "program_not_found", "Program was not found.");
  const account = await getAuthenticatedAccount();
  const [report] = await database`
    INSERT INTO correction_reports (account_id, institution_id, program_id, description)
    VALUES (${account?.id ?? null}, ${institutionId}, ${programId}, ${body.description.trim().slice(0, 4000)})
    RETURNING id, status
  `;
  return NextResponse.json({ ...report, dataMode: sourceBackedCatalogDataMode }, { status: 201 });
}
