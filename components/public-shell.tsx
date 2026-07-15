import Link from "next/link";
import { Brand } from "./brand";
import { PublicHeader } from "./public-header";
import { getCopy, type Locale } from "@/lib/i18n";

export function PublicShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const c = getCopy(locale);
  return (
    <>
      <div className="demo-strip">{c.demoLabel}</div>
      <PublicHeader locale={locale} />
      {children}
      <footer className="footer">
        <div className="shell footer-grid">
          <div>
            <Brand locale={locale} />
            <p>{c.trust}</p>
          </div>
          <div>
            <strong>{c.nav.product}</strong>
            <p>
              <Link href={`/${locale}/strategy-engine`}>{c.systems[0]}</Link>
            </p>
            <p>
              <Link href={`/${locale}/application-studio`}>{c.systems[1]}</Link>
            </p>
          </div>
          <div>
            <strong>{c.nav.resources}</strong>
            <p>
              <Link href={`/${locale}/country-guides`}>
                {locale === "fa" ? "راهنمای کشورها" : "Country guides"}
              </Link>
            </p>
            <p>
              <Link href={`/${locale}/scholarship-guides`}>
                {locale === "fa" ? "راهنمای بورسیه" : "Scholarship guides"}
              </Link>
            </p>
          </div>
          <div>
            <strong>{locale === "fa" ? "اعتماد" : "Trust"}</strong>
            <p>
              <Link href={`/${locale}/responsible-ai`}>
                {locale === "fa" ? "هوش مصنوعی مسئولانه" : "Responsible AI"}
              </Link>
            </p>
            <p>
              <Link href={`/${locale}/privacy`}>
                {locale === "fa" ? "حریم خصوصی" : "Privacy"}
              </Link>
            </p>
            <p className="footer-demo-status">{c.demoLabel}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
