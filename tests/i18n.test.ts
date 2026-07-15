import { describe,expect,it } from "vitest";
import { direction,isLocale } from "@/lib/i18n";
describe("locale routing",()=>{it("accepts exactly the supported locales",()=>{expect(isLocale("en")).toBe(true);expect(isLocale("fa")).toBe(true);expect(isLocale("de")).toBe(false)});it("sets Persian RTL and English LTR",()=>{expect(direction("fa")).toBe("rtl");expect(direction("en")).toBe("ltr")})});
