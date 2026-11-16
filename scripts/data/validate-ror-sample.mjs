#!/usr/bin/env node

import { closeDatabase, mapRorRecord } from "./common.mjs";

let bytes = 0;
let records = [];
for (let page = 1; page <= 5; page += 1) {
  const url = new URL("https://api.ror.org/v2/organizations");
  url.searchParams.set("query", "University");
  url.searchParams.set("page", String(page));
  const response = await fetch(url, { headers: { "user-agent": "ApplyJet-Parser-Validator/0.1" } });
  if (!response.ok) throw new Error(`ROR API returned ${response.status}`);
  const text = await response.text();
  bytes += Buffer.byteLength(text);
  if (bytes > 5 * 1024 * 1024) throw new Error("ROR validation sample exceeded 5 MB");
  const payload = JSON.parse(text);
  records.push(...(payload.items ?? []));
}
const mapped = records.map(mapRorRecord).filter(Boolean);
if (records.length !== 100 || mapped.length === 0) throw new Error("ROR sample did not produce the expected parser coverage");
console.log(JSON.stringify({ records: records.length, mappedEducationalInstitutions: mapped.length, bytes, first: mapped[0] }, null, 2));
await closeDatabase();
