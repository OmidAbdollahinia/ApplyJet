import { DemoShell } from "@/components/demo-shell";
import { isLocale } from "@/lib/i18n";
import { notFound } from "next/navigation";
export default async function Layout({children,params}:{children:React.ReactNode;params:Promise<{locale:string}>}){const {locale}=await params;if(!isLocale(locale))notFound();return <DemoShell locale={locale}>{children}</DemoShell>}
