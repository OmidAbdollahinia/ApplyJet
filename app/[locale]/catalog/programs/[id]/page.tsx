import { ProgramCatalogDetail } from "@/components/catalog-system";
import { PublicShell } from "@/components/public-shell";
import { getInstitutionDatabase, getProgramDatabase } from "@/lib/catalog/database-repository";
import { isLocale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  if (!isLocale(locale)) return {};
  const program = await getProgramDatabase(id);
  if (!program) return {};
  return { ...localizedMetadata(locale, `/catalog/programs/${id}`, `${program.canonicalTitle} · Apply Jet`, locale === "fa" ? "رکورد دوره و شواهد منبع." : "Source-backed program and evidence record."), robots: { index: false, follow: false, nocache: true } };
}

export default async function Page({ params }: { params: Promise<{ locale: string; id: string }> }) {
  const { locale, id } = await params;
  if (!isLocale(locale)) notFound();
  const program = await getProgramDatabase(id);
  const institution = program ? await getInstitutionDatabase(program.institutionId) : null;
  if (!program || !institution) notFound();
  return <PublicShell locale={locale}><main id="main"><ProgramCatalogDetail locale={locale} program={program} institution={institution} /></main></PublicShell>;
}
