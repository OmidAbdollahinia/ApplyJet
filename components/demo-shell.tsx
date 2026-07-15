"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Brand } from "./brand";
import {
  ApplicantProfileIcon,
  ApplicationManagerIcon,
  DecisionSupportIcon,
  DocumentMatrixIcon,
  DocumentVaultIcon,
  EvidenceIcon,
  FinalAuditIcon,
  FundingIcon,
  IntelligenceLayerIcon,
  MenuIcon,
  NotificationIcon,
  ProgramDiscoveryIcon,
  SearchIcon,
  StrategyEngineIcon,
} from "./icons";
import { LocaleLink } from "./locale-link";
const links = [
  ["overview", StrategyEngineIcon],
  ["profile", ApplicantProfileIcon],
  ["programs", ProgramDiscoveryIcon],
  ["funding", FundingIcon],
  ["evidence-vault", DocumentVaultIcon],
  ["applications", ApplicationManagerIcon],
  ["final-audit", FinalAuditIcon],
  ["offers", DecisionSupportIcon],
] as const;
export function DemoShell({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  const fa = locale === "fa";
  const path = usePathname();
  const router = useRouter();
  const [palette, setPalette] = useState(false);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPalette((v) => !v);
      }
      if (e.key === "Escape") setPalette(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  const labels = fa
    ? [
        "نمای کلی",
        "پروفایل",
        "جست‌وجوی دوره",
        "بورسیه",
        "گنجینهٔ مدارک",
        "درخواست‌ها",
        "بازبینی نهایی",
        "مقایسهٔ پذیرش",
      ]
    : [
        "Overview",
        "Profile",
        "Program discovery",
        "Funding",
        "Evidence vault",
        "Applications",
        "Final audit",
        "Offer comparison",
      ];
  const go = (slug: string) => {
    setPalette(false);
    router.push(`/${locale}/demo/${slug}`);
  };
  return (
    <div className="dashboard">
      <aside className="sidebar">
        <div className="side-brand">
          <Brand locale={locale} />
        </div>
        <div className="side-group">
          {fa ? "فضای کار سارا" : "Sara’s workspace"}
        </div>
        {links.map(([slug, Icon], i) => (
          <Link
            className={`side-link ${path.endsWith(slug) || (slug === "overview" && path.endsWith("/demo")) ? "active" : ""}`}
            href={`/${locale}/demo/${slug}`}
            key={slug}
          >
            <Icon size={17} />
            {labels[i]}
          </Link>
        ))}
        <div className="side-group">
          {fa ? "مرجع محصول" : "Product reference"}
        </div>
        <Link className="side-link" href={`/${locale}/vision`}>
          <IntelligenceLayerIcon size={20} />
          {fa ? "حالت چشم‌انداز" : "Founder vision"}
        </Link>
        <Link className="side-link" href={`/${locale}/design-system`}>
          <DocumentMatrixIcon size={20} />
          {fa ? "سیستم طراحی" : "Design system"}
        </Link>
      </aside>
      <div className="main">
        <header className="topbar">
          <button
            className="btn ghost icon-btn mobile-menu"
            aria-label={fa ? "بازکردن منو" : "Open menu"}
          >
            <MenuIcon />
          </button>
          <button
            className="search"
            onClick={() => setPalette(true)}
            aria-label={fa ? "بازکردن جست‌وجو" : "Open search"}
          >
            <SearchIcon size={16} />{" "}
            {fa ? "جست‌وجو یا فرمان…" : "Search or run a command…"}{" "}
            <kbd>⌘K</kbd>
          </button>
          <div className="actions">
            <span className="status">{fa ? "چرخهٔ ۲۰۲۷" : "2027 cycle"}</span>
            <button
              className="btn ghost icon-btn"
              aria-label={fa ? "اعلان‌ها" : "Notifications"}
            >
              <NotificationIcon size={20} />
            </button>
            <LocaleLink locale={locale === "en" ? "fa" : "en"} />
          </div>
        </header>
        <div className="content">
          <div className="notice">
            {fa
              ? "این محیط از تحلیل شبیه‌سازی‌شده و داده‌های نمونه استفاده می‌کند. هر نتیجه را پیش از اقدام بررسی کنید."
              : "This workspace uses simulated analysis and illustrative data. Verify every result before acting."}
          </div>
          {children}
        </div>
      </div>
      {palette && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fa ? "فرمان‌ها" : "Command palette"}
          onClick={() => setPalette(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "#071b3588",
            zIndex: 50,
            display: "grid",
            placeItems: "start center",
            paddingTop: "12vh",
          }}
        >
          <div
            className="panel"
            style={{ width: "min(600px,calc(100% - 28px))" }}
            onClick={(e) => e.stopPropagation()}
          >
            <label
              className="search"
              style={{ display: "flex", width: "100%" }}
            >
              <SearchIcon size={16} />
              <input
                autoFocus
                placeholder={fa ? "جست‌وجوی فرمان" : "Search commands"}
                style={{ border: 0, outline: 0, flex: 1 }}
              />
            </label>
            {links.slice(0, 6).map(([slug, Icon], i) => (
              <button
                className="task ghost"
                style={{
                  width: "100%",
                  border: 0,
                  background: "transparent",
                  textAlign: "start",
                }}
                onClick={() => go(slug)}
                key={slug}
              >
                <Icon size={20} />
                {labels[i]}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
