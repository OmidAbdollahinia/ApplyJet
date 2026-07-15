import { Plane } from "lucide-react";
import Link from "next/link";
import type { Locale } from "@/lib/i18n";
export function Brand({ locale, compact=false }: { locale: Locale; compact?: boolean }) { return <Link className="brand" href={`/${locale}`}><span className="mark"><Plane size={18} className="rtl-flip"/></span>{!compact && (locale === "fa" ? "اپلای جت" : "Apply Jet")}</Link>; }
