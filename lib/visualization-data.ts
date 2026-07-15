export type SeriesDatum = { label: string; value: number; unit: string };

export function limitSeries(data: SeriesDatum[], maximum = 5): SeriesDatum[] {
  if (maximum < 2) throw new Error("A chart series limit must allow at least two series.");
  if (data.some((item) => item.value < 0)) throw new Error("Chart series values cannot be negative.");
  if (new Set(data.map((item) => item.unit)).size > 1) throw new Error("Chart series must share one unit.");
  const sorted = [...data].sort((first, second) => second.value - first.value);
  if (sorted.length <= maximum) return sorted;
  const visible = sorted.slice(0, maximum - 1);
  const grouped = sorted.slice(maximum - 1);
  const units = new Set(grouped.map((item) => item.unit));
  if (units.size !== 1) throw new Error("Grouped chart series must share one unit.");
  return [...visible, { label: "Other", value: grouped.reduce((sum, item) => sum + item.value, 0), unit: grouped[0].unit }];
}

export type FundingCoverage = { label: string; amount: number; unit: string; kind: "personal" | "potential" };
export type FundingStack = { total: number; unit: string; segments: (FundingCoverage & { percentage: number })[]; remaining: number; remainingPercentage: number };

export function buildFundingStack(total: number, unit: string, coverage: FundingCoverage[]): FundingStack {
  if (total < 0) throw new Error("Total cost cannot be negative.");
  if (coverage.some((item) => item.amount < 0)) throw new Error("Funding coverage cannot be negative.");
  if (coverage.some((item) => item.unit !== unit)) throw new Error("Funding coverage must use the same unit as total cost.");
  const covered = coverage.reduce((sum, item) => sum + item.amount, 0);
  if (covered > total) throw new Error("Funding coverage cannot exceed the illustrated total cost.");
  const segments = coverage.map((item) => ({ ...item, percentage: total ? (item.amount / total) * 100 : 0 }));
  const remaining = Math.max(0, total - covered);
  return { total, unit, segments, remaining, remainingPercentage: total ? (remaining / total) * 100 : 0 };
}

export type DocumentStatus = "Ready" | "Review" | "Missing" | "Expired";
export type DocumentRecord = { id: string; title: string; titleFa?: string; status: DocumentStatus; consequence?: string; consequenceFa?: string };

export function buildDocumentReadiness(records: DocumentRecord[]) {
  const order: DocumentStatus[] = ["Ready", "Review", "Missing", "Expired"];
  const counts = order.map((status) => ({ status, count: records.filter((record) => record.status === status).length }));
  const severity: Record<DocumentStatus, number> = { Missing: 0, Expired: 1, Review: 2, Ready: 3 };
  const issues = records.filter((record) => record.status !== "Ready").sort((first, second) => severity[first.status] - severity[second.status]);
  return { counts, issues, empty: records.length === 0 };
}

export type DeadlineEvent = { id: string; title: string; titleFa?: string; date: string; risk: "On track" | "Attention" | "Material risk" };
export type DeadlineHorizon = DeadlineEvent & { days: number; bucket: "30 days" | "60 days" | "90 days" | "Later"; collision: boolean };

export function buildDeadlineHorizon(events: DeadlineEvent[], referenceDate: string): DeadlineHorizon[] {
  const reference = new Date(`${referenceDate}T00:00:00Z`).getTime();
  const collisions = new Map<string, number>();
  events.forEach((event) => collisions.set(event.date, (collisions.get(event.date) ?? 0) + 1));
  return events.map((event) => {
    const days = Math.max(0, Math.round((new Date(`${event.date}T00:00:00Z`).getTime() - reference) / 86_400_000));
    const bucket: DeadlineHorizon["bucket"] = days <= 30 ? "30 days" : days <= 60 ? "60 days" : days <= 90 ? "90 days" : "Later";
    return { ...event, days, bucket, collision: (collisions.get(event.date) ?? 0) > 1 };
  }).sort((first, second) => first.days - second.days || first.title.localeCompare(second.title));
}

