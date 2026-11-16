import { ApplicantProfileExperience } from "@/components/profile-estimator";
import { PublicShell } from "@/components/public-shell";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { isLocale } from "@/lib/i18n";
import { emptyApplicantProfile, getApplicantProfile } from "@/lib/profile/database-profile";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { ...localizedMetadata(locale, "/profile", locale === "fa" ? "پروفایل متقاضی · اپلای جت" : "Applicant profile · Apply Jet", locale === "fa" ? "فرم ساختاریافته و پیش‌پرکردن رزومه با تأیید متقاضی." : "Structured applicant profile and confirmation-first resume prefill."), robots: { index: false, follow: false, nocache: true } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const account = await getAuthenticatedAccount();
  const profile = account ? await getApplicantProfile(account.id) : null;
  const initialProfile = profile ?? emptyApplicantProfile(undefined, account?.displayName ?? "");
  return <PublicShell locale={locale}><main id="main"><ApplicantProfileExperience locale={locale} initialProfile={initialProfile} authenticated={Boolean(account)} /></main></PublicShell>;
}
