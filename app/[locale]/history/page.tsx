import { ApplicationHistory } from "@/components/application-history";
import { PublicShell } from "@/components/public-shell";
import { isLocale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { ...localizedMetadata(locale, "/history", locale === "fa" ? "تاریخچهٔ پذیرش · اپلای جت" : "Admissions history · Apply Jet", locale === "fa" ? "برآوردهای ذخیره‌شده و نتایج درخواست." : "Saved estimates and application outcomes."), robots: { index: false, follow: false, nocache: true } };
}

export default async function Page({ params, searchParams }: { params: Promise<{ locale: string }>; searchParams: Promise<{ program?: string }> }) {
  const [{ locale }, query] = await Promise.all([params, searchParams]);
  if (!isLocale(locale)) notFound();
  return <PublicShell locale={locale}><ApplicationHistory locale={locale} initialProgramId={query.program} /></PublicShell>;
}
