import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/",disallow:["/en/demo","/en/demo/","/fa/demo","/fa/demo/","/en/catalog","/fa/catalog","/en/profile","/fa/profile","/en/estimator","/fa/estimator"]},sitemap:`${siteUrl}/sitemap.xml`}}
