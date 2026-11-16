"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  ApplicationManagerIcon,
  ApplicationStudioIcon,
  DecisionSupportIcon,
  EligibilityIcon,
  FundingIcon,
  IntelligenceLayerIcon,
  ProgramDiscoveryIcon,
  ReadinessIcon,
  StrategyEngineIcon,
} from "./icons";

const journeyIcons = [
  ReadinessIcon,
  ProgramDiscoveryIcon,
  EligibilityIcon,
  FundingIcon,
  ApplicationStudioIcon,
  DecisionSupportIcon,
];

const journeyCopy = {
  en: [
    ["Readiness", "Turn academic history, goals, constraints, and missing inputs into a verified starting point.", "Profile evidence mapped", "Complete two missing inputs"],
    ["Discovery", "Explore programs as a balanced portfolio, with fit signals and formal eligibility kept separate.", "15 programs under review", "Verify three course descriptions"],
    ["Eligibility", "Trace every requirement to applicant evidence, an official rule, and any unresolved interpretation.", "9 preliminary matches", "Resolve one ambiguous prerequisite"],
    ["Funding", "Bring awards, fees, obligations, and payment constraints into the same decision context.", "4 opportunities to inspect", "Confirm eligibility dates"],
    ["Application", "Coordinate documents, narrative work, recommenders, and dependencies without hiding authorship.", "2 application workspaces", "Review statement evidence"],
    ["Decision", "Compare verified offer terms and personal priorities without manufacturing a single ‘best’ answer.", "Decision inputs organized", "Verify final offer conditions"],
  ],
  fa: [
    ["آمادگی", "سوابق تحصیلی، هدف‌ها، محدودیت‌ها و ورودی‌های ناقص را به یک نقطهٔ شروع قابل بررسی تبدیل کنید.", "شواهد پروفایل دسته‌بندی شد", "دو ورودی ناقص را تکمیل کنید"],
    ["جست‌وجو", "دوره‌ها را در قالب یک سبد متوازن بررسی کنید؛ تناسب و شرایط رسمی جدا از هم می‌مانند.", "۱۵ دوره در حال بررسی", "شرح سه درس را بررسی کنید"],
    ["شرایط پذیرش", "هر الزام را به شواهد متقاضی، قاعدهٔ رسمی و تفسیر حل‌نشده متصل کنید.", "۹ تطبیق اولیه", "یک پیش‌نیاز مبهم را حل کنید"],
    ["بورسیه", "کمک‌هزینه، شهریه، تعهدها و محدودیت‌های پرداخت را در یک زمینهٔ تصمیم ببینید.", "۴ فرصت برای بررسی", "تاریخ‌های احراز شرایط را تأیید کنید"],
    ["درخواست", "مدارک، روایت، توصیه‌کننده‌ها و وابستگی‌ها را بدون پنهان‌کردن نقش نویسنده هماهنگ کنید.", "۲ فضای درخواست", "شواهد انگیزه‌نامه را بازبینی کنید"],
    ["تصمیم", "شرایط تأییدشدهٔ پذیرش و اولویت‌های شخصی را بدون ساختن یک پاسخ قطعی مقایسه کنید.", "ورودی‌های تصمیم منظم شد", "شرایط نهایی پذیرش را بررسی کنید"],
  ],
} as const;

