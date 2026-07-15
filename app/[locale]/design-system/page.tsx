import { DesignSystem } from "@/components/reference-pages";
import { isLocale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))return {};return localizedMetadata(locale,"/design-system",locale==="fa"?"سیستم طراحی اپلای جت":"Apply Jet design system",locale==="fa"?"مرجع زندهٔ توکن‌ها، مؤلفه‌ها، مصورسازی داده و الگوهای تعاملی دوزبانهٔ اپلای جت.":"The living reference for Apply Jet tokens, components, data visualization, and bilingual interaction patterns.")}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <DesignSystem locale={locale}/>}
