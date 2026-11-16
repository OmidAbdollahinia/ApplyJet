import { apiError } from "@/lib/api/http";
import { getInstitutionDatabase, getProgramDatabase } from "@/lib/catalog/database-repository";
import { NextResponse } from "next/server";

export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const program = await getProgramDatabase(id);
  if (!program) return apiError(404, "program_not_found", "Program was not found.");
  return NextResponse.json({ ...program, institution: await getInstitutionDatabase(program.institutionId) });
}
