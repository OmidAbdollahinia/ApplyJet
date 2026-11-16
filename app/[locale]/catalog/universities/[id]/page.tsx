import { PublicShell } from "@/components/public-shell";
import { UniversityCatalogDetail } from "@/components/catalog-system";
import { getInstitutionDatabase, getProgramsByInstitutionDatabase } from "@/lib/catalog/database-repository";
import { isLocale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  if (!isLocale(locale)) return {};
  const institution = await getInstitutionDatabase(id);
  if (!institution) return {};
  return { ...localizedMetadata(locale, `/catalog/universities/${id}`, `${institution.canonicalName} · Apply Jet`, locale === "fa" ? "رکورد دانشگاه و دوره‌های مرتبط با منبع." : "Source-backed university record and linked programs."), robots: { index: false, follow: false, nocache: true } };
}

export default async function Page({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  const institution = await getInstitutionDatabase(id);
  if (!institution) notFound();
  const programs = await getProgramsByInstitutionDatabase(id);
  return <PublicShell locale={locale}><main id="main"><UniversityCatalogDetail locale={locale} institution={institution} programs={programs} /></main></PublicShell>;
}
