"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { getCopy } from "@/lib/i18n";
import { Brand } from "./brand";
import {
  ChevronInlineEndIcon,
  CloseIcon,
  MenuIcon,
} from "./icons";
import { LocaleLink } from "./locale-link";

const getFocusable = (element: HTMLElement | null) =>
  element
    ? Array.from(
        element.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      )
    : [];

export function PublicHeader({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const links = [
    ["product", c.nav.product],
    ["catalog", locale === "fa" ? "فهرست دانشگاه‌ها" : "Catalog"],
    ["how-it-works", c.nav.journey],
    ["funding", c.nav.funding],
    ["resources", c.nav.resources],
    ["about", c.nav.about],
  ] as const;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusable = getFocusable(sheetRef.current);
    focusable[0]?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = getFocusable(sheetRef.current);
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
  }, [open]);

  return (
    <div className={`public-header ${scrolled ? "scrolled" : ""}`}>
      <header className="shell nav">
        <Brand locale={locale} />
        <nav
          className="navlinks"
          aria-label={locale === "fa" ? "راهبری اصلی" : "Primary navigation"}
        >
          {links.map(([slug, label]) => {
            const href = `/${locale}/${slug}`;
            const active = pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link href={href} aria-current={active ? "page" : undefined} key={slug} onClick={() => setOpen(false)}>
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="public-header-actions">
          <LocaleLink locale={locale} />
          <Link className="btn ghost public-account-link" href={`/${locale}/account`}>
            {locale === "fa" ? "حساب" : "Account"}
          </Link>
          <Link className="btn primary public-demo-cta" href={`/${locale}/demo`} prefetch={false}>
            {locale === "fa" ? "شروع نسخهٔ نمایشی" : "Open demo"}
            <ChevronInlineEndIcon size={16} />
          </Link>
          <button
            ref={menuButtonRef}
            className="btn ghost icon-btn public-menu-button"
            aria-label={open ? (locale === "fa" ? "بستن منو" : "Close menu") : locale === "fa" ? "بازکردن منو" : "Open menu"}
            aria-expanded={open}
            aria-controls="public-mobile-menu"
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <CloseIcon /> : <MenuIcon />}
          </button>
        </div>
      </header>
      {open ? (
        <div
          id="public-mobile-menu"
          ref={sheetRef}
          className="public-mobile-sheet"
          role="dialog"
          aria-modal="true"
          aria-label={locale === "fa" ? "منوی اصلی" : "Primary menu"}
        >
          <nav>
            {links.map(([slug, label]) => {
              const href = `/${locale}/${slug}`;
              const active = pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link className={active ? "active" : ""} href={href} aria-current={active ? "page" : undefined} key={slug} onClick={() => setOpen(false)}>
                  <span>{label}</span>
                  <ChevronInlineEndIcon size={20} />
                </Link>
              );
            })}
          </nav>
          <Link className="btn ghost" href={`/${locale}/account`} onClick={() => setOpen(false)}>{locale === "fa" ? "حساب و پروفایل" : "Account & profile"}</Link>
          <Link className="btn primary" href={`/${locale}/demo`} prefetch={false} onClick={() => setOpen(false)}>
            {locale === "fa" ? "شروع نسخهٔ نمایشی" : "Open the demo"}
            <ChevronInlineEndIcon size={16} />
          </Link>
        </div>
      ) : null}
    </div>
  );
}
