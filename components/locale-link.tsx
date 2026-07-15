"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n";

export function LocaleLink({ locale }: { locale: Locale }) {
  const path = usePathname();
  const target = (nextLocale: Locale) =>
    path.match(/^\/(en|fa)(\/|$)/)
      ? path.replace(/^\/(en|fa)/, `/${nextLocale}`)
      : `/${nextLocale}`;

  return (
    <div
      className="locale-switcher"
      role="group"
      aria-label={
        locale === "fa" ? "انتخاب زبان رابط" : "Interface language"
      }
    >
      {(["en", "fa"] as const).map((item) => {
        const current = item === locale;
        return current ? (
          <span className="locale-option active" aria-current="true" key={item}>
            {item === "en" ? "EN" : "فا"}
          </span>
        ) : (
          <Link
            className="locale-option"
            href={target(item)}
            aria-label={item === "fa" ? "نمایش رابط فارسی" : "View interface in English"}
            hrefLang={item}
            key={item}
          >
            {item === "en" ? "EN" : "فا"}
          </Link>
        );
      })}
    </div>
  );
}
