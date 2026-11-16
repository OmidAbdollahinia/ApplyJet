import { AccountExperience } from "@/components/account-experience";
import { PublicShell } from "@/components/public-shell";
import { getAuthenticatedAccount } from "@/lib/auth/session";
import { isLocale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { ...localizedMetadata(locale, "/account", locale === "fa" ? "حساب · اپلای جت" : "Account · Apply Jet", locale === "fa" ? "مدیریت حساب، داده و حریم خصوصی." : "Manage account, data, and privacy."), robots: { index: false, follow: false, nocache: true } };
}

export default async function Page({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <PublicShell locale={locale}><AccountExperience locale={locale} initialAccount={await getAuthenticatedAccount()} /></PublicShell>;
}
