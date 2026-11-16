import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { CatalogExplorer, ProgramCatalogDetail, UniversityCatalogDetail } from "@/components/catalog-system";
import { ApplicantProfileExperience, EstimatorExperience } from "@/components/profile-estimator";
import { catalogInstitutions, catalogPrograms, sampleApplicantProfile } from "@/data/catalog";

describe("bilingual catalog and estimator surfaces", () => {
  it("renders catalog search and sample disclosure in both locales", () => {
    for (const locale of ["en", "fa"] as const) {
      const markup = renderToStaticMarkup(<CatalogExplorer locale={locale} institutions={catalogInstitutions} programs={catalogPrograms} />);
      expect(markup).toContain('data-data-mode="illustrative-demo"');
      expect(markup).toContain('role="tablist"');
      expect(markup).toContain(locale === "fa" ? "دانشگاه‌ها" : "Universities");
    }
  });

  it("renders linked university and program details with requirements", () => {
    const institution = catalogInstitutions[0];
    const program = catalogPrograms[0];
    if (!institution || !program) throw new Error("Missing catalog fixtures");
    const universityMarkup = renderToStaticMarkup(<UniversityCatalogDetail locale="en" institution={institution} programs={catalogPrograms.filter((item) => item.institutionId === institution.id)} />);
    const programMarkup = renderToStaticMarkup(<ProgramCatalogDetail locale="fa" program={program} institution={institution} />);
    expect(universityMarkup).toContain("Programs at this university");
    expect(programMarkup).toContain("شرایط ثبت‌شده");
    expect(programMarkup).toContain("دادهٔ ساختگی");
  });

  it("renders confirmation-first profile and explainable estimator output", () => {
    const profileMarkup = renderToStaticMarkup(<ApplicantProfileExperience locale="en" initialProfile={sampleApplicantProfile} />);
    const estimateMarkup = renderToStaticMarkup(<EstimatorExperience locale="fa" initialProfile={sampleApplicantProfile} institutions={catalogInstitutions} programs={catalogPrograms} />);
    expect(profileMarkup).toContain("Suggestions, not overwrites");
    expect(profileMarkup).toContain("Confirm and save profile");
    expect(estimateMarkup).toContain("هیچ امتیازی احتمال پذیرش نیست");
    expect(estimateMarkup).toContain("نیاز به بررسی");
    expect(estimateMarkup).toContain('data-band="');
  });
});

