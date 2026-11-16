import { deriveItalianStudyLevel, normalizeText } from "./common.mjs";

const countryOverrides = new Map(Object.entries({
  "belgium flemish community": "BE",
  "belgium french community": "BE",
  "belgium german speaking community": "BE",
  "bosnia and herzegovina": "BA",
  "burkina faso": "BF",
  "cape verde": "CV",
  "china people s republic of": "CN",
  "cote d ivoire ivory coast": "CI",
  "czech republic": "CZ",
  france: "FR",
  "holy see": "VA",
  "hong kong": "HK",
  "korea south": "KR",
  kosovo: "XK",
  moldova: "MD",
  "north macedonia": "MK",
  russia: "RU",
  serbia: "RS",
  syria: "SY",
  tanzania: "TZ",
  turkiye: "TR",
  "united kingdom": "GB",
  "united kingdom england": "GB",
  "united kingdom northern ireland": "GB",
  "united kingdom scotland": "GB",
  "united kingdom wales": "GB",
  "united states": "US",
  venezuela: "VE",
  vietnam: "VN",
}));

const withdrawnCountryCodes = new Set([
  "AN", "BU", "CS", "DD", "DY", "FQ", "FX", "HV", "JT", "MI", "NH",
  "NQ", "NT", "PC", "PU", "PZ", "RH", "SK", "SU", "TP", "UK", "VD",
  "WK", "YD", "YU", "ZR",
]);

function buildCountryMap() {
  const names = new Intl.DisplayNames(["en"], { type: "region" });
  const map = new Map();
  for (let first = 65; first <= 90; first += 1) {
    for (let second = 65; second <= 90; second += 1) {
      const code = String.fromCharCode(first, second);
      if (withdrawnCountryCodes.has(code)) continue;
      const label = names.of(code);
      if (label && label !== code) map.set(normalizeText(label), code);
    }
  }
  for (const [name, code] of countryOverrides) map.set(name, code);
  return map;
}

const countryMap = buildCountryMap();

export function deqarCountryCode(value) {
  return countryMap.get(normalizeText(value)) ?? null;
}

export function groupDeqarInstitutionRows(rows) {
  const byId = new Map();
  for (const row of rows) {
    const key = row.deqar_id;
    if (!key) continue;
    if (!byId.has(key)) byId.set(key, []);
    byId.get(key).push(row);
  }
  return [...byId.values()].map((sourceRows) => ({ ...sourceRows[0], sourceRows }));
}

export function dedupeMurCourseRows(records) {
  const deduped = new Map();
  for (const record of records) {
    const level = deriveItalianStudyLevel(record.ClasseNUMERO);
    const key = [record.AteneoCOD, normalizeText(record.CorsoNOME), level ?? record.ClasseNUMERO].join(":");
    const existing = deduped.get(key);
    if (existing) {
      existing.enrolled += Number(record.Isc ?? 0);
      if (!existing.classCodes.includes(record.ClasseNUMERO)) existing.classCodes.push(record.ClasseNUMERO);
      if (!existing.courseCodes.includes(record.SedeC)) existing.courseCodes.push(record.SedeC);
    } else {
      deduped.set(key, {
        ...record,
        level,
        enrolled: Number(record.Isc ?? 0),
        classCodes: [record.ClasseNUMERO],
        courseCodes: [record.SedeC],
      });
    }
  }
  return deduped;
}
