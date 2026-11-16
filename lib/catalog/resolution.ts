import type { Institution } from "./types";
import { normalizeCatalogText } from "./repository";

export type InstitutionCandidate = {
  canonicalName: string;
  countryCode: string;
  city?: string;
  domain?: string;
  externalIds?: Institution["externalIds"];
};

const tokenSimilarity = (left: string, right: string) => {
  const a = new Set(normalizeCatalogText(left).split(" ").filter(Boolean));
  const b = new Set(normalizeCatalogText(right).split(" ").filter(Boolean));
  const union = new Set([...a, ...b]);
  if (!union.size) return 0;
  return [...a].filter((token) => b.has(token)).length / union.size;
};

export function scoreInstitutionCandidate(candidate: InstitutionCandidate, institution: Institution) {
  const candidateIds = candidate.externalIds ?? {};
  for (const key of ["ror", "deqar", "national"] as const) {
    if (candidateIds[key] && candidateIds[key] === institution.externalIds[key]) {
      return { score: 1, reason: `exact_${key}` as const, automatic: true };
    }
  }

  const domain = candidate.domain?.toLocaleLowerCase("en").replace(/^www\./, "");
  if (domain && institution.domains.some((item) => item.toLocaleLowerCase("en").replace(/^www\./, "") === domain)) {
    return { score: 0.98, reason: "exact_domain" as const, automatic: true };
  }

  if (candidate.countryCode !== institution.countryCode) {
    return { score: 0, reason: "country_conflict" as const, automatic: false };
  }

  const nameScore = Math.max(tokenSimilarity(candidate.canonicalName, institution.canonicalName), ...institution.aliases.map((alias) => tokenSimilarity(candidate.canonicalName, alias)));
  const cityMatches = Boolean(candidate.city && normalizeCatalogText(candidate.city) === normalizeCatalogText(institution.city));
  const score = Math.min(0.96, nameScore * 0.84 + (cityMatches ? 0.12 : 0));
  return {
    score,
    reason: cityMatches ? "name_country_city" as const : "name_country" as const,
    automatic: score >= 0.92,
  };
}

