export type OfferDimension = "academic" | "financial" | "career" | "city";
export type OfferWeights = Record<OfferDimension, number>;

export const defaultOfferWeights: OfferWeights = {
  academic: 4,
  financial: 5,
  career: 4,
  city: 2,
};

export type OfferRecord = {
  id: string;
  name: string;
  location: string;
  dimensions: Record<OfferDimension, number>;
  values: Record<string, string>;
};

export const offerCriteria = [
  "Academic fit",
  "Curriculum",
  "Faculty fit",
  "Tuition",
  "Scholarship",
  "Stipend",
  "Living cost estimate",
  "Total exposure",
  "City",
  "Career relevance",
  "Conditions",
  "Acceptance deadline",
  "Personal preference",
] as const;

export const offerRecords: OfferRecord[] = [
  {
    id: "OFF-1",
    name: "Politecnico Aurora",
    location: "Turin, Italy",
    dimensions: { academic: 5, financial: 5, career: 4, city: 4 },
    values: {
      "Academic fit": "Strong course-level alignment",
      Curriculum: "Data systems + applied ML",
      "Faculty fit": "Two verified research groups",
      Tuition: "€3,900 / year",
      Scholarship: "Regional grant · verify income year",
      Stipend: "€600 / month · conditional",
      "Living cost estimate": "€10,800 / year · illustrative",
      "Total exposure": "€7,500 / year · illustrative",
      City: "Turin",
      "Career relevance": "Strong data engineering route",
      Conditions: "Official degree certificate",
      "Acceptance deadline": "12 Apr 2027",
      "Personal preference": "High · applicant-set",
    },
  },
  {
    id: "OFF-2",
    name: "Rhine Institute",
    location: "Cologne, Germany",
    dimensions: { academic: 4, financial: 4, career: 5, city: 3 },
    values: {
      "Academic fit": "Good prerequisites; one elective gap",
      Curriculum: "AI engineering + deployment",
      "Faculty fit": "One verified lab alignment",
      Tuition: "€0 tuition · semester fees apply",
      Scholarship: "Merit award · separate application",
      Stipend: "None stated",
      "Living cost estimate": "€13,200 / year · illustrative",
      "Total exposure": "€13,900 / year · illustrative",
      City: "Cologne",
      "Career relevance": "Very strong applied AI route",
      Conditions: "Final transcript + language certificate",
      "Acceptance deadline": "18 Apr 2027",
      "Personal preference": "Medium · applicant-set",
    },
  },
  {
    id: "OFF-3",
    name: "University of Valdora",
    location: "Bologna, Italy",
    dimensions: { academic: 4, financial: 5, career: 3, city: 5 },
    values: {
      "Academic fit": "Strong statistics foundation",
      Curriculum: "Computer science + analytics",
      "Faculty fit": "General alignment; verify supervision",
      Tuition: "€2,800 / year",
      Scholarship: "Regional grant · potential match",
      Stipend: "€600 / month · conditional",
      "Living cost estimate": "€11,400 / year · illustrative",
      "Total exposure": "€7,000 / year · illustrative",
      City: "Bologna",
      "Career relevance": "Broad analytics route",
      Conditions: "Translated grading scale",
      "Acceptance deadline": "09 Apr 2027",
      "Personal preference": "Very high · applicant-set",
    },
  },
  {
    id: "OFF-4",
    name: "North Sea University",
    location: "Rotterdam, Netherlands",
    dimensions: { academic: 5, financial: 2, career: 5, city: 4 },
    values: {
      "Academic fit": "Strong analytics alignment",
      Curriculum: "Business analytics + optimization",
      "Faculty fit": "Two relevant faculty profiles",
      Tuition: "€16,800 / year",
      Scholarship: "Partial merit award",
      Stipend: "None stated",
      "Living cost estimate": "€15,000 / year · illustrative",
      "Total exposure": "€25,800 / year · illustrative",
      City: "Rotterdam",
      "Career relevance": "Very strong industry network",
      Conditions: "Deposit due with acceptance",
      "Acceptance deadline": "15 Apr 2027",
      "Personal preference": "High · applicant-set",
    },
  },
];

export const rankOffers = (
  records: OfferRecord[],
  weights: OfferWeights,
) =>
  records
    .map((offer) => ({
      offer,
      total: (Object.keys(weights) as OfferDimension[]).reduce(
        (sum, dimension) =>
          sum + offer.dimensions[dimension] * weights[dimension],
        0,
      ),
    }))
    .sort(
      (first, second) =>
        second.total - first.total || first.offer.name.localeCompare(second.offer.name),
    );
