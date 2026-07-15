import { Vision } from "@/components/reference-pages";
import { isLocale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))return {};return localizedMetadata(locale,"/vision",locale==="fa"?"چشم‌انداز محصول اپلای جت":"Apply Jet product vision",locale==="fa"?"چشم‌انداز کامل و اکتشافی اپلای جت برای برنامه‌ریزی مبتنی بر شواهد، از آمادگی تا تصمیم.":"Apply Jet’s exploratory full-journey vision for evidence-aware planning from readiness through decision.")}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <Vision locale={locale}/>}
