import crypto from "node:crypto";
import { apiError, asObject } from "@/lib/api/http";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { emptyApplicantProfile, getApplicantProfile } from "@/lib/profile/database-profile";
import { extractBinaryResume } from "@/lib/profile/binary-resume";
import { extractResumeSuggestions } from "@/lib/profile/resume-prefill";
import { database } from "@/lib/server/database";
import { NextResponse } from "next/server";

const MAX_FILE_BYTES = 10 * 1024 * 1024;
const allowedTypes = new Set([
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

export async function POST(request: Request) {
  const account = await getAuthenticatedAccount();
  if (!account) return apiError(401, "authentication_required", "Sign in before parsing a resume.");
  const profile = await getApplicantProfile(account.id) ?? emptyApplicantProfile(undefined, account.displayName);
  const contentType = request.headers.get("content-type") ?? "";
  if (contentType.includes("multipart/form-data")) {
    const form = await request.formData();
    const file = form.get("file");
    if (!(file instanceof File)) return apiError(400, "file_required", "A PDF or DOCX resume is required.");
    if (file.size > MAX_FILE_BYTES) return apiError(413, "resume_too_large", "Resume must not exceed 10 MB.");
    if (!allowedTypes.has(file.type)) return apiError(415, "unsupported_resume_type", "Only PDF and DOCX resumes are accepted.");
    const buffer = Buffer.from(await file.arrayBuffer());
    const sha256 = crypto.createHash("sha256").update(buffer).digest("hex");
    let text: string;
    try {
      text = await extractBinaryResume(buffer, file.type);
    } catch (error) {
      const reason = error instanceof Error ? error.message : "resume_parse_failed";
      return apiError(422, "resume_parse_failed", `The resume could not be safely parsed: ${reason}.`);
    }
    const suggestions = extractResumeSuggestions(text, profile);
    const assetId = crypto.randomUUID();
    await database`
      INSERT INTO resume_assets (
        id, account_id, storage_key, original_filename, media_type, byte_size,
        sha256, malware_scan_status, retention_mode, extracted_fields, deleted_at
      ) VALUES (
        ${assetId}, ${account.id}, ${`ephemeral:${assetId}`}, ${file.name.slice(0, 240)}, ${file.type}, ${file.size},
        ${sha256}, 'scanner_unavailable_ephemeral', 'delete_after_extraction', ${database.json(suggestions)}, now()
      )
    `;
    return NextResponse.json({
      file: { id: assetId, name: file.name, type: file.type, size: file.size, sha256 },
      suggestions,
      parsingStatus: "suggestions_ready",
      requiresManualReview: true,
      rawFileRetained: false,
      safety: "Validated file signature and structure; raw file deleted immediately because a malware scanner is not configured.",
    });
  }

  const body = asObject(await request.json().catch(() => null));
  if (!body || typeof body.text !== "string") return apiError(400, "resume_text_required", "Resume text is required.");
  if (new TextEncoder().encode(body.text).byteLength > MAX_FILE_BYTES) return apiError(413, "resume_too_large", "Resume text must not exceed 10 MB.");
  return NextResponse.json({
    suggestions: extractResumeSuggestions(body.text, profile),
    parsingStatus: "suggestions_ready",
    requiresManualReview: true,
    rawFileRetained: false,
  });
}
