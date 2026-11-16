"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { Brand } from "./brand";
import {
  ApplicantProfileIcon,
  ApplicationManagerIcon,
  ChevronInlineEndIcon,
  ChevronInlineStartIcon,
  CloseIcon,
  CommandIcon,
  DecisionSupportIcon,
  DocumentMatrixIcon,
  DocumentVaultIcon,
  ExpandIcon,
  FinalAuditIcon,
  FundingIcon,
  HelpIcon,
  IntelligenceLayerIcon,
  MenuIcon,
  ProgramDiscoveryIcon,
  SearchIcon,
  StrategyEngineIcon,
} from "./icons";
import { LocaleLink } from "./locale-link";
import { NotificationCenter } from "./notification-center";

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

const getFocusable = (element: HTMLElement | null) =>
  element
    ? Array.from(
        element.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
    : [];

function useDialogBehavior({
  open,
  containerRef,
  restoreRef,
  close,
}: {
  open: boolean;
  containerRef: React.RefObject<HTMLElement | null>;
  restoreRef: React.RefObject<HTMLElement | null>;
  close: () => void;
}) {
  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    getFocusable(containerRef.current)[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        restoreRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable(containerRef.current);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [close, containerRef, open, restoreRef]);
}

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
  const [mobileNavigation, setMobileNavigation] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const mobileMenuButtonRef = useRef<HTMLButtonElement>(null);
  const mobileSheetRef = useRef<HTMLElement>(null);
  const desktopSearchButtonRef = useRef<HTMLButtonElement>(null);
  const mobileSearchButtonRef = useRef<HTMLButtonElement>(null);
  const paletteRestoreRef = useRef<HTMLButtonElement>(null);
  const paletteRef = useRef<HTMLDivElement>(null);
  const labels = fa
    ? ["نمای کلی", "پروفایل", "جست‌وجوی دوره", "بورسیه", "گنجینهٔ مدارک", "درخواست‌ها", "بازبینی نهایی", "مقایسهٔ پذیرش"]
    : ["Overview", "Profile", "Program discovery", "Funding", "Evidence vault", "Applications", "Final audit", "Offer comparison"];
  const otherTitles: Record<string, string> = fa
    ? {
        readiness: "ارزیابی آمادگی",
        "program-detail": "جزئیات دوره",
        "funding-detail": "جزئیات تأمین مالی",
        eligibility: "بررسی شرایط رسمی",
        portfolio: "راهبرد سبد دوره‌ها",
        supervisors: "جست‌وجوی استاد",
        "document-matrix": "ماتریس مدارک",
        "cv-studio": "استودیوی رزومه",
        narrative: "بانک روایت و ادعا",
        statement: "فضای انگیزه‌نامه",
        recommendations: "مدیریت توصیه‌نامه",
        "research-proposal": "استودیوی پروپوزال",
        reapplication: "تحلیل اپلای مجدد",
      }
    : {
        readiness: "Readiness diagnosis",
        "program-detail": "Program details",
        "funding-detail": "Funding details",
        eligibility: "Eligibility audit",
        portfolio: "Portfolio strategy",
        supervisors: "Supervisor intelligence",
        "document-matrix": "Document matrix",
        "cv-studio": "CV studio",
        narrative: "Narrative and claim bank",
        statement: "Statement workspace",
        recommendations: "Recommendation letters",
        "research-proposal": "Research proposal",
        reapplication: "Reapplication analysis",
      };
  const routeSlug = path.endsWith("/demo")
    ? "overview"
    : (path.split("/").filter(Boolean).at(-1) ?? "overview");
  const primaryIndex = links.findIndex(([slug]) => slug === routeSlug);
  const currentTitle =
    primaryIndex >= 0 ? labels[primaryIndex] : (otherTitles[routeSlug] ?? routeSlug.replaceAll("-", " "));

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setPalette((value) => {
          if (!value) {
            paletteRestoreRef.current = window.innerWidth <= 900
              ? mobileSearchButtonRef.current
              : desktopSearchButtonRef.current;
          }
          return !value;
        });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const closeMobileNavigation = useCallback(() => setMobileNavigation(false), []);
  const closePalette = useCallback(() => setPalette(false), []);
  useDialogBehavior({
    open: mobileNavigation,
    containerRef: mobileSheetRef,
    restoreRef: mobileMenuButtonRef,
    close: closeMobileNavigation,
  });
  useDialogBehavior({
    open: palette,
    containerRef: paletteRef,
    restoreRef: paletteRestoreRef,
    close: closePalette,
  });

  const openPalette = (trigger: HTMLButtonElement) => {
    paletteRestoreRef.current = trigger;
    setPalette(true);
  };

  const go = (slug: string) => {
    setPalette(false);
    router.push(`/${locale}/demo/${slug}`);
  };

  const navigation = (mobile = false) => (
    <>
      <div className="dashboard-brand-row">
        <Brand locale={locale} compact={!mobile && collapsed} />
        {mobile ? (
          <button className="btn ghost icon-btn" aria-label={fa ? "بستن منو" : "Close menu"} onClick={closeMobileNavigation}>
            <CloseIcon />
          </button>
        ) : null}
      </div>
      <div className="applicant-context">
        <span className="applicant-avatar" aria-hidden="true">SM</span>
        <span className="sidebar-copy">
          <strong>{fa ? "سارا محمدی" : "Sara Mohammadi"}</strong>
          <small>{fa ? "کارشناسی ارشد · چرخهٔ ۲۰۲۷" : "Master’s · 2027 cycle"}</small>
        </span>
      </div>
      <nav className="dashboard-navigation" aria-label={fa ? "راهبری فضای کار" : "Workspace navigation"}>
        <div className="side-group">{fa ? "فضای کار" : "Workspace"}</div>
        {links.map(([slug, Icon], index) => {
          const active = routeSlug === slug;
          return (
            <Link
              className={`side-link ${active ? "active" : ""}`}
              href={`/${locale}/demo/${slug}`}
              aria-current={active ? "page" : undefined}
              aria-label={labels[index]}
              onClick={mobile ? closeMobileNavigation : undefined}
              key={slug}
            >
              <Icon size={20} />
              <span className="sidebar-copy">{labels[index]}</span>
            </Link>
          );
        })}
        <div className="side-group">{fa ? "مرجع محصول" : "Product reference"}</div>
        <Link className="side-link" href={`/${locale}/vision`} aria-label={fa ? "حالت چشم‌انداز" : "Founder vision"} onClick={mobile ? closeMobileNavigation : undefined}>
          <IntelligenceLayerIcon size={20} />
          <span className="sidebar-copy">{fa ? "حالت چشم‌انداز" : "Founder vision"}</span>
        </Link>
        <Link className="side-link" href={`/${locale}/design-system`} aria-label={fa ? "سیستم طراحی" : "Design system"} onClick={mobile ? closeMobileNavigation : undefined}>
          <DocumentMatrixIcon size={20} />
          <span className="sidebar-copy">{fa ? "سیستم طراحی" : "Design system"}</span>
        </Link>
      </nav>
      <div className="sidebar-footer">
        {!mobile ? (
          <button className="side-link sidebar-collapse" onClick={() => setCollapsed((value) => !value)} aria-label={collapsed ? (fa ? "بازکردن نوار کناری" : "Expand sidebar") : fa ? "جمع‌کردن نوار کناری" : "Collapse sidebar"}>
            {collapsed ? <ExpandIcon size={20} /> : <ChevronInlineStartIcon size={20} />}
            <span className="sidebar-copy">{fa ? "جمع‌کردن" : "Collapse"}</span>
          </button>
        ) : null}
        <Link className="side-link" href={`/${locale}/resources`} aria-label={fa ? "راهنما" : "Help"} onClick={mobile ? closeMobileNavigation : undefined}>
          <HelpIcon size={20} />
          <span className="sidebar-copy">{fa ? "راهنما" : "Help"}</span>
        </Link>
      </div>
    </>
  );

  return (
    <div className={`dashboard ${collapsed ? "collapsed" : ""}`}>
      <aside className="sidebar">{navigation()}</aside>
      <main className="main" id="main">
        <header className="topbar">
          <div className="topbar-start">
            <button
              ref={mobileMenuButtonRef}
              className="btn ghost icon-btn mobile-menu"
              aria-label={fa ? "بازکردن منو" : "Open menu"}
              aria-expanded={mobileNavigation}
              aria-controls="dashboard-mobile-navigation"
              onClick={() => setMobileNavigation(true)}
            >
              <MenuIcon />
            </button>
            <nav className="breadcrumbs" aria-label={fa ? "مسیر صفحه" : "Breadcrumbs"}>
              <Link href={`/${locale}/demo/overview`}>{fa ? "فضای کار" : "Workspace"}</Link>
              <ChevronInlineEndIcon size={16} />
              <span aria-current="page">{currentTitle}</span>
            </nav>
            <span className="mobile-page-title">{currentTitle}</span>
          </div>
          <button ref={desktopSearchButtonRef} className="search desktop-command" onClick={(event) => openPalette(event.currentTarget)} aria-label={fa ? "بازکردن جست‌وجو و فرمان" : "Open search and commands"}>
            <CommandIcon size={16} />
            <span>{fa ? "جست‌وجو یا اجرای فرمان…" : "Search or run a command…"}</span>
            <kbd>⌘K / Ctrl K</kbd>
          </button>
          <div className="topbar-end">
            <span className="status topbar-cycle">{fa ? "چرخهٔ ۲۰۲۷" : "2027 cycle"}</span>
            <NotificationCenter locale={locale} />
            <div className="topbar-language"><LocaleLink locale={locale} /></div>
            <span className="applicant-avatar topbar-avatar" role="img" aria-label={fa ? "سارا محمدی" : "Sara Mohammadi"}>SM</span>
          </div>
        </header>
        <div className="mobile-command-row">
          <button ref={mobileSearchButtonRef} className="search" onClick={(event) => openPalette(event.currentTarget)} aria-label={fa ? "بازکردن جست‌وجو و فرمان" : "Open search and commands"}>
            <SearchIcon size={16} />
            <span>{fa ? "جست‌وجو یا فرمان…" : "Search or run a command…"}</span>
          </button>
        </div>
        <div className="content">
          <div className="notice">
            {fa
              ? "این محیط از تحلیل شبیه‌سازی‌شده و داده‌های نمونه استفاده می‌کند. هر نتیجه را پیش از اقدام بررسی کنید."
              : "This workspace uses simulated analysis and illustrative data. Verify every result before acting."}
          </div>
          {children}
        </div>
      </main>

      {mobileNavigation ? (
        <div className="dashboard-sheet-backdrop" onClick={closeMobileNavigation}>
          <aside id="dashboard-mobile-navigation" ref={mobileSheetRef} className="dashboard-mobile-sheet" role="dialog" aria-modal="true" aria-label={fa ? "راهبری فضای کار" : "Workspace navigation"} onClick={(event) => event.stopPropagation()}>
            {navigation(true)}
          </aside>
        </div>
      ) : null}

      {palette ? (
        <div className="command-backdrop" onClick={closePalette}>
          <div ref={paletteRef} className="command-dialog" role="dialog" aria-modal="true" aria-label={fa ? "فرمان‌ها" : "Command palette"} onClick={(event) => event.stopPropagation()}>
            <label className="search command-input">
              <SearchIcon size={16} />
              <input autoFocus placeholder={fa ? "جست‌وجوی فرمان" : "Search commands"} />
              <kbd>Esc</kbd>
            </label>
            <div className="command-results">
              {links.slice(0, 6).map(([slug, Icon], index) => (
                <button className="command-item" onClick={() => go(slug)} key={slug}>
                  <Icon size={20} />
                  <span>{labels[index]}</span>
                  <ChevronInlineEndIcon size={16} />
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
