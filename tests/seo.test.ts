import { describe,expect,it } from "vitest";
import { localizedMetadata } from "@/lib/seo";
describe("localized metadata",()=>{it("creates reciprocal language alternates",()=>{const result=localizedMetadata("fa","/funding");expect(result.alternates?.canonical).toContain("/fa/funding");expect(result.alternates?.languages).toMatchObject({en:"https://applyjet.example/en/funding",fa:"https://applyjet.example/fa/funding"})})});
