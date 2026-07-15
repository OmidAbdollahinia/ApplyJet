import Link from "next/link";
import type { Locale } from "@/lib/i18n";
import { BrandMarkTile } from "./icons";

export function Brand({
  locale,
  compact = false,
}: {
  locale: Locale;
  compact?: boolean;
}) {
  return (
    <Link className="brand" href={`/${locale}`}>
      <span className="mark">
        <BrandMarkTile size={32} />
      </span>
      {!compact && (locale === "fa" ? "اپلای جت" : "Apply Jet")}
    </Link>
  );
}
