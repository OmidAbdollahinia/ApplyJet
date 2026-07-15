export const dataMode = "illustrative-demo" as const;

export type ProgramStatus =
  | "Eligible"
  | "Likely eligible"
  | "Conditional"
  | "Missing evidence"
  | "Ambiguous"
  | "Not eligible";

export type Program = {
  id: string;
  university: string;
  name: string;
  country: string;
  degree: "Master's" | "Bachelor's";
  discipline: string;
  tuition: number;
  funding: "Strong" | "Possible" | "Limited";
  status: ProgramStatus;
  deadline: string;
  duration: "18 months" | "24 months";
  language: "English";
  prerequisites: "Course mapping" | "Portfolio review" | "Degree match";
  test: "IELTS 6.5" | "IELTS 7.0";
  intake: "Autumn 2027" | "Spring 2027";
  orientation: "On campus" | "Hybrid";
  evidenceConfidence: "High" | "Medium" | "Needs review";
  evidenceReviewed: string;
  fit: string[];
  fitSummary: string;
  uncertainty: string;
};

export type FundingStatus =
  | "Potential match"
  | "Verify rule"
  | "Not matched";

export type Scholarship = {
  id: string;
  name: string;
  type: "Regional grant" | "Merit award" | "Research waiver";
  country: string;
  nationalityScope: "Iranian applicants" | "International" | "Non-EU";
  degree: "Master's" | "Bachelor's";
  discipline: "All disciplines" | "STEM" | "Data and AI";
  tuitionCoverage: "Full" | "Partial" | "None";
  tuitionValue: number;
  stipendMonthly: number;
  durationMonths: 10 | 12;
  relationship: "Separate application" | "Automatic consideration";
  returnHomeObligation: boolean;
  admissionDependency: boolean;
  deadline: string;
  status: FundingStatus;
  benefitSummary: string;
  uncertainty: string;
  evidenceConfidence: "High" | "Medium" | "Needs review";
  evidenceReviewed: string;
  cannotCombineWith: string[];
};

const seeds = [
  ["Politecnico Aurora", "Data Science & Engineering", "Italy", "Data Science", 3900, "Strong", "Eligible"],
  ["Rhine Institute of Technology", "Artificial Intelligence", "Germany", "Artificial Intelligence", 0, "Possible", "Conditional"],
  ["University of Valdora", "Computer Science", "Italy", "Computer Science", 2800, "Strong", "Eligible"],
  ["North Sea University", "Business Analytics", "Netherlands", "Business Analytics", 16800, "Limited", "Ambiguous"],
  ["Nordfjord University", "Applied Data Science", "Norway", "Data Science", 13500, "Possible", "Missing evidence"],
  ["Lindholm University", "Machine Learning", "Sweden", "Artificial Intelligence", 14200, "Strong", "Conditional"],
  ["Università Monteverde", "Economics and Data", "Italy", "Economics", 3200, "Strong", "Eligible"],
  ["Berlin Metropolitan University", "Computational Engineering", "Germany", "Engineering", 0, "Possible", "Eligible"],
  ["Delft City University", "Finance & Technology", "Netherlands", "Finance", 17500, "Limited", "Ambiguous"],
  ["Uppsala Lakes University", "Public Policy Analytics", "Sweden", "Public Policy", 12800, "Strong", "Conditional"],
  ["University of Bellacqua", "AI for Industry", "Italy", "Artificial Intelligence", 4100, "Possible", "Eligible"],
  ["Munich Applied Sciences", "Data Engineering", "Germany", "Engineering", 1500, "Possible", "Missing evidence"],
  ["Bergen Technical University", "Computer Science", "Norway", "Computer Science", 12100, "Limited", "Eligible"],
  ["Rotterdam School of Economics", "Quantitative Finance", "Netherlands", "Finance", 18100, "Possible", "Conditional"],
  ["Stockholm Civic University", "Digital Governance", "Sweden", "Public Policy", 11900, "Strong", "Ambiguous"]
] as const;