export function JourneyExplorer({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(1);
  const [entered, setEntered] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const fa = locale === "fa";
  const items = journeyCopy[locale];
  const [title, description, state, action] = items[active];
  const ActiveIcon = journeyIcons[active];

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div className={`journey-explorer ${entered ? "entered" : ""}`} ref={rootRef}>
      <div className="journey-route" aria-label={fa ? "مراحل مسیر متقاضی" : "Applicant journey stages"}>
        <span className="journey-route-line" aria-hidden="true" />
        {items.map(([itemTitle], index) => {
          const Icon = journeyIcons[index];
          const selected = index === active;
          return (
            <button
              className={`journey-stage ${selected ? "active" : ""}`}
              aria-pressed={selected}
              onClick={() => setActive(index)}
              key={itemTitle}
            >
              <span className="journey-stage-icon"><Icon size={20} /></span>
              <span>{itemTitle}</span>
              <small>{String(index + 1).padStart(2, "0")}</small>
            </button>
          );
        })}
      </div>
      <div className="journey-preview" aria-live="polite" key={title}>
        <div className="journey-preview-visual">
          <span className="journey-preview-icon"><ActiveIcon size={28} /></span>
          <span className="journey-signal"><i />{state}</span>
          <span className="journey-signal muted"><i />{fa ? "دادهٔ نمایشی" : "Illustrative data"}</span>
          <span className="journey-signal"><i />{action}</span>
        </div>
        <div>
          <div className="kicker">{fa ? "مرحلهٔ فعال" : "Current stage"}</div>
          <h3>{title}</h3>
          <p>{description}</p>
          <strong>{fa ? "اقدام پیشنهادی" : "Suggested next action"}</strong>
          <span>{action}</span>
        </div>
      </div>
    </div>
  );
}

const systemIcons = [
  StrategyEngineIcon,
  ApplicationStudioIcon,
  ApplicationManagerIcon,
  IntelligenceLayerIcon,
];

const systemCopy = {
  en: [
    ["Strategy Engine", "Turns a verified profile into program, funding, and portfolio decisions.", "Profile → readiness → discovery → portfolio"],
    ["Application Studio", "Keeps documents and narrative work connected to evidence and authorship controls.", "Evidence → draft → integrity review"],
    ["Application Manager", "Coordinates deadlines, dependencies, people, and submission readiness.", "Plan → dependencies → final audit"],
    ["Intelligence Layer", "Carries sources, rules, uncertainty, and corrections across every workspace.", "Source → rule → recommendation → correction"],
  ],
  fa: [
    ["موتور راهبرد", "پروفایل تأییدشده را به تصمیم‌های دوره، بورسیه و سبد اپلای متصل می‌کند.", "پروفایل ← آمادگی ← جست‌وجو ← سبد"],
    ["استودیوی اپلای", "مدارک و روایت را به شواهد و کنترل اصالت نویسندگی متصل نگه می‌دارد.", "شواهد ← پیش‌نویس ← بازبینی اصالت"],
    ["مدیریت درخواست‌ها", "مهلت‌ها، وابستگی‌ها، افراد و آمادگی ارسال را هماهنگ می‌کند.", "برنامه ← وابستگی‌ها ← بازبینی نهایی"],
    ["لایهٔ اطلاعات", "منابع، قواعد، ابهام‌ها و اصلاحات را در همهٔ فضاهای کار حمل می‌کند.", "منبع ← قاعده ← توصیه ← اصلاح"],
  ],
} as const;

export function SystemsArchitecture({ locale }: { locale: Locale }) {
  const [active, setActive] = useState(0);
  const items = systemCopy[locale];
  const fa = locale === "fa";
  const ActiveIcon = systemIcons[active];

  return (
    <div className="systems-architecture">
      <div className="systems-list" role="list">
        {items.map(([title, description, route], index) => {
          const Icon = systemIcons[index];
          const selected = active === index;
          return (
            <div className={`system-node ${selected ? "active" : ""}`} role="listitem" key={title}>
              <button
                aria-expanded={selected}
                aria-controls={`system-panel-${locale}-${index}`}
                onClick={() => setActive(index)}
              >
                <span><Icon size={22} /></span>
                <strong>{title}</strong>
                <small>{String(index + 1).padStart(2, "0")}</small>
              </button>
              {selected ? (
                <div className="system-mobile-panel" id={`system-panel-${locale}-${index}`}>
                  <p>{description}</p>
                  <code>{route}</code>
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
      <div className="system-focus" aria-live="polite" key={items[active][0]}>
        <div className="system-focus-map" aria-hidden="true">
          <span className="system-orbit orbit-one" />
          <span className="system-orbit orbit-two" />
          <span className="system-core"><ActiveIcon size={34} /></span>
        </div>
        <div>
          <div className="kicker">{fa ? "سامانهٔ فعال" : "Active system"}</div>
          <h3>{items[active][0]}</h3>
          <p>{items[active][1]}</p>
          <code>{items[active][2]}</code>
        </div>
      </div>
    </div>
  );
}
