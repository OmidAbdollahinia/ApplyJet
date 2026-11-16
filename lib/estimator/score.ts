import type {
  ApplicantProfile,
  ConfidenceLevel,
  EstimateResult,
  LocalizedText,
  Program,
  ProgramRequirement,
  SourceAuthority,
  StudyLevel,
} from "@/lib/catalog/types";
import { normalizeCatalogText } from "@/lib/catalog/repository";

export const scoringVersion = "transparent-rules-v1";

type Component = "academic" | "subject" | "language" | "tests" | "experience" | "supervisor";

const weights: Record<StudyLevel, Record<Component, number>> = {
  short_cycle: { academic: 45, subject: 20, language: 15, tests: 10, experience: 10, supervisor: 0 },
  bachelor: { academic: 45, subject: 20, language: 15, tests: 10, experience: 10, supervisor: 0 },
  master: { academic: 35, subject: 25, language: 15, tests: 10, experience: 15, supervisor: 0 },
  doctorate: { academic: 30, subject: 30, language: 10, tests: 0, experience: 20, supervisor: 10 },
};

const authorityScore: Record<SourceAuthority, number> = {
  official: 1,
  registry: 0.9,
  research: 0.72,
  community: 0.55,
};

const text = (en: string, fa: string): LocalizedText => ({ en, fa });

type Evaluation = {
  requirement?: ProgramRequirement;
  component?: Component;
  status: "pass" | "fail" | "unknown";
  score?: number;
  message: LocalizedText;
};

const gradePercent = (profile: ApplicantProfile) => {
  const grades = profile.education
    .filter((record) => record.confirmed && record.gradeValue !== undefined && record.gradeScale)
    .map((record) => ((record.gradeValue ?? 0) / (record.gradeScale ?? 1)) * 100);
  return grades.length ? Math.max(...grades) : null;
};

const bestTest = (profile: ApplicantProfile, kind: string) => {
  const scores = profile.tests
    .filter((test) => test.confirmed && test.kind.toLocaleLowerCase("en") === kind.toLocaleLowerCase("en"))
    .map((test) => test.score);
  return scores.length ? Math.max(...scores) : null;
};

const stringValues = (value: ProgramRequirement["value"]) =>
  Array.isArray(value) ? value.map(String) : value === undefined ? [] : [String(value)];

const relevantEducation = (profile: ApplicantProfile) => profile.education.filter((record) => record.confirmed);

