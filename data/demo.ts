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

export const scholarships = Array.from({ length: 10 }, (_, i) => ({ id: `FS-${i + 1}`, name: ["Regional Study Grant", "Global Excellence Award", "Research Pathway Waiver", "International Talent Stipend", "Academic Merit Grant"][i % 5], country: ["Italy", "Germany", "Sweden", "Netherlands", "Norway"][i % 5], coverage: i % 3 === 0 ? "Tuition + stipend" : i % 3 === 1 ? "Tuition waiver" : "Partial stipend", relationship: i % 2 ? "Separate application" : "Admission-dependent", status: i < 4 ? "Potential match" : "Verify rule" }));

export const applicant = { name: "Sara Mohammadi", nationality: "Iranian", degree: "BSc Computer Engineering", target: "MSc Data Science or AI", countries: ["Italy", "Germany"], fundingNeed: "High", test: "IELTS 7.0", gpa: "16.8 / 20", experience: "1 internship · 2 academic projects", intake: "Next academic year" };
