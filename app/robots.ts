import type { MetadataRoute } from "next";
import { siteUrl } from "@/lib/seo";
export default function robots():MetadataRoute.Robots{return {rules:{userAgent:"*",allow:"/",disallow:["/en/demo/","/fa/demo/"]},sitemap:`${siteUrl}/sitemap.xml`}}