function evaluateRequirement(requirement: ProgramRequirement, profile: ApplicantProfile): Evaluation {
  const thresholdEn = requirement.dataMode === "illustrative-demo" ? "illustrative" : "recorded";
  const thresholdFa = requirement.dataMode === "illustrative-demo" ? "نمونه" : "ثبت‌شده";
  if (requirement.type === "prior_degree") {
    const accepted = stringValues(requirement.value);
    const levels = relevantEducation(profile).map((record) => record.level);
    if (!levels.length) return { requirement, status: "unknown", message: text("Prior degree has not been confirmed.", "مدرک پیشین هنوز تأیید نشده است.") };
    const passed = levels.some((level) => accepted.includes(level));
    return {
      requirement,
      status: passed ? "pass" : "fail",
      message: passed
        ? text("Confirmed prior degree matches the stated level.", "مدرک پیشین تأییدشده با سطح اعلام‌شده هم‌خوان است.")
        : text("Confirmed prior degree does not match the stated level.", "مدرک پیشین تأییدشده با سطح اعلام‌شده هم‌خوان نیست."),
    };
  }

  if (requirement.type === "minimum_gpa") {
    const actual = gradePercent(profile);
    const minimum = typeof requirement.value === "number" ? requirement.value : null;
    if (actual === null || minimum === null) return { requirement, component: "academic", status: "unknown", message: text("Comparable grade evidence is missing.", "شواهد نمرهٔ قابل مقایسه موجود نیست.") };
    const passed = actual >= minimum;
    return {
      requirement,
      component: "academic",
      status: passed ? "pass" : "fail",
      score: Math.max(0, Math.min(100, (actual / Math.max(minimum, 1)) * 88)),
      message: passed
        ? text(`Confirmed grade clears the ${thresholdEn} ${minimum}% threshold.`, `نمرهٔ تأییدشده از حد ${thresholdFa} ${minimum}٪ بالاتر است.`)
        : text(`Confirmed grade is below the ${thresholdEn} ${minimum}% threshold.`, `نمرهٔ تأییدشده پایین‌تر از حد ${thresholdFa} ${minimum}٪ است.`),
    };
  }

  if (requirement.type === "subject_background") {
    const expected = stringValues(requirement.value).map(normalizeCatalogText);
    const fields = relevantEducation(profile).map((record) => normalizeCatalogText(record.field));
    if (!fields.length) return { requirement, component: "subject", status: "unknown", message: text("Prior field of study is missing.", "رشتهٔ تحصیلی پیشین موجود نیست.") };
    const matches = fields.some((field) => expected.some((token) => field.includes(token) || token.includes(field)));
    return {
      requirement,
      component: "subject",
      status: matches ? "pass" : "fail",
      score: matches ? 92 : 38,
      message: matches
        ? text("Prior field overlaps the stated subject background.", "رشتهٔ پیشین با پیش‌زمینهٔ موضوعی اعلام‌شده هم‌پوشانی دارد.")
        : text("Prior field overlap needs manual course-level review.", "هم‌پوشانی رشتهٔ پیشین به بررسی دستی در سطح درس نیاز دارد."),
    };
  }

  if (requirement.type === "language_test" || requirement.type === "standardized_test") {
    const component = requirement.type === "language_test" ? "language" : "tests";
    const kind = requirement.unit ?? (component === "language" ? "IELTS" : "GRE");
    const actual = bestTest(profile, kind);
    const minimum = typeof requirement.value === "number" ? requirement.value : null;
    if (actual === null || minimum === null) return { requirement, component, status: "unknown", message: text(`${kind} evidence is missing.`, `مدرک ${kind} موجود نیست.`) };
    const passed = actual >= minimum;
    return {
      requirement,
      component,
      status: passed ? "pass" : "fail",
      score: Math.max(0, Math.min(100, (actual / Math.max(minimum, 0.01)) * 90)),
      message: passed
        ? text(`${kind} score meets the ${thresholdEn} threshold.`, `نمرهٔ ${kind} حد ${thresholdFa} را برآورده می‌کند.`)
        : text(`${kind} score is below the ${thresholdEn} threshold.`, `نمرهٔ ${kind} پایین‌تر از حد ${thresholdFa} است.`),
    };
  }

  if (requirement.type === "experience" || requirement.type === "research") {
    const actual = requirement.type === "research" ? profile.researchMonths : profile.experienceMonths;
    const minimum = typeof requirement.value === "number" ? requirement.value : null;
    if (minimum === null) return { requirement, component: "experience", status: "unknown", message: text("Experience threshold is not structured.", "حد سابقه به‌صورت ساختاریافته موجود نیست.") };
    const passed = actual >= minimum;
    return {
      requirement,
      component: "experience",
      status: passed ? "pass" : "fail",
      score: Math.max(0, Math.min(100, (actual / Math.max(minimum, 1)) * 86)),
      message: passed
        ? text(`Documented experience meets the ${thresholdEn} expectation.`, `سابقهٔ مستند انتظار ${thresholdFa} را برآورده می‌کند.`)
        : text(`Documented experience is below the ${thresholdEn} expectation.`, `سابقهٔ مستند پایین‌تر از انتظار ${thresholdFa} است.`),
    };
  }

  if (requirement.type === "portfolio") {
    if (profile.hasPortfolio === null) return { requirement, component: "experience", status: "unknown", message: text("Portfolio status is unknown.", "وضعیت نمونه‌کار نامشخص است.") };
    return {
      requirement,
      component: "experience",
      status: profile.hasPortfolio ? "pass" : "fail",
      score: profile.hasPortfolio ? 88 : 30,
      message: profile.hasPortfolio ? text("A portfolio is confirmed.", "وجود نمونه‌کار تأیید شده است.") : text("No portfolio is currently recorded.", "در حال حاضر نمونه‌کاری ثبت نشده است."),
    };
  }

  if (requirement.type === "supervisor_alignment") {
    if (profile.supervisorAligned === null) return { requirement, component: "supervisor", status: "unknown", message: text("Supervisor alignment has not been verified.", "تناسب با استاد هنوز بررسی نشده است.") };
    return {
      requirement,
      component: "supervisor",
      status: profile.supervisorAligned ? "pass" : "fail",
      score: profile.supervisorAligned ? 92 : 20,
      message: profile.supervisorAligned ? text("Supervisor alignment is recorded.", "تناسب با استاد ثبت شده است.") : text("Supervisor alignment is not established.", "تناسب با استاد احراز نشده است."),
    };
  }

  return { requirement, status: "unknown", message: text("This requirement needs manual interpretation.", "این شرط به تفسیر دستی نیاز دارد.") };
}

