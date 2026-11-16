import type { ApplicantProfile, LocalizedText } from "@/lib/catalog/types";

export type ResumeSuggestion = {
  path: string;
  value: string | number;
  confidence: number;
  sourceLocation: string;
  explanation: LocalizedText;
};

const capture = (text: string, expression: RegExp) => text.match(expression)?.[1]?.trim();

export function extractResumeSuggestions(text: string, profile: ApplicantProfile): ResumeSuggestion[] {
  const compact = text.replace(/\r/g, "");
  const suggestions: ResumeSuggestion[] = [];
  const ielts = capture(compact, /IELTS\s*[:\-]?\s*(\d(?:\.\d)?)/i);
  if (ielts) suggestions.push({ path: "tests.IELTS", value: Number(ielts), confidence: 0.9, sourceLocation: "IELTS line", explanation: { en: "Detected an IELTS score in pasted resume text.", fa: "نمرهٔ آیلتس در متن رزومه شناسایی شد." } });
  const gpa = compact.match(/(?:GPA|grade|average)\s*[:\-]?\s*(\d+(?:\.\d+)?)\s*(?:\/|of)\s*(\d+(?:\.\d+)?)/i);
  if (gpa) {
    suggestions.push({ path: "education.0.gradeValue", value: Number(gpa[1]), confidence: 0.82, sourceLocation: "Grade line", explanation: { en: "Detected a grade value; confirm the scale and institution context.", fa: "مقدار نمره شناسایی شد؛ مقیاس و زمینهٔ دانشگاه را تأیید کنید." } });
    suggestions.push({ path: "education.0.gradeScale", value: Number(gpa[2]), confidence: 0.82, sourceLocation: "Grade line", explanation: { en: "Detected the original grade scale.", fa: "مقیاس اصلی نمره شناسایی شد." } });
  }
  const months = capture(compact, /(?:experience|internship)\s*[:\-]?\s*(\d+)\s*months?/i);
  if (months) suggestions.push({ path: "experienceMonths", value: Number(months), confidence: 0.7, sourceLocation: "Experience line", explanation: { en: "Detected an explicit experience duration.", fa: "مدت صریح سابقه شناسایی شد." } });
  const field = capture(compact, /(?:BSc|Bachelor(?:'s)?|MSc|Master(?:'s)?)\s+(?:in\s+)?([^\n,;]+)/i);
  if (field && field.length < 100 && field !== profile.education[0]?.field) suggestions.push({ path: "education.0.field", value: field, confidence: 0.68, sourceLocation: "Education line", explanation: { en: "Detected a possible field of study; manual confirmation is required.", fa: "یک رشتهٔ تحصیلی احتمالی شناسایی شد؛ تأیید دستی لازم است." } });
  return suggestions;
}

