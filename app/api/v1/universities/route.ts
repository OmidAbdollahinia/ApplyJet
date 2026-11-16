import { integerParam } from "@/lib/api/http";
import { searchInstitutionsDatabase } from "@/lib/catalog/database-repository";
import { NextResponse } from "next/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  return NextResponse.json(await searchInstitutionsDatabase({
    query: url.searchParams.get("query") ?? undefined,
    countryCode: url.searchParams.get("country") ?? undefined,
    cursor: url.searchParams.get("cursor"),
    limit: integerParam(url.searchParams.get("limit"), 20),
  }));
}