export type OfferPreferenceInput = { id: string; label: string; weightedTotal: number; raw: Record<string, string>; rawFa?: Record<string, string> };

export function normalizeOfferPreferences(offers: OfferPreferenceInput[]) {
  const maximum = Math.max(0, ...offers.map((offer) => offer.weightedTotal));
  return offers.map((offer) => ({ ...offer, relativePreference: maximum ? Math.round((offer.weightedTotal / maximum) * 100) : 0 }));
}

export const journeyVisualizationData = [
  { id: "readiness", label: "Readiness", labelFa: "آمادگی", state: "complete" },
  { id: "discovery", label: "Discovery", labelFa: "جست‌وجو", state: "current" },
  { id: "eligibility", label: "Eligibility", labelFa: "شرایط", state: "next" },
  { id: "funding", label: "Funding", labelFa: "تأمین مالی", state: "next" },
  { id: "application", label: "Application", labelFa: "درخواست", state: "next" },
  { id: "decision", label: "Decision", labelFa: "تصمیم", state: "next" },
] as const;

export const readinessVisualizationData = [
  { id: "transcript", label: "Transcript evidence", labelFa: "شواهد ریزنمرات", value: 100, state: "Verified", stateFa: "تأییدشده", leadTime: "Ready", leadTimeFa: "آماده" },
  { id: "language", label: "Language evidence", labelFa: "مدرک زبان", value: 100, state: "Verified", stateFa: "تأییدشده", leadTime: "Ready", leadTimeFa: "آماده" },
  { id: "course", label: "Course descriptions", labelFa: "شرح درس‌ها", value: 50, state: "Attention", stateFa: "نیازمند توجه", leadTime: "7–10 days", leadTimeFa: "۷ تا ۱۰ روز" },
  { id: "portfolio", label: "Portfolio evidence", labelFa: "شواهد نمونه‌کار", value: 33, state: "Material gap", stateFa: "شکاف مهم", leadTime: "14–21 days", leadTimeFa: "۱۴ تا ۲۱ روز" },
] as const;

export const portfolioVisualizationData = [
  { dimension: "Strategic category", dimensionFa: "دستهٔ راهبردی", segments: [{ label: "Reach", labelFa: "بلندپروازانه", value: 1 }, { label: "Target", labelFa: "هدف", value: 3 }, { label: "Safer", labelFa: "محافظه‌کارانه", value: 1 }] },
  { dimension: "Funding fit", dimensionFa: "تناسب مالی", segments: [{ label: "Strong", labelFa: "قوی", value: 2 }, { label: "Possible", labelFa: "ممکن", value: 2 }, { label: "Limited", labelFa: "محدود", value: 1 }] },
  { dimension: "Country", dimensionFa: "کشور", segments: [{ label: "Italy", labelFa: "ایتالیا", value: 3 }, { label: "Germany", labelFa: "آلمان", value: 1 }, { label: "Sweden", labelFa: "سوئد", value: 1 }] },
  { dimension: "Effort", dimensionFa: "تلاش", segments: [{ label: "High", labelFa: "زیاد", value: 2 }, { label: "Medium", labelFa: "متوسط", value: 2 }, { label: "Low", labelFa: "کم", value: 1 }] },
  { dimension: "Eligibility risk", dimensionFa: "ریسک شرایط", segments: [{ label: "Verified", labelFa: "تأییدشده", value: 2 }, { label: "Conditional", labelFa: "مشروط", value: 2 }, { label: "Ambiguous", labelFa: "مبهم", value: 1 }] },
] as const;

