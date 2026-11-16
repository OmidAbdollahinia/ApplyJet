import { integerParam } from "@/lib/api/http";
import { searchProgramsDatabase } from "@/lib/catalog/database-repository";
import type { StudyLevel } from "@/lib/catalog/types";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  return NextResponse.json(await searchProgramsDatabase({
    query: url.searchParams.get("query") ?? undefined,
    countryCode: url.searchParams.get("country") ?? undefined,
    institutionId: url.searchParams.get("universityId") ?? undefined,
    studyLevel: url.searchParams.get("level") as StudyLevel | undefined,
    language: url.searchParams.get("language") ?? undefined,
    field: url.searchParams.get("field") ?? undefined,
    cursor: url.searchParams.get("cursor"),
    limit: integerParam(url.searchParams.get("limit"), 20),
  }));
}
