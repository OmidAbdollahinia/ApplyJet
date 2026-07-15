import { DemoShell } from "@/components/demo-shell";
import { isLocale } from "@/lib/i18n";
import { localizedMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
export async function generateMetadata({params}:{params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))return {};return {...localizedMetadata(locale,"/demo",locale==="fa"?"فضای کار نمایشی اپلای جت":"Apply Jet illustrative workspace",locale==="fa"?"نسخهٔ نمایشی چشم‌انداز محصول با داده‌ها و تحلیل‌های نمونه؛ نتایج پیش از اقدام باید بررسی شوند.":"An illustrative product-vision workspace using sample data and simulated analysis; verify results before acting."),robots:{index:false,follow:false,nocache:true}}}
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <DemoShell locale={locale}>{children}</DemoShell>}
