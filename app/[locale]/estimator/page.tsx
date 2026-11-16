import { EstimatorExperience } from "@/components/profile-estimator";
import { PublicShell } from "@/components/public-shell";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { getInstitutionsByIdsDatabase, getProgramDatabase, getProgramsForEstimateDatabase } from "@/lib/catalog/database-repository";
import { isLocale } from "@/lib/i18n";
import { emptyApplicantProfile, getApplicantProfile } from "@/lib/profile/database-profile";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { ...localizedMetadata(locale, "/estimator", locale === "fa" ? "برآورد شفاف پذیرش · اپلای جت" : "Transparent admissions estimator · Apply Jet", locale === "fa" ? "تطبیق پروفایل و دوره با شرایط، ابهام و اطمینان جداگانه." : "Profile-to-program matching with explicit requirements, uncertainty, and confidence."), robots: { index: false, follow: false, nocache: true } };
}

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ program?: string }> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) notFound();
  const account = await getAuthenticatedAccount();
  const profile = account ? await getApplicantProfile(account.id) : null;
  const initialProfile = profile ?? emptyApplicantProfile(undefined, account?.displayName ?? "");
  const selected = query.program ? await getProgramDatabase(query.program) : null;
  const programs = selected ? [selected] : initialProfile.targetLevels.length ? await getProgramsForEstimateDatabase({
    levels: initialProfile.targetLevels,
    countryCodes: initialProfile.destinationCountryCodes,
    limit: 120,
  }) : [];
  const institutions = await getInstitutionsByIdsDatabase([...new Set(programs.map((program) => program.institutionId))]);
  return <PublicShell locale={locale}><main id="main"><EstimatorExperience locale={locale} initialProfile={initialProfile} institutions={institutions} programs={programs} selectedProgramId={selected?.id} authenticated={Boolean(account)} /></main></PublicShell>;
}
