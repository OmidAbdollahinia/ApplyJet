import Link from "next/link";
import { ArrowRight, Code2, Network } from "lucide-react";
import { Brand } from "./brand";
import { LocaleLink } from "./locale-link";
import { getCopy, type Locale } from "@/lib/i18n";

export function PublicShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const c = getCopy(locale);
  const other = locale === "en" ? "fa" : "en";
  return (
    <>
      <div className="demo-strip">{c.demoLabel}</div>
      <header className="shell nav">
        <Brand locale={locale} />
        <nav
          className="navlinks"
          aria-label={locale === "fa" ? "راهبری اصلی" : "Primary navigation"}
        >
          <Link href={`/${locale}/product`}>{c.nav.product}</Link>
          <Link href={`/${locale}/how-it-works`}>{c.nav.journey}</Link>
          <Link href={`/${locale}/funding`}>{c.nav.funding}</Link>
          <Link href={`/${locale}/resources`}>{c.nav.resources}</Link>
          <Link href={`/${locale}/about`}>{c.nav.about}</Link>
        </nav>
        <div className="actions">
          <LocaleLink locale={other} />
          <Link className="btn primary" href={`/${locale}/demo`}>
            {locale === "fa" ? "شروع نسخهٔ نمایشی" : "Open demo"}
            <ArrowRight size={16} className="rtl-flip" />
          </Link>
        </div>
      </header>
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
            <p>
              <Network size={16} /> <Code2 size={16} />
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
