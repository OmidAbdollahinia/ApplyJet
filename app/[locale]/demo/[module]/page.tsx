import { ModulePage, Overview } from "@/components/demo-pages";
import { ProgramDetail, ProgramDiscovery } from "@/components/program-discovery";
import { FundingDetail, FundingExplorer } from "@/components/funding-experience";
import { ApplicationStudio, type StudioModule } from "@/components/application-studio";
import { ApplicationExecution, type ExecutionModule } from "@/components/application-manager";
import { isLocale } from "@/lib/i18n";
import { demoSlugs } from "@/lib/routes";
import { notFound } from "next/navigation";
export function generateStaticParams(){return demoSlugs.map(module=>({module}))}
const studioModules = ["evidence-vault", "document-matrix", "cv-studio", "narrative", "statement", "recommendations", "research-proposal", "final-audit"] as const satisfies readonly StudioModule[];
const executionModules = ["applications", "offers", "reapplication"] as const satisfies readonly ExecutionModule[];
export default async function Page({params}:{params:Promise<{locale:string;module:string}>}){const {locale,module}=await params;if(!isLocale(locale)||!demoSlugs.includes(module as never))notFound();if(module==="overview")return <Overview locale={locale}/>;if(module==="programs")return <ProgramDiscovery locale={locale}/>;if(module==="program-detail")return <ProgramDetail locale={locale}/>;if(module==="funding")return <FundingExplorer locale={locale}/>;if(module==="funding-detail")return <FundingDetail locale={locale}/>;if(studioModules.includes(module as StudioModule))return <ApplicationStudio locale={locale} module={module as StudioModule}/>;if(executionModules.includes(module as ExecutionModule))return <ApplicationExecution locale={locale} module={module as ExecutionModule}/>;return <ModulePage locale={locale} module={module}/>}
