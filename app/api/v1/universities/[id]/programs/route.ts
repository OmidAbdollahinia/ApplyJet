import { apiError, integerParam } from "@/lib/api/http";
import { getInstitutionDatabase, searchProgramsDatabase } from "@/lib/catalog/database-repository";
import type { StudyLevel } from "@/lib/catalog/types";
import { NextResponse } from "next/server";

export async function GET(request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  if (!await getInstitutionDatabase(id)) return apiError(404, "institution_not_found", "University was not found.");
  const url = new URL(request.url);
  return NextResponse.json(await searchProgramsDatabase({
    institutionId: id,
    query: url.searchParams.get("query") ?? undefined,
    studyLevel: url.searchParams.get("level") as StudyLevel | undefined,
    cursor: url.searchParams.get("cursor"),
    limit: integerParam(url.searchParams.get("limit"), 20),
  }));
}
