import type { MetadataRoute } from "next";
import { publicSlugs } from "@/lib/routes";
import { siteUrl } from "@/lib/seo";
export default function sitemap():MetadataRoute.Sitemap{const pages=["",...publicSlugs,"vision","design-system"];return ["en","fa"].flatMap(locale=>pages.map(path=>({url:`${siteUrl}/${locale}${path?`/${path}`:""}`,lastModified:new Date("2026-07-15"),changeFrequency:path.startsWith("guides/")?"monthly" as const:"weekly" as const,priority:path===""?1:.7,alternates:{languages:{en:`${siteUrl}/en${path?`/${path}`:""}`,fa:`${siteUrl}/fa${path?`/${path}`:""}`,"x-default":`${siteUrl}/en${path?`/${path}`:""}`}}})))}
