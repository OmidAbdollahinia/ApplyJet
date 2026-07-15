import { ModulePage, Overview, Programs } from "@/components/demo-pages";
import { isLocale } from "@/lib/i18n";
import { demoSlugs } from "@/lib/routes";
import { notFound } from "next/navigation";
export function generateStaticParams(){return demoSlugs.map(module=>({module}))}
export default async function Page({params}:{params:Promise<{locale:string;module:string}>}){const {locale,module}=await params;if(!isLocale(locale)||!demoSlugs.includes(module as never))notFound();if(module==="overview")return <Overview locale={locale}/>;if(module==="programs")return <Programs locale={locale}/>;return <ModulePage locale={locale} module={module}/>}
