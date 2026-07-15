"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  ApplicationStudioIcon,
  DocumentVaultIcon,
  FundingIcon,
  ProgramDiscoveryIcon,
  SearchIcon,
  SupervisorIcon,
} from "./icons";

const topicIcons = [ProgramDiscoveryIcon, ProgramDiscoveryIcon, FundingIcon, DocumentVaultIcon, ApplicationStudioIcon, SupervisorIcon];

const resources = {
  en: [
    ["Countries", "Study in Italy", "Program structure, requirements, cost, funding, and verification.", "guides/study-in-italy", "8 min · Illustrative"],
    ["Countries", "Study in Germany", "Requirements, cost, and fit in one decision sequence.", "guides/study-in-germany", "7 min · Illustrative"],
    ["Programs", "Italian university applications", "An application workflow with evidence checkpoints.", "guides/italian-university-applications", "6 min · Illustrative"],
    ["Funding", "Funding in Italy", "Rules, obligations, dates, and payment constraints.", "guides/italy-scholarships", "7 min · Illustrative"],
    ["Documents", "Academic document checklist", "Document state, translations, and verification dependencies.", "guides/academic-document-checklist", "5 min · Illustrative"],
    ["Writing", "Statement of purpose", "Authentic narrative grounded in applicant evidence.", "guides/statement-of-purpose", "8 min · Illustrative"],
    ["PhD", "Supervisor outreach", "Research-fit evidence before individual outreach.", "guides/phd-supervisor-outreach", "6 min · Illustrative"],
    ["Funding", "Fully funded Master’s", "How to inspect funding claims before planning around them.", "guides/fully-funded-masters", "7 min · Illustrative"],
  ],
  fa: [
    ["کشورها", "تحصیل در ایتالیا", "ساختار دوره، شرایط، هزینه، تأمین مالی و راستی‌آزمایی.", "guides/study-in-italy", "۸ دقیقه · نمونه"],
    ["کشورها", "تحصیل در آلمان", "شرایط، هزینه و تناسب در یک توالی تصمیم.", "guides/study-in-germany", "۷ دقیقه · نمونه"],
    ["دوره‌ها", "درخواست دانشگاه‌های ایتالیا", "جریان درخواست همراه با نقاط بررسی شواهد.", "guides/italian-university-applications", "۶ دقیقه · نمونه"],
    ["تأمین مالی", "تأمین مالی در ایتالیا", "قواعد، تعهدها، تاریخ‌ها و محدودیت‌های پرداخت.", "guides/italy-scholarships", "۷ دقیقه · نمونه"],
    ["مدارک", "چک‌لیست مدارک تحصیلی", "وضعیت مدرک، ترجمه و وابستگی‌های بررسی.", "guides/academic-document-checklist", "۵ دقیقه · نمونه"],
    ["نوشتن", "انگیزه‌نامه", "روایت اصیل بر پایهٔ شواهد متقاضی.", "guides/statement-of-purpose", "۸ دقیقه · نمونه"],
    ["دکتری", "مکاتبه با استاد", "شواهد تناسب پژوهشی پیش از مکاتبهٔ فردی.", "guides/phd-supervisor-outreach", "۶ دقیقه · نمونه"],
    ["تأمین مالی", "تأمین مالی کامل ارشد", "چگونه ادعای تأمین مالی را پیش از برنامه‌ریزی بررسی کنیم.", "guides/fully-funded-masters", "۷ دقیقه · نمونه"],
  ],
} as const;

export function ResourceBrowser({ locale }: { locale: Locale }) {
  const [query, setQuery] = useState("");
  const fa = locale === "fa";
  const items = resources[locale];
  const topics = [...new Set(items.map(([topic]) => topic))];
  const filtered = useMemo(() => {
    const normalized = query.trim().toLocaleLowerCase(locale);
    return normalized
      ? items.filter((item) => item.join(" ").toLocaleLowerCase(locale).includes(normalized))
      : items;
  }, [items, locale, query]);

  return (
    <div className="resource-browser">
      <label className="resource-search">
        <SearchIcon size={20} />
        <span className="sr-only">{fa ? "جست‌وجوی راهنماها" : "Search guides"}</span>
        <input aria-label={fa ? "جست‌وجوی راهنماها" : "Search guides"} value={query} onChange={(event) => setQuery(event.target.value)} placeholder={fa ? "جست‌وجوی موضوع یا راهنما" : "Search a topic or guide"} type="search" />
        <kbd>{filtered.length}</kbd>
      </label>
      <nav className="resource-topics" aria-label={fa ? "موضوع‌های راهنما" : "Guide topics"}>
        {topics.map((topic, index) => {
          const Icon = topicIcons[index];
          return <a href={`#resource-${index}`} key={topic}><Icon size={18} />{topic}</a>;
        })}
      </nav>
      <div className="resource-lists" aria-live="polite">
        {topics.map((topic, topicIndex) => {
          const topicItems = filtered.filter(([itemTopic]) => itemTopic === topic);
          if (!topicItems.length) return null;
          return (
            <section id={`resource-${topicIndex}`} key={topic}>
              <h2>{topic}</h2>
              <div>
                {topicItems.map(([, title, description, slug, metadata]) => (
                  <Link href={`/${locale}/${slug}`} key={slug}>
                    <span><strong>{title}</strong><small>{description}</small></span>
                    <span className="metadata">{metadata}</span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
        {!filtered.length ? <p className="resource-empty">{fa ? "راهنمایی با این عبارت پیدا نشد." : "No guide matches this search."}</p> : null}
      </div>
    </div>
  );
}
