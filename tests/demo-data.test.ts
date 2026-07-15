import { describe,expect,it } from "vitest";
import { dataMode,programs,scholarships } from "@/data/demo";
describe("illustrative demo data",()=>{it("is visibly configured as illustrative",()=>expect(dataMode).toBe("illustrative-demo"));it("has the required program breadth",()=>{expect(programs).toHaveLength(15);expect(new Set(programs.map(x=>x.country)).size).toBeGreaterThanOrEqual(5)});it("includes ten funding records",()=>expect(scholarships).toHaveLength(10));it("never includes admission probabilities",()=>expect(JSON.stringify(programs)).not.toMatch(/probability|chance|percent/i))});
