export const catalogDataMode = "illustrative-demo" as const;

export const sourceBackedCatalogDataMode = "source-backed-catalog" as const;
export const userProvidedDataMode = "user-provided" as const;

export type CatalogDataMode = typeof catalogDataMode | typeof sourceBackedCatalogDataMode | typeof userProvidedDataMode;

export type StudyLevel =
  | "short_cycle"
  | "bachelor"
  | "master"
  | "doctorate";

export type SourceAuthority =
  | "official"
  | "registry"
  | "research"
  | "community";

export type ConfidenceLevel = "low" | "medium" | "high";

export type FitBand =
  | "strong_fit"
  | "competitive"
  | "reach"
  | "ineligible"
  | "insufficient_data";

export type LocalizedText = {
  en: string;
  fa: string;
};

export type SourceEvidence = {
  sourceName: string;
  sourceUrl: string;
  retrievedAt: string;
  lastVerifiedAt?: string;
  authority: SourceAuthority;
  dataMode: CatalogDataMode;
};

export type Institution = {
  id: string;
  canonicalName: string;
  normalizedName: string;
  aliases: string[];
  countryCode: string;
  country: LocalizedText;
  city: string;
  website?: string;
  domains: string[];
  externalIds: Partial<Record<"ror" | "deqar" | "national", string>>;
  institutionType: "university" | "institute" | "university_of_applied_sciences";
  status: "active" | "inactive" | "unknown";
  completeness: number;
  identityConfidence: number;
  sources: SourceEvidence[];
  dataMode: CatalogDataMode;
  programCount?: number;
};

export type RequirementType =
  | "prior_degree"
  | "minimum_gpa"
  | "subject_background"
  | "language_test"
  | "standardized_test"
  | "experience"
  | "portfolio"
  | "research"
  | "supervisor_alignment";

export type ProgramRequirement = {
  id: string;
  type: RequirementType;
  label: LocalizedText;
  hard: boolean;
  operator?: "gte" | "includes" | "required";
  value?: number | string | string[];
  scale?: number;
  unit?: string;
  applicableTo: "all" | "international" | "domestic";
  evidenceStrength: number;
  source: SourceEvidence;
  dataMode: CatalogDataMode;
};

export type Program = {
  id: string;
  institutionId: string;
  canonicalTitle: string;
  normalizedTitle: string;
  originalTitle?: string;
  studyLevel: StudyLevel;
  credential: string;
  fieldCode?: string;
  field: LocalizedText;
  city: string;
  deliveryMode: "on_campus" | "hybrid" | "online" | "unknown";
  languages: string[];
  durationMonths?: number;
  credits?: number;
  tuitionAnnualEur?: number;
  officialUrl?: string;
  status: "active" | "potentially_inactive" | "unknown";
  completeness: number;
  freshness: number;
  resolutionConfidence: number;
  requirements: ProgramRequirement[];
  sources: SourceEvidence[];
  dataMode: CatalogDataMode;
  institutionName?: string;
  institutionCountryCode?: string;
};

export type Qualification = {
  id: string;
  title: string;
  studyLevel: StudyLevel;
  awardingInstitutionIds: string[];
  linkedProgramIds: string[];
  sources: SourceEvidence[];
  dataMode: CatalogDataMode;
};

export type EducationRecord = {
  id: string;
  institution: string;
  countryCode: string;
  level: StudyLevel;
  field: string;
  gradeValue?: number;
  gradeScale?: number;
  graduationYear?: number;
  confirmed: boolean;
};

export type TestScore = {
  id: string;
  kind: "IELTS" | "TOEFL" | "Duolingo" | "GRE" | "GMAT" | "SAT" | "ACT";
  score: number;
  confirmed: boolean;
};

export type ApplicantProfile = {
  id: string;
  displayName: string;
  targetLevels: StudyLevel[];
  targetFields: string[];
  destinationCountryCodes: string[];
  preferredLanguages: string[];
  citizenshipCountryCode?: string;
  residencyCountryCode?: string;
  education: EducationRecord[];
  tests: TestScore[];
  experienceMonths: number;
  researchMonths: number;
  publications: number;
  projects: number;
  hasPortfolio: boolean | null;
  supervisorAligned: boolean | null;
  budgetAnnualEur?: number;
  completeness: number;
  confirmedAt?: string;
  dataMode: CatalogDataMode;
};

export type EstimateResult = {
  programId: string;
  institutionId: string;
  fitBand: FitBand;
  matchScore?: number;
  confidence: ConfidenceLevel;
  confidenceScore: number;
  evidenceCoverage: number;
  whyConsidered: LocalizedText;
  strengths: LocalizedText[];
  unmetRequirements: LocalizedText[];
  unknownRequirements: LocalizedText[];
  verificationNeed: LocalizedText;
  nextAction: LocalizedText;
  evidence: SourceEvidence[];
  scoringVersion: string;
  dataMode: CatalogDataMode;
};

export type EstimateRun = {
  id: string;
  profileId: string;
  createdAt: string;
  results: EstimateResult[];
  scoringVersion: string;
  dataMode: CatalogDataMode;
};

export type ApplicationOutcomeStatus =
  | "applied"
  | "interviewed"
  | "admitted"
  | "rejected"
  | "waitlisted"
  | "withdrawn";

export type ApplicationOutcome = {
  id: string;
  profileId: string;
  programId: string;
  intake: string;
  applicationDate?: string;
  status: ApplicationOutcomeStatus;
  fundingResult?: string;
  consentToAnonymizedAnalysis: boolean;
  dataMode: CatalogDataMode;
};

export type CursorPage<T> = {
  items: T[];
  nextCursor: string | null;
  total: number;
  dataMode: CatalogDataMode;
};

export type CatalogCoverage = {
  institutions: number;
  programs: number;
  linkedPrograms: number;
  countries: number;
  byCountry: Array<{
    countryCode: string;
    country: LocalizedText;
    institutions: number;
    programs: number;
    levels: Record<StudyLevel, number>;
  }>;
  dataMode: CatalogDataMode;
};
