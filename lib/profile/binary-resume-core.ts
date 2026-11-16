import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";

const execute = promisify(execFile);

const decodeXml = (value: string) => value
  .replace(/<w:tab\s*\/?>/g, "\t")
  .replace(/<w:br\s*\/?>/g, "\n")
  .replace(/<\/w:p>/g, "\n")
  .replace(/<[^>]+>/g, "")
  .replace(/&amp;/g, "&")
  .replace(/&lt;/g, "<")
  .replace(/&gt;/g, ">")
  .replace(/&quot;/g, "\"")
  .replace(/&#39;|&apos;/g, "'")
  .replace(/\n{3,}/g, "\n\n")
  .trim();

async function extractPdf(filePath: string, outputPath: string) {
  await execute("pdftotext", ["-layout", "-nopgbrk", filePath, outputPath], { timeout: 20_000, maxBuffer: 1024 * 1024 });
  return fs.readFile(outputPath, "utf8");
}

async function extractDocx(filePath: string) {
  const { stdout: listing } = await execute("/usr/bin/unzip", ["-Z1", filePath], { timeout: 10_000, maxBuffer: 2 * 1024 * 1024 });
  const entries = listing.split("\n").filter(Boolean);
  if (entries.some((entry) => entry.startsWith("/") || entry.split("/").includes(".."))) throw new Error("unsafe_docx_paths");
  if (!entries.includes("[Content_Types].xml") || !entries.includes("word/document.xml")) throw new Error("invalid_docx_structure");
  const { stdout: xml } = await execute("/usr/bin/unzip", ["-p", filePath, "word/document.xml"], { timeout: 10_000, maxBuffer: 8 * 1024 * 1024 });
  return decodeXml(xml);
}

export async function extractBinaryResume(buffer: Buffer, mediaType: string) {
  if (mediaType === "application/pdf" && !buffer.subarray(0, 5).equals(Buffer.from("%PDF-"))) throw new Error("invalid_pdf_signature");
  if (mediaType.includes("officedocument") && !(buffer[0] === 0x50 && buffer[1] === 0x4b)) throw new Error("invalid_docx_signature");
  const directory = await fs.mkdtemp(path.join(os.tmpdir(), "apply-jet-resume-"));
  const inputPath = path.join(directory, mediaType === "application/pdf" ? "resume.pdf" : "resume.docx");
  const outputPath = path.join(directory, "resume.txt");
  try {
    await fs.writeFile(inputPath, buffer, { mode: 0o600 });
    const text = mediaType === "application/pdf"
      ? await extractPdf(inputPath, outputPath)
      : await extractDocx(inputPath);
    if (!text.trim()) throw new Error("resume_contains_no_extractable_text");
    return text.slice(0, 500_000);
  } finally {
    await fs.rm(directory, { recursive: true, force: true });
  }
}