const fieldEvaluation = (program: Program, profile: ApplicantProfile): Evaluation => {
  const targets = profile.targetFields.map(normalizeCatalogText);
  const education = profile.education.map((record) => normalizeCatalogText(record.field));
  const field = normalizeCatalogText(program.field.en);
  if (!field || field === "not available" || /^\d+$/.test(field)) {
    return {
      component: "subject",
      status: "unknown",
      message: text("A verified program subject classification is not available.", "طبقه‌بندی موضوعی تأییدشدهٔ دوره موجود نیست."),
    };
  }
  const matches = [...targets, ...education].some((candidate) => candidate.includes(field) || field.includes(candidate) || candidate.split(" ").some((token) => token.length > 3 && field.includes(token)));
  return {
    component: "subject",
    status: matches ? "pass" : "fail",
    score: matches ? 90 : 42,
    message: matches
      ? text("Target or prior field overlaps this program.", "رشتهٔ هدف یا پیشین با این دوره هم‌پوشانی دارد.")
      : text("Field alignment is weak and needs curriculum review.", "تناسب رشته ضعیف است و به بررسی برنامهٔ درسی نیاز دارد."),
  };
};

const confidenceLabel = (value: number): ConfidenceLevel => value >= 0.75 ? "high" : value >= 0.5 ? "medium" : "low";

