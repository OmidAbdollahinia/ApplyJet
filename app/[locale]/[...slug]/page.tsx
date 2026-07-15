import { ContentPage } from "@/components/content-page";
import { isLocale } from "@/lib/i18n";
import { publicSlugs } from "@/lib/routes";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
export function generateStaticParams(){return ["en","fa"].flatMap(locale=>publicSlugs.map(slug=>({locale,slug:slug.split("/")})))}
export async function generateMetadata({params}:{params:Promise<{locale:string;slug:string[]}>}):Promise<Metadata>{const {locale,slug}=await params;const path=slug.join("/");const base="https://applyjet.example";return {title:`${path.split("/").pop()?.replaceAll("-"," ")} · Apply Jet`,description:locale==="fa"?"راهنمای تصمیم‌محور اپلای جت":"Decision-first academic application guidance from Apply Jet.",alternates:{canonical:`${base}/${locale}/${path}`,languages:{en:`${base}/en/${path}`,fa:`${base}/fa/${path}`}},robots:path.startsWith("demo")?{index:false}:undefined}}
export default async function Page({params}:{params:Promise<{locale:string;slug:string[]}>}){const {locale,slug}=await params;if(!isLocale(locale)||!publicSlugs.includes(slug.join("/") as never))notFound();return <ContentPage locale={locale} slug={slug.join("/")}/>}
