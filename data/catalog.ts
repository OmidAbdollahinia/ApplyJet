import {
  catalogDataMode,
  type ApplicantProfile,
  type Institution,
  type LocalizedText,
  type Program,
  type ProgramRequirement,
  type SourceEvidence,
  type StudyLevel,
} from "@/lib/catalog/types";

const localized = (en: string, fa: string): LocalizedText => ({ en, fa });

const demoSource = (suffix: string, authority: SourceEvidence["authority"] = "community"): SourceEvidence => ({
  sourceName: "Apply Jet illustrative catalog",
  sourceUrl: `/en/vision#${suffix}`,
  retrievedAt: "2026-08-31T00:00:00.000Z",
  lastVerifiedAt: "2026-08-31T00:00:00.000Z",
  authority,
  dataMode: catalogDataMode,
});

const institutionSeeds = [
  ["politecnico-aurora", "Politecnico Aurora", "IT", "Italy", "ایتالیا", "Milan", "university", "politecnico-aurora.example"],
  ["rhine-institute", "Rhine Institute of Technology", "DE", "Germany", "آلمان", "Cologne", "institute", "rhine-institute.example"],
  ["valdora", "University of Valdora", "IT", "Italy", "ایتالیا", "Bologna", "university", "valdora.example"],
  ["north-sea", "North Sea University", "NL", "Netherlands", "هلند", "Rotterdam", "university", "north-sea.example"],
  ["nordfjord", "Nordfjord University", "NO", "Norway", "نروژ", "Bergen", "university", "nordfjord.example"],
  ["lindholm", "Lindholm University", "SE", "Sweden", "سوئد", "Lund", "university", "lindholm.example"],
  ["monteverde", "Università Monteverde", "IT", "Italy", "ایتالیا", "Florence", "university", "monteverde.example"],
  ["berlin-metropolitan", "Berlin Metropolitan University", "DE", "Germany", "آلمان", "Berlin", "university_of_applied_sciences", "berlin-metropolitan.example"],
] as const;

export const catalogInstitutions: Institution[] = institutionSeeds.map((seed, index) => ({
  id: seed[0],
  canonicalName: seed[1],
  normalizedName: seed[1].toLocaleLowerCase("en").normalize("NFKD").replace(/\p{Diacritic}/gu, ""),
  aliases: index === 0 ? ["Aurora Polytechnic"] : index === 6 ? ["Monteverde University"] : [],
  countryCode: seed[2],
  country: localized(seed[3], seed[4]),
  city: seed[5],
  website: `https://${seed[7]}`,
  domains: [seed[7]],
  externalIds: { national: `AJ-DEMO-${String(index + 1).padStart(3, "0")}` },
  institutionType: seed[6],
  status: "active",
  completeness: 0.62 + (index % 4) * 0.08,
  identityConfidence: 0.82 + (index % 3) * 0.06,
  sources: [demoSource(`institution-${seed[0]}`)],
  dataMode: catalogDataMode,
}));

type RequirementSeed = {
  type: ProgramRequirement["type"];
  en: string;
  fa: string;
  hard?: boolean;
  value?: ProgramRequirement["value"];
  scale?: number;
  operator?: ProgramRequirement["operator"];
  unit?: string;
};

const requirements = (programId: string, seeds: RequirementSeed[]): ProgramRequirement[] =>
  seeds.map((seed, index) => ({
    id: `${programId}-req-${index + 1}`,
    type: seed.type,
    label: localized(seed.en, seed.fa),
    hard: seed.hard ?? false,
    value: seed.value,
    scale: seed.scale,
    operator: seed.operator,
    unit: seed.unit,
    applicableTo: "all",
    evidenceStrength: 0.72 + (index % 2) * 0.12,
    source: demoSource(`requirement-${programId}-${index + 1}`),
    dataMode: catalogDataMode,
  }));

type ProgramSeed = {
  id: string;
  institutionId: string;
  title: string;
  level: StudyLevel;
  credential: string;
  fieldCode: string;
  field: LocalizedText;
  city: string;
  durationMonths?: number;
  credits?: number;
  tuitionAnnualEur?: number;
  deliveryMode?: Program["deliveryMode"];
  languages?: string[];
  requirements: RequirementSeed[];
};

