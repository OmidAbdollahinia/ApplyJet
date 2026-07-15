import { direction, isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";

export function generateStaticParams() { return [{ locale: "en" }, { locale: "fa" }]; }
export default async function LocaleLayout({ children, params }: { children: React.ReactNode; params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <html lang={locale} dir={direction(locale)}><body><a className="skip" href="#main">{locale === "fa" ? "رفتن به محتوای اصلی" : "Skip to main content"}</a>{children}</body></html>;
}
