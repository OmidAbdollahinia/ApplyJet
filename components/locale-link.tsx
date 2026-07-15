"use client";
import { usePathname } from "next/navigation";
import Link from "next/link";
export function LocaleLink({ locale }: { locale: "en" | "fa" }) { const path = usePathname(); const next = path.replace(/^\/(en|fa)/, `/${locale}`); return <Link className="btn ghost locale" href={next} aria-label={locale === "fa" ? "نمایش فارسی" : "View in English"}>{locale === "fa" ? "فا" : "EN"}</Link>; }