const programSeeds: ProgramSeed[] = [
  { id: "pa-data-science", institutionId: "politecnico-aurora", title: "Data Science & Engineering", level: "master", credential: "MSc", fieldCode: "0613", field: localized("Data science", "علوم داده"), city: "Milan", durationMonths: 24, credits: 120, tuitionAnnualEur: 3900, requirements: [
    { type: "prior_degree", en: "Relevant bachelor’s degree", fa: "مدرک کارشناسی مرتبط", hard: true, value: ["bachelor", "master"], operator: "includes" },
    { type: "minimum_gpa", en: "Illustrative minimum academic threshold: 70%", fa: "حداقل تحصیلی نمونه: ۷۰٪", hard: true, value: 70, scale: 100, operator: "gte" },
    { type: "subject_background", en: "Background in computing, mathematics, or engineering", fa: "پیش‌زمینهٔ رایانش، ریاضی یا مهندسی", value: ["computer", "mathematics", "engineering", "data"], operator: "includes" },
    { type: "language_test", en: "Illustrative IELTS 6.5 or equivalent", fa: "نمرهٔ نمونهٔ آیلتس ۶٫۵ یا معادل", hard: true, value: 6.5, operator: "gte", unit: "IELTS" },
  ] },
  { id: "pa-sustainable-systems", institutionId: "politecnico-aurora", title: "Sustainable Systems Engineering", level: "bachelor", credential: "BSc", fieldCode: "0712", field: localized("Engineering", "مهندسی"), city: "Milan", durationMonths: 36, credits: 180, tuitionAnnualEur: 3200, requirements: [
    { type: "prior_degree", en: "Upper-secondary qualification", fa: "مدرک پایان دورهٔ متوسطه", hard: true, value: ["short_cycle"], operator: "includes" },
    { type: "minimum_gpa", en: "Illustrative academic benchmark: 65%", fa: "معیار تحصیلی نمونه: ۶۵٪", value: 65, scale: 100, operator: "gte" },
    { type: "language_test", en: "Illustrative IELTS 6.0 or equivalent", fa: "نمرهٔ نمونهٔ آیلتس ۶ یا معادل", value: 6, operator: "gte", unit: "IELTS" },
  ] },
  { id: "pa-applied-computing", institutionId: "politecnico-aurora", title: "Applied Computing", level: "short_cycle", credential: "Higher Technical Diploma", fieldCode: "0613", field: localized("Computing", "رایانش"), city: "Milan", durationMonths: 24, credits: 120, tuitionAnnualEur: 2400, requirements: [
    { type: "prior_degree", en: "Upper-secondary qualification", fa: "مدرک پایان دورهٔ متوسطه", hard: true, value: ["short_cycle"], operator: "includes" },
    { type: "portfolio", en: "Small project portfolio recommended", fa: "نمونه‌کار پروژه‌ای کوچک توصیه می‌شود" },
  ] },
  { id: "rhine-ai", institutionId: "rhine-institute", title: "Artificial Intelligence", level: "master", credential: "MSc", fieldCode: "0613", field: localized("Artificial intelligence", "هوش مصنوعی"), city: "Cologne", durationMonths: 24, credits: 120, tuitionAnnualEur: 0, requirements: [
    { type: "prior_degree", en: "Relevant bachelor’s degree", fa: "مدرک کارشناسی مرتبط", hard: true, value: ["bachelor", "master"], operator: "includes" },
    { type: "subject_background", en: "Algorithms and linear algebra background", fa: "پیش‌زمینهٔ الگوریتم و جبر خطی", value: ["computer", "mathematics", "engineering", "data"], operator: "includes" },
    { type: "language_test", en: "Illustrative IELTS 6.5 or equivalent", fa: "نمرهٔ نمونهٔ آیلتس ۶٫۵ یا معادل", hard: true, value: 6.5, operator: "gte", unit: "IELTS" },
  ] },
  { id: "rhine-robotics-phd", institutionId: "rhine-institute", title: "Human-Centered Robotics", level: "doctorate", credential: "PhD", fieldCode: "0714", field: localized("Robotics", "رباتیک"), city: "Cologne", durationMonths: 48, tuitionAnnualEur: 0, requirements: [
    { type: "prior_degree", en: "Relevant master’s degree", fa: "مدرک کارشناسی ارشد مرتبط", hard: true, value: ["master"], operator: "includes" },
    { type: "research", en: "Demonstrated research preparation", fa: "آمادگی پژوهشی مستند", hard: true, value: 12, operator: "gte", unit: "months" },
    { type: "supervisor_alignment", en: "Supervisor alignment must be verified", fa: "تناسب با استاد باید بررسی شود", hard: true, value: "required", operator: "required" },
  ] },
  { id: "valdora-computer-science", institutionId: "valdora", title: "Computer Science", level: "master", credential: "MSc", fieldCode: "0613", field: localized("Computer science", "علوم کامپیوتر"), city: "Bologna", durationMonths: 24, credits: 120, tuitionAnnualEur: 2800, requirements: [
    { type: "prior_degree", en: "Bachelor’s degree", fa: "مدرک کارشناسی", hard: true, value: ["bachelor", "master"], operator: "includes" },
    { type: "minimum_gpa", en: "Illustrative academic benchmark: 68%", fa: "معیار تحصیلی نمونه: ۶۸٪", value: 68, scale: 100, operator: "gte" },
    { type: "language_test", en: "Illustrative IELTS 6.5 or equivalent", fa: "نمرهٔ نمونهٔ آیلتس ۶٫۵ یا معادل", value: 6.5, operator: "gte", unit: "IELTS" },
  ] },
  { id: "valdora-digital-humanities", institutionId: "valdora", title: "Digital Humanities", level: "bachelor", credential: "BA", fieldCode: "0222", field: localized("Humanities", "علوم انسانی"), city: "Bologna", durationMonths: 36, credits: 180, tuitionAnnualEur: 2300, requirements: [
    { type: "minimum_gpa", en: "Illustrative academic benchmark: 60%", fa: "معیار تحصیلی نمونه: ۶۰٪", value: 60, scale: 100, operator: "gte" },
    { type: "portfolio", en: "Writing or digital project sample recommended", fa: "نمونهٔ نوشتاری یا پروژهٔ دیجیتال توصیه می‌شود" },
  ] },
  { id: "north-sea-business-analytics", institutionId: "north-sea", title: "Business Analytics", level: "master", credential: "MSc", fieldCode: "0413", field: localized("Business analytics", "تحلیل کسب‌وکار"), city: "Rotterdam", durationMonths: 18, credits: 90, tuitionAnnualEur: 16800, deliveryMode: "hybrid", requirements: [
    { type: "prior_degree", en: "Bachelor’s degree", fa: "مدرک کارشناسی", hard: true, value: ["bachelor", "master"], operator: "includes" },
    { type: "standardized_test", en: "Illustrative GMAT 600", fa: "نمرهٔ نمونهٔ جی‌مت ۶۰۰", value: 600, operator: "gte", unit: "GMAT" },
    { type: "experience", en: "Relevant experience is considered", fa: "سابقهٔ مرتبط بررسی می‌شود", value: 6, operator: "gte", unit: "months" },
  ] },
  { id: "nordfjord-applied-data", institutionId: "nordfjord", title: "Applied Data Science", level: "master", credential: "MSc", fieldCode: "0613", field: localized("Data science", "علوم داده"), city: "Bergen", durationMonths: 24, credits: 120, tuitionAnnualEur: 13500, requirements: [
    { type: "subject_background", en: "Quantitative degree background", fa: "پیش‌زمینهٔ تحصیلی کمی", value: ["computer", "mathematics", "engineering", "data", "economics"], operator: "includes" },
    { type: "language_test", en: "Illustrative IELTS 7.0 or equivalent", fa: "نمرهٔ نمونهٔ آیلتس ۷ یا معادل", hard: true, value: 7, operator: "gte", unit: "IELTS" },
  ] },
  { id: "lindholm-machine-learning", institutionId: "lindholm", title: "Machine Learning", level: "master", credential: "MSc", fieldCode: "0613", field: localized("Artificial intelligence", "هوش مصنوعی"), city: "Lund", durationMonths: 24, credits: 120, tuitionAnnualEur: 14200, requirements: [
    { type: "minimum_gpa", en: "Illustrative academic benchmark: 75%", fa: "معیار تحصیلی نمونه: ۷۵٪", value: 75, scale: 100, operator: "gte" },
    { type: "subject_background", en: "Programming and statistics background", fa: "پیش‌زمینهٔ برنامه‌نویسی و آمار", value: ["computer", "mathematics", "data", "statistics"], operator: "includes" },
    { type: "research", en: "Research preparation is considered", fa: "آمادگی پژوهشی بررسی می‌شود", value: 6, operator: "gte", unit: "months" },
  ] },
  { id: "monteverde-economics-data", institutionId: "monteverde", title: "Economics and Data", level: "bachelor", credential: "BSc", fieldCode: "0311", field: localized("Economics", "اقتصاد"), city: "Florence", durationMonths: 36, credits: 180, tuitionAnnualEur: 3200, requirements: [
    { type: "minimum_gpa", en: "Illustrative academic benchmark: 65%", fa: "معیار تحصیلی نمونه: ۶۵٪", value: 65, scale: 100, operator: "gte" },
    { type: "language_test", en: "Illustrative IELTS 6.0 or equivalent", fa: "نمرهٔ نمونهٔ آیلتس ۶ یا معادل", value: 6, operator: "gte", unit: "IELTS" },
  ] },
  { id: "berlin-computational-engineering", institutionId: "berlin-metropolitan", title: "Computational Engineering", level: "master", credential: "MEng", fieldCode: "0719", field: localized("Engineering", "مهندسی"), city: "Berlin", durationMonths: 24, credits: 120, tuitionAnnualEur: 1500, requirements: [
    { type: "prior_degree", en: "Relevant bachelor’s degree", fa: "مدرک کارشناسی مرتبط", hard: true, value: ["bachelor", "master"], operator: "includes" },
    { type: "experience", en: "Technical projects are considered", fa: "پروژه‌های فنی بررسی می‌شوند", value: 1, operator: "gte", unit: "projects" },
  ] },
  { id: "berlin-digital-governance-phd", institutionId: "berlin-metropolitan", title: "Digital Governance", level: "doctorate", credential: "PhD", fieldCode: "0312", field: localized("Public policy", "سیاست‌گذاری عمومی"), city: "Berlin", durationMonths: 48, tuitionAnnualEur: 0, requirements: [
    { type: "prior_degree", en: "Relevant master’s degree", fa: "مدرک کارشناسی ارشد مرتبط", hard: true, value: ["master"], operator: "includes" },
    { type: "research", en: "Research proposal and prior research", fa: "پروپوزال و سابقهٔ پژوهشی", hard: true, value: 12, operator: "gte", unit: "months" },
    { type: "supervisor_alignment", en: "Supervisor alignment must be verified", fa: "تناسب با استاد باید بررسی شود", hard: true, value: "required", operator: "required" },
  ] },
];

