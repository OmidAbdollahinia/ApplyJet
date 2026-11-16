import { CatalogExplorer } from "@/components/catalog-system";
import { PublicShell } from "@/components/public-shell";
import { getCatalogCoverageDatabase, searchInstitutionsDatabase, searchProgramsDatabase } from "@/lib/catalog/database-repository";
import { isLocale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return {
    ...localizedMetadata(locale, "/catalog", locale === "fa" ? "فهرست دانشگاه و دوره · اپلای جت" : "University and program catalog · Apply Jet", locale === "fa" ? "فهرست دوزبانه و مبتنی بر منبع برای جست‌وجوی دانشگاه‌ها و دوره‌ها با وضعیت داده." : "A source-backed bilingual university and program catalog with provenance and data state."),
    robots: { index: false, follow: false, nocache: true },
  };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const [institutionPage, programPage, coverage] = await Promise.all([
    searchInstitutionsDatabase({ limit: 20 }),
    searchProgramsDatabase({ limit: 20 }),
    getCatalogCoverageDatabase(),
  ]);
  return <PublicShell locale={locale}><main id="main"><CatalogExplorer locale={locale} institutions={institutionPage.items} programs={programPage.items} coverage={coverage} /></main></PublicShell>;
}
