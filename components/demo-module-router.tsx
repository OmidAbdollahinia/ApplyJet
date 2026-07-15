"use client";

import type { StudioModule } from "@/components/application-studio";
import type { ExecutionModule } from "@/components/application-manager";
import type { Locale } from "@/lib/i18n";
import dynamic from "next/dynamic";
import { useParams } from "next/navigation";

function DemoModuleLoading() {
  const params = useParams<{ locale?: string }>();
  const label = params.locale === "fa" ? "در حال بارگذاری بخش نمایشی" : "Loading demo module";
  return <div className="ui-skeleton" role="status" aria-live="polite" aria-label={label}><i className="media" /><i className="line" /><i className="line" /><i className="line" /><span className="ui-skeleton-copy">{label}</span></div>;
}

const ModulePage = dynamic(() => import("@/components/demo-pages").then((module) => module.ModulePage), { ssr: false, loading: DemoModuleLoading });
const Overview = dynamic(() => import("@/components/demo-pages").then((module) => module.Overview), { ssr: false, loading: DemoModuleLoading });
const ProgramDetail = dynamic(() => import("@/components/program-discovery").then((module) => module.ProgramDetail), { ssr: false, loading: DemoModuleLoading });
const ProgramDiscovery = dynamic(() => import("@/components/program-discovery").then((module) => module.ProgramDiscovery), { ssr: false, loading: DemoModuleLoading });
const FundingDetail = dynamic(() => import("@/components/funding-experience").then((module) => module.FundingDetail), { ssr: false, loading: DemoModuleLoading });
const FundingExplorer = dynamic(() => import("@/components/funding-experience").then((module) => module.FundingExplorer), { ssr: false, loading: DemoModuleLoading });
const ApplicationStudio = dynamic(() => import("@/components/application-studio").then((module) => module.ApplicationStudio), { ssr: false, loading: DemoModuleLoading });
const ApplicationExecution = dynamic(() => import("@/components/application-manager").then((module) => module.ApplicationExecution), { ssr: false, loading: DemoModuleLoading });

const studioModules = ["evidence-vault", "document-matrix", "cv-studio", "narrative", "statement", "recommendations", "research-proposal", "final-audit"] as const satisfies readonly StudioModule[];
const executionModules = ["applications", "offers", "reapplication"] as const satisfies readonly ExecutionModule[];

export function DemoModuleRouter({ locale, module }: { locale: Locale; module: string }) {
  if (module === "overview") return <Overview locale={locale} />;
  if (module === "programs") return <ProgramDiscovery locale={locale} />;
  if (module === "program-detail") return <ProgramDetail locale={locale} />;
  if (module === "funding") return <FundingExplorer locale={locale} />;
  if (module === "funding-detail") return <FundingDetail locale={locale} />;
  if (studioModules.includes(module as StudioModule)) return <ApplicationStudio locale={locale} module={module as StudioModule} />;
  if (executionModules.includes(module as ExecutionModule)) return <ApplicationExecution locale={locale} module={module as ExecutionModule} />;
  return <ModulePage locale={locale} module={module} />;
}