export const catalogPrograms: Program[] = programSeeds.map((seed, index) => ({
  id: seed.id,
  institutionId: seed.institutionId,
  canonicalTitle: seed.title,
  normalizedTitle: seed.title.toLocaleLowerCase("en").normalize("NFKD").replace(/\p{Diacritic}/gu, ""),
  studyLevel: seed.level,
  credential: seed.credential,
  fieldCode: seed.fieldCode,
  field: seed.field,
  city: seed.city,
  deliveryMode: seed.deliveryMode ?? "on_campus",
  languages: seed.languages ?? ["English"],
  durationMonths: seed.durationMonths,
  credits: seed.credits,
  tuitionAnnualEur: seed.tuitionAnnualEur,
  officialUrl: `https://catalog.applyjet.example/programs/${seed.id}`,
  status: "active",
  completeness: 0.55 + (index % 5) * 0.08,
  freshness: 0.74 + (index % 3) * 0.08,
  resolutionConfidence: 0.84 + (index % 3) * 0.05,
  requirements: requirements(seed.id, seed.requirements),
  sources: [demoSource(`program-${seed.id}`)],
  dataMode: catalogDataMode,
}));

export const sampleApplicantProfile: ApplicantProfile = {
  id: "profile-sara",
  displayName: "Sara Mohammadi",
  targetLevels: ["master", "doctorate"],
  targetFields: ["Data science", "Artificial intelligence", "Computer engineering"],
  destinationCountryCodes: ["IT", "DE", "NL"],
  preferredLanguages: ["English"],
  citizenshipCountryCode: "IR",
  residencyCountryCode: "IT",
  education: [{
    id: "education-sara-1",
    institution: "Illustrative Technical University",
    countryCode: "IR",
    level: "bachelor",
    field: "Computer Engineering",
    gradeValue: 16.8,
    gradeScale: 20,
    graduationYear: 2026,
    confirmed: true,
  }],
  tests: [{ id: "test-sara-1", kind: "IELTS", score: 7, confirmed: true }],
  experienceMonths: 6,
  researchMonths: 8,
  publications: 0,
  projects: 2,
  hasPortfolio: true,
  supervisorAligned: null,
  budgetAnnualEur: 12000,
  completeness: 0.86,
  confirmedAt: "2026-08-31T00:00:00.000Z",
  dataMode: catalogDataMode,
};