export function estimateProgram(profile: ApplicantProfile, program: Program): EstimateResult {
  const evaluations = [fieldEvaluation(program, profile), ...program.requirements.map((requirement) => evaluateRequirement(requirement, profile))];
  const hardFailure = evaluations.find((evaluation) => evaluation.requirement?.hard && evaluation.status === "fail");
  const componentEvaluations = new Map<Component, Evaluation[]>();
  for (const evaluation of evaluations) {
    if (!evaluation.component || !weights[program.studyLevel][evaluation.component]) continue;
    const current = componentEvaluations.get(evaluation.component) ?? [];
    current.push(evaluation);
    componentEvaluations.set(evaluation.component, current);
  }

  const coreComponents: Record<StudyLevel, Component[]> = {
    short_cycle: ["academic", "subject", "language"],
    bachelor: ["academic", "subject", "language"],
    master: ["academic", "subject", "language"],
    doctorate: ["academic", "subject", "experience", "supervisor"],
  };
  const relevantComponents = new Set<Component>([
    ...coreComponents[program.studyLevel],
    ...componentEvaluations.keys(),
  ]);

  let relevantWeight = 0;
  let coveredWeight = 0;
  let weightedScore = 0;
  for (const component of relevantComponents) {
    const entries = componentEvaluations.get(component) ?? [];
    const weight = weights[program.studyLevel][component];
    relevantWeight += weight;
    const known = entries.filter((entry) => entry.status !== "unknown" && entry.score !== undefined);
    if (!known.length) continue;
    coveredWeight += weight;
    const componentScore = known.reduce((sum, entry) => sum + (entry.score ?? 0), 0) / known.length;
    weightedScore += componentScore * weight;
  }

  const evidenceCoverage = relevantWeight ? coveredWeight / relevantWeight : 0;
  const matchScore = coveredWeight ? Math.round(weightedScore / coveredWeight) : undefined;
  const sourceAuthority = program.sources.length
    ? Math.max(...program.sources.map((source) => authorityScore[source.authority]))
    : 0;
  const confidenceScore = Number((evidenceCoverage * 0.35 + sourceAuthority * 0.3 + program.freshness * 0.2 + program.resolutionConfidence * 0.15).toFixed(3));

  let fitBand: EstimateResult["fitBand"];
  if (hardFailure) fitBand = "ineligible";
  else if (evidenceCoverage < 0.4 || matchScore === undefined) fitBand = "insufficient_data";
  else if (matchScore >= 80) fitBand = "strong_fit";
  else if (matchScore >= 65) fitBand = "competitive";
  else fitBand = "reach";

  const strengths = evaluations.filter((evaluation) => evaluation.status === "pass").map((evaluation) => evaluation.message);
  const unmetRequirements = evaluations.filter((evaluation) => evaluation.status === "fail").map((evaluation) => evaluation.message);
  const unknownRequirements = evaluations.filter((evaluation) => evaluation.status === "unknown").map((evaluation) => evaluation.message);
  const componentUnknownCopy: Record<Component, LocalizedText> = {
    academic: text("Verified academic thresholds are not available for this program.", "حدنصاب تحصیلی تأییدشده برای این دوره موجود نیست."),
    subject: text("Verified subject prerequisites are not available for this program.", "پیش‌نیاز موضوعی تأییدشده برای این دوره موجود نیست."),
    language: text("Verified language requirements are not available for this program.", "شرایط زبان تأییدشده برای این دوره موجود نیست."),
    tests: text("Verified standardized-test requirements are not available for this program.", "شرایط آزمون استاندارد تأییدشده برای این دوره موجود نیست."),
    experience: text("Verified experience expectations are not available for this program.", "انتظار سابقهٔ تأییدشده برای این دوره موجود نیست."),
    supervisor: text("Verified supervisor or funding alignment requirements are not available.", "شرایط تأییدشدهٔ تناسب استاد یا تأمین مالی موجود نیست."),
  };
  for (const component of relevantComponents) {
    const entries = componentEvaluations.get(component) ?? [];
    if (!entries.some((entry) => entry.status !== "unknown" && entry.score !== undefined)) {
      const message = componentUnknownCopy[component];
      if (!unknownRequirements.some((item) => item.en === message.en)) unknownRequirements.push(message);
    }
  }
  const levelMatches = profile.targetLevels.includes(program.studyLevel);

  return {
    programId: program.id,
    institutionId: program.institutionId,
    fitBand,
    matchScore,
    confidence: confidenceLabel(confidenceScore),
    confidenceScore,
    evidenceCoverage: Number(evidenceCoverage.toFixed(3)),
    whyConsidered: levelMatches
      ? text("The program matches a selected study level and is compared with confirmed profile evidence.", "سطح این دوره با سطح انتخابی هم‌خوان است و با شواهد تأییدشدهٔ پروفایل مقایسه شده است.")
      : text("The program is included as an adjacent catalog option; its level is outside the current target.", "این دوره به‌عنوان گزینهٔ مجاور فهرست شده و سطح آن خارج از هدف فعلی است."),
    strengths,
    unmetRequirements,
    unknownRequirements,
    verificationNeed: program.dataMode === "illustrative-demo"
      ? text("All program and requirement records are illustrative and must be replaced with current official evidence before action.", "همهٔ رکوردهای دوره و شرایط نمونه‌اند و پیش از اقدام باید با شواهد رسمی و جاری جایگزین شوند.")
      : text("Verify time-sensitive requirements on the official program page.", "شرایط حساس به زمان را در صفحهٔ رسمی دوره بررسی کنید."),
    nextAction: hardFailure
      ? text("Review the failed hard requirement before considering this program.", "پیش از بررسی این دوره، شرط قطعی برآورده‌نشده را بازبینی کنید.")
      : unknownRequirements.length
        ? text("Resolve the highest-impact unknown requirement and rerun the estimate.", "مهم‌ترین شرط نامشخص را روشن و برآورد را دوباره اجرا کنید.")
        : text("Verify the official program record and compare funding and deadline constraints.", "رکورد رسمی دوره را بررسی و محدودیت‌های مالی و مهلت را مقایسه کنید."),
    evidence: program.sources,
    scoringVersion,
    dataMode: program.dataMode,
  };
}

export function estimatePrograms(profile: ApplicantProfile, programs: Program[]) {
  const bandOrder: Record<EstimateResult["fitBand"], number> = { strong_fit: 0, competitive: 1, reach: 2, insufficient_data: 3, ineligible: 4 };
  return programs
    .map((program) => estimateProgram(profile, program))
    .sort((left, right) => bandOrder[left.fitBand] - bandOrder[right.fitBand] || (right.matchScore ?? -1) - (left.matchScore ?? -1) || right.confidenceScore - left.confidenceScore);
}