export const documentVisualizationData: DocumentRecord[] = [
  { id: "DOC-01", title: "Official transcript", titleFa: "ریز‌نمرات رسمی", status: "Ready" },
  { id: "DOC-02", title: "Degree certificate", titleFa: "گواهی مدرک", status: "Ready" },
  { id: "DOC-03", title: "IELTS certificate", titleFa: "مدرک آیلتس", status: "Ready" },
  { id: "DOC-04", title: "Passport copy", titleFa: "رونوشت گذرنامه", status: "Ready" },
  { id: "DOC-05", title: "CV evidence set", titleFa: "مجموعه شواهد رزومه", status: "Ready" },
  { id: "DOC-06", title: "Internship certificate", titleFa: "گواهی کارآموزی", status: "Ready" },
  { id: "DOC-07", title: "Grading scale", titleFa: "مقیاس نمره‌دهی", status: "Ready" },
  { id: "DOC-08", title: "Internship translation", titleFa: "ترجمهٔ کارآموزی", status: "Review", consequence: "Review terminology before reuse", consequenceFa: "پیش از استفادهٔ دوباره، واژگان بازبینی شود" },
  { id: "DOC-09", title: "Algorithms course description", titleFa: "شرح درس الگوریتم‌ها", status: "Missing", consequence: "Blocks one eligibility review", consequenceFa: "یک بررسی شرایط را مسدود می‌کند" },
];

export const deadlineVisualizationData: DeadlineEvent[] = [
  { id: "DL-01", title: "Aurora application", titleFa: "درخواست Aurora", date: "2026-12-15", risk: "On track" },
  { id: "DL-02", title: "Valdora documents", titleFa: "مدارک Valdora", date: "2026-12-18", risk: "Attention" },
  { id: "DL-03", title: "Rhine recommendation", titleFa: "توصیه‌نامهٔ Rhine", date: "2026-12-18", risk: "Material risk" },
  { id: "DL-04", title: "Regional grant", titleFa: "کمک‌هزینهٔ منطقه‌ای", date: "2027-01-12", risk: "Attention" },
  { id: "DL-05", title: "North Sea application", titleFa: "درخواست North Sea", date: "2027-02-14", risk: "On track" },
  { id: "DL-06", title: "Uppsala application", titleFa: "درخواست Uppsala", date: "2027-03-20", risk: "On track" },
];

export const offerVisualizationData: OfferPreferenceInput[] = [
  { id: "OFF-1", label: "Politecnico Aurora", weightedTotal: 69, raw: { tuition: "€3,900 / year", stipend: "€600 / month · conditional", exposure: "€7,500 / year · illustrative", deadline: "12 Apr 2027" }, rawFa: { tuition: "۳٬۹۰۰ یورو / سال", stipend: "۶۰۰ یورو / ماه · مشروط", exposure: "۷٬۵۰۰ یورو / سال · نمونه", deadline: "۱۲ آوریل ۲۰۲۷" } },
  { id: "OFF-2", label: "Rhine Institute", weightedTotal: 62, raw: { tuition: "€0 · semester fees apply", stipend: "None stated", exposure: "€13,900 / year · illustrative", deadline: "18 Apr 2027" }, rawFa: { tuition: "۰ یورو · هزینهٔ نیم‌سال اعمال می‌شود", stipend: "ذکر نشده", exposure: "۱۳٬۹۰۰ یورو / سال · نمونه", deadline: "۱۸ آوریل ۲۰۲۷" } },
  { id: "OFF-3", label: "University of Valdora", weightedTotal: 63, raw: { tuition: "€2,800 / year", stipend: "€600 / month · conditional", exposure: "€7,000 / year · illustrative", deadline: "09 Apr 2027" }, rawFa: { tuition: "۲٬۸۰۰ یورو / سال", stipend: "۶۰۰ یورو / ماه · مشروط", exposure: "۷٬۰۰۰ یورو / سال · نمونه", deadline: "۹ آوریل ۲۰۲۷" } },
  { id: "OFF-4", label: "North Sea University", weightedTotal: 58, raw: { tuition: "€16,800 / year", stipend: "None stated", exposure: "€25,800 / year · illustrative", deadline: "15 Apr 2027" }, rawFa: { tuition: "۱۶٬۸۰۰ یورو / سال", stipend: "ذکر نشده", exposure: "۲۵٬۸۰۰ یورو / سال · نمونه", deadline: "۱۵ آوریل ۲۰۲۷" } },
];
