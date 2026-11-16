import { apiError } from "@/lib/api/http";
import { getInstitutionDatabase } from "@/lib/catalog/database-repository";
import { NextResponse } from "next/server";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const institution = await getInstitutionDatabase(id);
  return institution ? NextResponse.json(institution) : apiError(404, "institution_not_found", "University was not found.");
}
