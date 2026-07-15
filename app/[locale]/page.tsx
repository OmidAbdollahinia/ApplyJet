import { Home } from "@/components/home";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
import { localizedMetadata, organizationJsonLd } from "@/lib/seo";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))return {};return localizedMetadata(locale)}
export default async function Page({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(organizationJsonLd())}}/><Home locale={locale}/></>}
