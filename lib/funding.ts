import type { Scholarship } from "@/data/demo";

export type FundingFilterKey =
  | "nationality"
  | "country"
  | "degree"
  | "discipline"
  | "fundingType"
  | "tuition"
  | "stipend"
  | "deadline"
  | "relationship"
  | "returnObligation"
  | "admissionDependency";

export type FundingFilters = Record<FundingFilterKey, string[]>;

export const emptyFundingFilters: FundingFilters = {
  nationality: [],
  country: [],
  degree: [],
  discipline: [],
  fundingType: [],
  tuition: [],
  stipend: [],
  deadline: [],
  relationship: [],
  returnObligation: [],
  admissionDependency: [],
};

export const stipendBand = (scholarship: Scholarship) => {
  if (scholarship.stipendMonthly === 0) return "No stipend";
  if (scholarship.stipendMonthly < 800) return "Under €800/month";
  return "€800+/month";
};

export const fundingFilterValue = (
  scholarship: Scholarship,
  key: FundingFilterKey,
) => {
  const values: Record<FundingFilterKey, string> = {
    nationality: scholarship.nationalityScope,
    country: scholarship.country,
    degree: scholarship.degree,
    discipline: scholarship.discipline,
    fundingType: scholarship.type,
    tuition: scholarship.tuitionCoverage,
    stipend: stipendBand(scholarship),
    deadline: "Dec 2026",
    relationship: scholarship.relationship,
    returnObligation: scholarship.returnHomeObligation ? "Required" : "None stated",
    admissionDependency: scholarship.admissionDependency ? "Dependent" : "Independent",
  };
  return values[key];
};

export const filterScholarships = (
  records: Scholarship[],
  filters: FundingFilters,
) =>
  records.filter((scholarship) =>
    (Object.keys(filters) as FundingFilterKey[]).every((key) => {
      const selected = filters[key];
      return (
        selected.length === 0 ||
        selected.includes(fundingFilterValue(scholarship, key))
      );
    }),
  );

export type FundingConflict = {
  first: Scholarship;
  second: Scholarship;
};

export const findFundingConflicts = (selected: Scholarship[]) => {
  const conflicts: FundingConflict[] = [];
  for (let firstIndex = 0; firstIndex < selected.length; firstIndex += 1) {
    for (
      let secondIndex = firstIndex + 1;
      secondIndex < selected.length;
      secondIndex += 1
    ) {
      const first = selected[firstIndex];
      const second = selected[secondIndex];
      if (
        first.cannotCombineWith.includes(second.id) ||
        second.cannotCombineWith.includes(first.id)
      ) {
        conflicts.push({ first, second });
      }
    }
  }
  return conflicts;
};

const deadlineDay = (scholarship: Scholarship) => {
  const match = scholarship.deadline.match(/\d+/);
  return match ? Number(match[0]) : 0;
};

export const fundingStackSummary = (
  selected: Scholarship[],
  estimatedExposure = 18000,
) => {
  const tuitionValue = selected.reduce(
    (total, scholarship) => total + scholarship.tuitionValue,
    0,
  );
  const stipendValue = selected.reduce(
    (total, scholarship) =>
      total + scholarship.stipendMonthly * scholarship.durationMonths,
    0,
  );
  const deadlineConflict = selected.some((first, firstIndex) =>
    selected.some(
      (second, secondIndex) =>
        secondIndex > firstIndex &&
        Math.abs(deadlineDay(first) - deadlineDay(second)) <= 3,
    ),
  );
  return {
    tuitionValue,
    stipendValue,
    remainingExposure: Math.max(0, estimatedExposure - tuitionValue),
    conflicts: findFundingConflicts(selected),
    deadlineConflict,
    admissionDependencies: selected.filter(
      (scholarship) => scholarship.admissionDependency,
    ).length,
    obligations: selected.filter(
      (scholarship) => scholarship.returnHomeObligation,
    ).length,
  };
};
