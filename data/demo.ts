export const dataMode = "illustrative-demo" as const;

export type Program = { id: string; university: string; name: string; country: string; discipline: string; tuition: number; funding: "Strong" | "Possible" | "Limited"; status: "Eligible" | "Conditional" | "Ambiguous" | "Missing evidence"; deadline: string; fit: string[] };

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

export const programs: Program[] = seeds.map((p, i) => ({ id: `AJ-${i + 101}`, university: p[0], name: p[1], country: p[2], discipline: p[3], tuition: p[4], funding: p[5], status: p[6], deadline: `Illustrative · ${15 + i} Jan 2027`, fit: i % 2 ? ["Course fit", "Budget review"] : ["Strong prerequisites", "Funding fit"] }));

export const scholarships = Array.from({ length: 10 }, (_, i) => ({ id: `FS-${i + 1}`, name: ["Regional Study Grant", "Global Excellence Award", "Research Pathway Waiver", "International Talent Stipend", "Academic Merit Grant"][i % 5], country: ["Italy", "Germany", "Sweden", "Netherlands", "Norway"][i % 5], coverage: i % 3 === 0 ? "Tuition + stipend" : i % 3 === 1 ? "Tuition waiver" : "Partial stipend", relationship: i % 2 ? "Separate application" : "Admission-dependent", status: i < 4 ? "Potential match" : "Verify rule" }));

export const applicant = { name: "Sara Mohammadi", nationality: "Iranian", degree: "BSc Computer Engineering", target: "MSc Data Science or AI", countries: ["Italy", "Germany"], fundingNeed: "High", test: "IELTS 7.0", gpa: "16.8 / 20", experience: "1 internship · 2 academic projects", intake: "Next academic year" };
