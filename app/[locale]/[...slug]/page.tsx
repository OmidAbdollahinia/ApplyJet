import { ContentPage } from "@/components/content-page";
import { isLocale } from "@/lib/i18n";
import { getPublicPageContent } from "@/lib/public-content";
import { publicSlugs } from "@/lib/routes";
import { localizedMetadata } from "@/lib/seo";
import type { Metadata } from "next";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return ["en", "fa"].flatMap((locale) =>
    publicSlugs.map((slug) => ({ locale, slug: slug.split("/") })),
  );
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isLocale(locale)) return {};
  const path = slug.join("/");
  const page = getPublicPageContent(locale, path);
  return localizedMetadata(
    locale,
    `/${path}`,
    `${page.title} · Apply Jet`,
    page.description,
  );
}

export default async function Page({
  params,
}: {
  params: Promise<{ locale: string; slug: string[] }>;
}) {
  const { locale, slug } = await params;
  if (!isLocale(locale) || !publicSlugs.includes(slug.join("/") as never))
    notFound();
  return <ContentPage locale={locale} slug={slug.join("/")} />;
}
