"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export function NotFoundPage() {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] === "fa" ? "fa" : "en";
  const fa = locale === "fa";

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = fa ? "rtl" : "ltr";
  }, [fa, locale]);

  return (
    <main className="not-found-page" dir={fa ? "rtl" : "ltr"} lang={locale}>
      <span className="status warn">404</span>
      <h1>{fa ? "این مسیر در طرح محصول وجود ندارد." : "That route is not in the application plan."}</h1>
      <p className="lead">
        {fa
          ? "به چشم‌انداز محصول برگردید و مسیر را از یک مرحلهٔ مشخص ادامه دهید."
          : "Return to the product vision and continue from a known stage."}
      </p>
      <Link className="btn primary" href={`/${locale}`}>
        {fa ? "بازگشت به خانه" : "Return home"}
      </Link>
    </main>
  );
}
