import { describe, expect, it } from "vitest";
// The ingestion runtime is intentionally plain ESM so it can run without a TS loader.
// @ts-expect-error no declaration file for the Node ingestion module
import { mapRorRecord } from "../scripts/data/common.mjs";
// @ts-expect-error no declaration file for the Node ingestion module
import { dedupeMurCourseRows, deqarCountryCode, groupDeqarInstitutionRows } from "../scripts/data/parsers.mjs";

describe("source parser fixtures", () => {
  it("publishes only active educational ROR records with mandatory geography", () => {
    const record = mapRorRecord({
      id: "https://ror.org/012345678",
      status: "active",
      types: ["education"],
      names: [{ value: "Fixture University", types: ["ror_display"] }],
      locations: [{ geonames_details: { country_code: "IT", name: "Milan" } }],
      links: [{ type: "website", value: "https://fixture.example" }],
      domains: ["fixture.example"],
      external_ids: [],
    });
    expect(record).toMatchObject({ canonicalName: "Fixture University", countryCode: "IT", city: "Milan" });
    expect(mapRorRecord({ status: "inactive", types: ["education"] })).toBeNull();
  });

  it("groups DEQAR campus rows and resolves current country codes", () => {
    const grouped = groupDeqarInstitutionRows([
      { deqar_id: "DEQARINST1", country: "France", city: "Paris" },
      { deqar_id: "DEQARINST1", country: "France", city: "Lyon" },
    ]);
    expect(grouped).toHaveLength(1);
    expect(grouped[0].sourceRows).toHaveLength(2);
    expect(deqarCountryCode("France")).toBe("FR");
    expect(deqarCountryCode("Russia")).toBe("RU");
    expect(deqarCountryCode("United Kingdom")).toBe("GB");
  });

  it("deduplicates MUR offerings without inventing unknown study levels", () => {
    const rows = dedupeMurCourseRows([
      { AteneoCOD: 1, CorsoNOME: "Computer Science", ClasseNUMERO: "L-31", SedeC: 10, Isc: 7 },
      { AteneoCOD: 1, CorsoNOME: "Computer Science", ClasseNUMERO: "L-31", SedeC: 11, Isc: 5 },
      { AteneoCOD: 1, CorsoNOME: "Data Science", ClasseNUMERO: "LM-91", SedeC: 12, Isc: 3 },
      { AteneoCOD: 1, CorsoNOME: "Legacy Course", ClasseNUMERO: "OLD", SedeC: 13, Isc: 2 },
    ]);
    expect(rows).toHaveLength(3);
    expect([...rows.values()].find((row: Record<string, unknown>) => row.CorsoNOME === "Computer Science")).toMatchObject({ level: "bachelor", enrolled: 12, courseCodes: [10, 11] });
    expect([...rows.values()].find((row: Record<string, unknown>) => row.CorsoNOME === "Data Science")?.level).toBe("master");
    expect([...rows.values()].find((row: Record<string, unknown>) => row.CorsoNOME === "Legacy Course")?.level).toBeNull();
  });
});
