import { execFile } from "node:child_process";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { promisify } from "node:util";
import { afterEach, describe, expect, it } from "vitest";
import { extractBinaryResume } from "@/lib/profile/binary-resume-core";

const execute = promisify(execFile);
const temporaryDirectories: string[] = [];

afterEach(async () => {
  await Promise.all(temporaryDirectories.splice(0).map((directory) => fs.rm(directory, { recursive: true, force: true })));
});

function textPdf(text: string) {
  const safeText = text.replaceAll("\\", "\\\\").replaceAll("(", "\\(").replaceAll(")", "\\)");
  const stream = `BT /F1 12 Tf 72 720 Td (${safeText}) Tj ET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${Buffer.byteLength(stream)} >>\nstream\n${stream}\nendstream`,
  ];
  let source = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(Buffer.byteLength(source));
    source += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = Buffer.byteLength(source);
  source += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  source += offsets.slice(1).map((offset) => `${String(offset).padStart(10, "0")} 00000 n \n`).join("");
  source += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;
  return Buffer.from(source);
}

describe("binary resume extraction", () => {
  it("extracts text from a valid PDF fixture", async () => {
    const text = await extractBinaryResume(textPdf("GPA: 17.1 / 20 IELTS: 7.5"), "application/pdf");
    expect(text).toContain("GPA: 17.1 / 20");
    expect(text).toContain("IELTS: 7.5");
  });

  it("extracts document text from a minimal DOCX fixture", async () => {
    const directory = await fs.mkdtemp(path.join(os.tmpdir(), "apply-jet-docx-fixture-"));
    temporaryDirectories.push(directory);
    await fs.mkdir(path.join(directory, "word"));
    await fs.writeFile(path.join(directory, "[Content_Types].xml"), "<Types></Types>");
    await fs.writeFile(path.join(directory, "word", "document.xml"), "<w:document><w:body><w:p><w:r><w:t>Master of Computer Science</w:t></w:r></w:p><w:p><w:r><w:t>IELTS: 7.5</w:t></w:r></w:p></w:body></w:document>");
    const archive = path.join(directory, "resume.docx");
    await execute("/usr/bin/zip", ["-q", "-r", archive, "[Content_Types].xml", "word"], { cwd: directory });
    const text = await extractBinaryResume(await fs.readFile(archive), "application/vnd.openxmlformats-officedocument.wordprocessingml.document");
    expect(text).toContain("Master of Computer Science");
    expect(text).toContain("IELTS: 7.5");
  });

  it("rejects spoofed file signatures", async () => {
    await expect(extractBinaryResume(Buffer.from("not a pdf"), "application/pdf")).rejects.toThrow("invalid_pdf_signature");
    await expect(extractBinaryResume(Buffer.from("not a docx"), "application/vnd.openxmlformats-officedocument.wordprocessingml.document")).rejects.toThrow("invalid_docx_signature");
  });
});