export const programs: Program[] = seeds.map((p, i) => {
  const seededStatus = p[6] as ProgramStatus;
  const status: ProgramStatus =
    i === 7 ? "Likely eligible" : i === 12 ? "Not eligible" : seededStatus;
  const evidenceConfidence: Program["evidenceConfidence"] =
    status === "Eligible" || status === "Likely eligible"
      ? "High"
      : status === "Conditional"
        ? "Medium"
        : "Needs review";

  return {
    id: `AJ-${i + 101}`,
    university: p[0],
    name: p[1],
    country: p[2],
    degree: i === 9 || i === 14 ? "Bachelor's" : "Master's",
    discipline: p[3],
    tuition: p[4],
    funding: p[5],
    status,
    deadline: `Illustrative · ${15 + i} Jan 2027`,
    duration: i % 3 === 0 ? "18 months" : "24 months",
    language: "English",
    prerequisites:
      i % 3 === 0
        ? "Course mapping"
        : i % 3 === 1
          ? "Portfolio review"
          : "Degree match",
    test: i % 4 === 0 ? "IELTS 7.0" : "IELTS 6.5",
    intake: i % 5 === 0 ? "Spring 2027" : "Autumn 2027",
    orientation: i % 4 === 0 ? "Hybrid" : "On campus",
    evidenceConfidence,
    evidenceReviewed: `Illustratively reviewed ${12 + (i % 8)} Jun 2026`,
    fit:
      i % 2
        ? ["Course fit", "Budget review"]
        : ["Strong prerequisites", "Funding fit"],
    fitSummary:
      i % 2
        ? "The curriculum connects well with Sara’s academic projects."
        : "The prerequisite pattern aligns with Sara’s verified coursework.",
    uncertainty:
      status === "Eligible" || status === "Likely eligible"
        ? "The final tuition and funding calendar still require official verification."
        : "One formal prerequisite or source interpretation remains unresolved.",
  };
});

export const scholarships: Scholarship[] = Array.from(
  { length: 10 },
  (_, i) => {
    const tuitionCoverage: Scholarship["tuitionCoverage"] =
      i % 3 === 0 ? "Full" : i % 3 === 1 ? "Partial" : "None";
    const stipendMonthly = i % 3 === 2 ? 900 : i % 3 === 0 ? 600 : 0;
    const status: FundingStatus =
      i < 4 ? "Potential match" : i === 9 ? "Not matched" : "Verify rule";
    return {
      id: `FS-${i + 1}`,
      name: [
        "Regional Study Grant",
        "Global Excellence Award",
        "Research Pathway Waiver",
        "International Talent Stipend",
        "Academic Merit Grant",
      ][i % 5],
      type: i % 3 === 0 ? "Regional grant" : i % 3 === 1 ? "Merit award" : "Research waiver",
      country: ["Italy", "Germany", "Sweden", "Netherlands", "Norway"][i % 5],
      nationalityScope:
        i % 3 === 0
          ? "Iranian applicants"
          : i % 3 === 1
            ? "International"
            : "Non-EU",
      degree: i === 8 ? "Bachelor's" : "Master's",
      discipline: i % 3 === 0 ? "All disciplines" : i % 3 === 1 ? "STEM" : "Data and AI",
      tuitionCoverage,
      tuitionValue:
        tuitionCoverage === "Full" ? 14000 : tuitionCoverage === "Partial" ? 6000 : 0,
      stipendMonthly,
      durationMonths: i % 2 === 0 ? 12 : 10,
      relationship: i % 2 === 0 ? "Automatic consideration" : "Separate application",
      returnHomeObligation: i % 4 === 3,
      admissionDependency: i % 2 === 0,
      deadline: `Illustrative · ${8 + i} Dec 2026`,
      status,
      benefitSummary:
        tuitionCoverage === "Full"
          ? "Illustrative full tuition coverage with a conditional living-cost component."
          : tuitionCoverage === "Partial"
            ? "Illustrative tuition reduction; living costs remain applicant-funded."
            : "Illustrative monthly stipend with no stated tuition waiver.",
      uncertainty:
        status === "Potential match"
          ? "The income year and combination rule still require official verification."
          : status === "Verify rule"
            ? "Nationality or admission-dependency wording remains unresolved."
            : "The current illustrative nationality rule does not match Sara’s profile.",
      evidenceConfidence:
        status === "Potential match" ? "High" : status === "Verify rule" ? "Medium" : "Needs review",
      evidenceReviewed: `Illustratively reviewed ${4 + (i % 8)} Jul 2026`,
      cannotCombineWith:
        i === 0 ? ["FS-2"] : i === 1 ? ["FS-1"] : i === 2 ? ["FS-4"] : i === 3 ? ["FS-3"] : [],
    };
  },
);

export const applicant = { name: "Sara Mohammadi", nationality: "Iranian", degree: "BSc Computer Engineering", target: "MSc Data Science or AI", countries: ["Italy", "Germany"], fundingNeed: "High", test: "IELTS 7.0", gpa: "16.8 / 20", experience: "1 internship · 2 academic projects", intake: "Next academic year" };
