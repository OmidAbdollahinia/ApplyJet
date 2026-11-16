"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  ApplicationStudioIcon,
  ChevronInlineEndIcon,
  DeadlineIcon,
  EvidenceIcon,
  FundingIcon,
  ProgramDiscoveryIcon,
  ProvenanceIcon,
  RiskIcon,
  VerifiedIcon,
} from "./icons";

const filmFrames = [
  "/art/apply-jet-cinematic-journey-v1.png",
  "/art/apply-jet-cinematic-journey-v2.png",
  "/art/apply-jet-cinematic-journey-v3.png",
] as const;

const content = {
  en: {
    nav: ["Method", "Intelligence", "Product"],
    demo: "Product-vision demo · Illustrative data",
    heroEyebrow: "The intelligence layer for academic applications",
    heroTitleA: "Move through",
    heroTitleB: "uncertainty.",
    heroTitleC: "Arrive with evidence.",
    heroBody:
      "Apply Jet turns your profile, ambitions, constraints, and official rules into a living application strategy—then keeps every document, decision, and deadline moving.",
    enter: "Enter the product",
    how: "See how it thinks",
    scroll: "Scroll to move through the system",
    consoleLabel: "Live decision console",
    consoleTitle: "MSc Data Science · Italy",
    consoleState: "Strategy in motion",
    focus: "Current focus",
    focusValue: "Verify course equivalency",
    evidence: "Evidence confidence",
    evidenceValue: "7 of 9 signals verified",
    deadline: "Next decision",
    deadlineValue: "Portfolio review · 12 days",
    manifestoA: "Applications are not forms.",
    manifestoB: "They are hundreds of connected decisions—",
    manifestoC: "and every decision deserves a traceable reason.",
    filmKicker: "A living decision system",
    film: [
      {
        step: "01 · Context",
        title: "Start with the whole person.",
        body: "Academic history, ambitions, constraints, preferences, missing evidence. One canonical profile replaces scattered inputs.",
        metric: "01 source of applicant truth",
      },
      {
        step: "02 · Evidence",
        title: "Make the invisible logic visible.",
        body: "Every consequential recommendation exposes the applicant input, official rule, uncertainty, and verification need.",
        metric: "24 evidence signals connected",
      },
      {
        step: "03 · Action",
        title: "Turn clarity into momentum.",
        body: "Programs, funding, documents, and deadlines become one sequenced plan—with the applicant in control of every final decision.",
        metric: "09 application tracks aligned",
      },
    ],
    systemKicker: "Not a chatbot. A decision environment.",
    systemTitle: "Touch the intelligence layer.",
    systemBody:
      "Switch perspectives. The same evidence moves through strategy, funding, documents, and execution without losing its provenance.",
    signalTabs: ["Profile", "Evidence", "Portfolio", "Execution"],
    signals: [
      {
        eyebrow: "Canonical profile",
        title: "One verified applicant model",
        body: "Education, goals, preferences, constraints, and missing inputs stay connected across the journey.",
        stat: "18 / 20 inputs complete",
        action: "Resolve 2 missing inputs",
      },
      {
        eyebrow: "Evidence graph",
        title: "Every conclusion keeps its receipts",
        body: "Applicant evidence and official rules remain visible beside interpretation, ambiguity, and review dates.",
        stat: "24 signals · 3 need review",
        action: "Inspect the evidence chain",
      },
      {
        eyebrow: "Portfolio intelligence",
        title: "Fit is not eligibility",
        body: "Build a balanced application set while keeping academic fit, formal conditions, cost, and funding distinct.",
        stat: "9 programs · 3 risk levels",
        action: "Rebalance the portfolio",
      },
      {
        eyebrow: "Execution system",
        title: "Nothing consequential gets lost",
        body: "Documents, authorship, dependencies, people, deadlines, and final checks move in one coordinated workspace.",
        stat: "3 actions protect the plan",
        action: "Open today’s priorities",
      },
    ],
    proofKicker: "Designed for consequential decisions",
    proofTitle: "AI for scale. Evidence for trust. Humans for judgment.",
    proofBody:
      "Apply Jet does not manufacture certainty. It makes uncertainty inspectable—and turns it into a specific next action.",
    principles: [
      ["00.0%", "invented admission probability"],
      ["100%", "important recommendations explainable"],
      ["01", "applicant in final control"],
    ],
    productKicker: "One journey. Four connected systems.",
    productTitle: "From first question to final decision.",
    systems: [
      ["Strategy", "Profile, readiness, discovery, eligibility, funding, portfolio.", "01", "Explore programs"],
      ["Studio", "Documents, narratives, recommendations, proposals, final audit.", "02", "Open the studio"],
      ["Manager", "Deadlines, dependencies, communication, submissions, offers.", "03", "See the workspace"],
    ],
    closing: "Your application journey should feel demanding—not chaotic.",
    closingBody: "See the full product vision with evidence, uncertainty, and next action in the same frame.",
    locale: "فارسی",
    trust: "Illustrative data · No live university integration · No admission guarantees",
  },
  fa: {
    nav: ["روش کار", "هوشمندی", "محصول"],
    demo: "نسخهٔ نمایشی چشم‌انداز محصول · داده‌های نمونه",
    heroEyebrow: "لایهٔ هوشمندی برای مسیر اپلای دانشگاهی",
    heroTitleA: "از میان",
    heroTitleB: "ابهام عبور کنید.",
    heroTitleC: "با شواهد تصمیم بگیرید.",
    heroBody:
      "اپلای جت پروفایل، هدف‌ها، محدودیت‌ها و قواعد رسمی را به یک راهبرد زنده تبدیل می‌کند و مدارک، تصمیم‌ها و مهلت‌ها را در حرکت نگه می‌دارد.",
    enter: "ورود به محصول",
    how: "دیدن منطق سیستم",
    scroll: "برای حرکت در سیستم اسکرول کنید",
    consoleLabel: "مرکز تصمیم زنده",
    consoleTitle: "کارشناسی ارشد علوم داده · ایتالیا",
    consoleState: "راهبرد در حرکت",
    focus: "تمرکز فعلی",
    focusValue: "تأیید هم‌ارزی درس",
    evidence: "اطمینان شواهد",
    evidenceValue: "۷ از ۹ نشانه تأیید شده",
    deadline: "تصمیم بعدی",
    deadlineValue: "بازبینی سبد · ۱۲ روز",
    manifestoA: "اپلای فقط پرکردن فرم نیست.",
    manifestoB: "صدها تصمیم به‌هم‌پیوسته است—",
    manifestoC: "و هر تصمیم به دلیلی قابل پیگیری نیاز دارد.",
    filmKicker: "یک سیستم تصمیم زنده",
    film: [
      {
        step: "۰۱ · زمینه",
        title: "از تصویر کامل متقاضی شروع کنید.",
        body: "سوابق علمی، هدف‌ها، محدودیت‌ها، ترجیح‌ها و شواهد ناقص؛ یک پروفایل مرجع جای ورودی‌های پراکنده را می‌گیرد.",
        metric: "یک منبع حقیقت برای متقاضی",
      },
      {
        step: "۰۲ · شواهد",
        title: "منطق پنهان را آشکار کنید.",
        body: "هر توصیهٔ مهم، ورودی متقاضی، قاعدهٔ رسمی، ابهام و نیاز به بررسی را نشان می‌دهد.",
        metric: "۲۴ نشانهٔ شواهد متصل",
      },
      {
        step: "۰۳ · اقدام",
        title: "شفافیت را به حرکت تبدیل کنید.",
        body: "دوره‌ها، بورسیه، مدارک و مهلت‌ها به یک برنامهٔ مرحله‌بندی‌شده تبدیل می‌شوند؛ تصمیم نهایی همچنان با متقاضی است.",
        metric: "۹ مسیر اپلای هم‌راستا",
      },
    ],
    systemKicker: "نه یک چت‌بات؛ یک محیط تصمیم",
    systemTitle: "لایهٔ هوشمندی را لمس کنید.",
    systemBody:
      "زاویهٔ دید را عوض کنید. همان شواهد بدون ازدست‌دادن منبع، میان راهبرد، تأمین مالی، مدارک و اجرا حرکت می‌کند.",
    signalTabs: ["پروفایل", "شواهد", "سبد", "اجرا"],
    signals: [
      {
        eyebrow: "پروفایل مرجع",
        title: "یک مدل تأییدشده از متقاضی",
        body: "تحصیلات، هدف‌ها، ترجیح‌ها، محدودیت‌ها و ورودی‌های ناقص در تمام مسیر به هم متصل می‌مانند.",
        stat: "۱۸ از ۲۰ ورودی کامل",
        action: "رفع ۲ ورودی ناقص",
      },
      {
        eyebrow: "گراف شواهد",
        title: "هر نتیجه، پشتوانهٔ خود را حفظ می‌کند",
        body: "شواهد متقاضی و قواعد رسمی کنار تفسیر، ابهام و تاریخ بازبینی قابل مشاهده می‌مانند.",
        stat: "۲۴ نشانه · ۳ مورد نیازمند بازبینی",
        action: "دیدن زنجیرهٔ شواهد",
      },
      {
        eyebrow: "هوشمندی سبد",
        title: "تناسب، همان واجدشرایط‌بودن نیست",
        body: "یک سبد متوازن بسازید و تناسب علمی، شرایط رسمی، هزینه و تأمین مالی را جدا نگه دارید.",
        stat: "۹ دوره · ۳ سطح ریسک",
        action: "بازتنظیم سبد اپلای",
      },
      {
        eyebrow: "سیستم اجرا",
        title: "هیچ موضوع مهمی گم نمی‌شود",
        body: "مدارک، اصالت متن، وابستگی‌ها، افراد، مهلت‌ها و کنترل نهایی در یک فضای هماهنگ حرکت می‌کنند.",
        stat: "۳ اقدام از برنامه محافظت می‌کند",
        action: "بازکردن اولویت‌های امروز",
      },
    ],
    proofKicker: "طراحی‌شده برای تصمیم‌های مهم",
    proofTitle: "هوش مصنوعی برای مقیاس. شواهد برای اعتماد. انسان برای قضاوت.",
    proofBody:
      "اپلای جت قطعیت جعلی نمی‌سازد؛ ابهام را قابل بررسی می‌کند و آن را به یک اقدام مشخص تبدیل می‌کند.",
    principles: [
      ["۰٫۰٪", "احتمال پذیرش ساختگی"],
      ["۱۰۰٪", "توصیه‌های مهم قابل توضیح"],
      ["۰۱", "متقاضی در کنترل نهایی"],
    ],
    productKicker: "یک مسیر؛ چهار سیستم متصل",
    productTitle: "از اولین پرسش تا تصمیم نهایی.",
    systems: [
      ["راهبرد", "پروفایل، آمادگی، جست‌وجو، شرایط، بورسیه و سبد.", "۰۱", "جست‌وجوی دوره‌ها"],
      ["استودیو", "مدارک، روایت‌ها، توصیه‌نامه‌ها، پروپوزال و کنترل نهایی.", "۰۲", "ورود به استودیو"],
      ["مدیریت", "مهلت‌ها، وابستگی‌ها، ارتباطات، ارسال‌ها و پذیرش‌ها.", "۰۳", "دیدن فضای کار"],
    ],
    closing: "مسیر اپلای باید سخت باشد؛ نه آشفته.",
    closingBody: "چشم‌انداز کامل محصول را با شواهد، ابهام و اقدام بعدی در یک قاب ببینید.",
    locale: "English",
    trust: "داده‌های نمونه · بدون اتصال زنده به دانشگاه · بدون تضمین پذیرش",
  },
} as const;

function OrbitMark() {
  return (
    <span className="ajx-mark" aria-hidden="true">
      <i />
      <i />
      <b />
    </span>
  );
}

export function CinematicHome({ locale }: { locale: Locale }) {
  const c = content[locale];
  const fa = locale === "fa";
  const filmRef = useRef<HTMLElement>(null);
  const rootRef = useRef<HTMLDivElement>(null);
  const [filmProgress, setFilmProgress] = useState(0);
  const [activeSignal, setActiveSignal] = useState(1);
  const activeFrame = filmProgress < 0.34 ? 0 : filmProgress < 0.67 ? 1 : 2;
  const signal = c.signals[activeSignal];

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const film = filmRef.current;
      const root = rootRef.current;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      root?.style.setProperty("--page-progress", String(window.scrollY / max));
      if (film) {
        const rect = film.getBoundingClientRect();
        const distance = film.offsetHeight - window.innerHeight;
        const next = Math.min(1, Math.max(0, -rect.top / Math.max(1, distance)));
        setFilmProgress(next);
        root?.style.setProperty("--film-progress", String(next));
      }
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, []);

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const x = event.clientX / window.innerWidth;
    const y = event.clientY / window.innerHeight;
    rootRef.current?.style.setProperty("--pointer-x", String(x));
    rootRef.current?.style.setProperty("--pointer-y", String(y));
  };

  return (
    <div className="ajx-site" ref={rootRef} onPointerMove={onPointerMove}>
      <div className="ajx-page-progress" aria-hidden="true" />
      <div className="ajx-noise" aria-hidden="true" />

      <header className="ajx-header">
        <Link className="ajx-brand" href={`/${locale}`} aria-label={fa ? "خانهٔ اپلای جت" : "Apply Jet home"}>
          <OrbitMark />
          <span>{fa ? "اپلای جت" : "APPLY / JET"}</span>
        </Link>
        <nav aria-label={fa ? "ناوبری اصلی" : "Primary navigation"}>
          <a href="#method">{c.nav[0]}</a>
          <a href="#intelligence">{c.nav[1]}</a>
          <a href="#product">{c.nav[2]}</a>
        </nav>
        <div className="ajx-header-actions">
          <Link className="ajx-locale" href={`/${fa ? "en" : "fa"}`} lang={fa ? "en" : "fa"}>
            {c.locale}
          </Link>
          <Link className="ajx-nav-cta" href={`/${locale}/demo`} prefetch={false}>
            {c.enter}<ChevronInlineEndIcon size={15} />
          </Link>
        </div>
      </header>

      <main id="main">
        <section className="ajx-hero">
          <div className="ajx-hero-image" aria-hidden="true">
            <Image src={filmFrames[0]} alt="" fill priority sizes="100vw" />
          </div>
          <div className="ajx-hero-light" aria-hidden="true" />
          <div className="ajx-hero-grid">
            <div className="ajx-hero-copy">
              <span className="ajx-kicker"><i />{c.heroEyebrow}</span>
              <h1>
                <span>{c.heroTitleA}</span>
                <em>{c.heroTitleB}</em>
                <strong>{c.heroTitleC}</strong>
              </h1>
              <p>{c.heroBody}</p>
              <div className="ajx-hero-actions">
                <Link className="ajx-button ajx-button-light" href={`/${locale}/demo`} prefetch={false}>
                  {c.enter}<ChevronInlineEndIcon size={18} />
                </Link>
                <a className="ajx-text-link" href="#method">{c.how}<span>↓</span></a>
              </div>
              <small>{c.demo}</small>
            </div>

            <div className="ajx-console" data-mode="illustrative-demo">
              <div className="ajx-console-glow" aria-hidden="true" />
              <header>
                <div><i /><i /><i /></div>
                <span>{c.consoleLabel}</span>
                <b><i />LIVE</b>
              </header>
              <div className="ajx-console-title">
                <div>
                  <span>AJ / 027</span>
                  <h2>{c.consoleTitle}</h2>
                </div>
                <span className="ajx-console-state"><VerifiedIcon size={15} />{c.consoleState}</span>
              </div>
              <div className="ajx-console-orbit" aria-hidden="true">
                <span className="ajx-ring ring-a" />
                <span className="ajx-ring ring-b" />
                <span className="ajx-orbit-core"><EvidenceIcon size={24} /></span>
                <i className="ajx-node node-a" />
                <i className="ajx-node node-b" />
                <i className="ajx-node node-c" />
              </div>
              <div className="ajx-console-rows">
                <article><span><RiskIcon size={17} /></span><div><small>{c.focus}</small><strong>{c.focusValue}</strong></div><b>01</b></article>
                <article><span><ProvenanceIcon size={17} /></span><div><small>{c.evidence}</small><strong>{c.evidenceValue}</strong></div><b>78%</b></article>
                <article><span><DeadlineIcon size={17} /></span><div><small>{c.deadline}</small><strong>{c.deadlineValue}</strong></div><b>12D</b></article>
              </div>
            </div>
          </div>
          <div className="ajx-scroll-cue"><span>{c.scroll}</span><i /></div>
        </section>

        <section className="ajx-manifesto" id="method">
          <div className="ajx-manifesto-index">00—01</div>
          <p><span>{c.manifestoA}</span> {c.manifestoB} <em>{c.manifestoC}</em></p>
        </section>

        <section className="ajx-film" id="journey" ref={filmRef}>
          <div className="ajx-film-sticky">
            <div className="ajx-film-frames" aria-hidden="true">
              {filmFrames.map((src, index) => (
                <Image
                  key={src}
                  className={activeFrame === index ? "active" : ""}
                  src={src}
                  alt=""
                  fill
                  sizes="100vw"
                />
              ))}
            </div>
            <div className="ajx-film-shade" aria-hidden="true" />
            <div className="ajx-film-ui">
              <div className="ajx-film-rail" aria-label={fa ? "مراحل روایت" : "Story chapters"}>
                {c.film.map((item, index) => (
                  <button
                    type="button"
                    key={item.step}
                    className={activeFrame === index ? "active" : ""}
                    onClick={() => {
                      const target = filmRef.current;
                      if (!target) return;
                      const range = target.offsetHeight - window.innerHeight;
                      window.scrollTo({ top: target.offsetTop + range * (index / 2), behavior: "smooth" });
                    }}
                  >
                    <i /><span>{item.step}</span>
                  </button>
                ))}
              </div>
              <div className="ajx-film-copy" key={activeFrame}>
                <span className="ajx-kicker"><i />{c.filmKicker}</span>
                <small>{c.film[activeFrame].step}</small>
                <h2>{c.film[activeFrame].title}</h2>
                <p>{c.film[activeFrame].body}</p>
                <strong>{c.film[activeFrame].metric}</strong>
              </div>
              <div className="ajx-film-counter"><span>0{activeFrame + 1}</span><i /><b>03</b></div>
            </div>
          </div>
        </section>

        <section className="ajx-intelligence" id="intelligence">
          <div className="ajx-section-heading">
            <span className="ajx-kicker dark"><i />{c.systemKicker}</span>
            <div><h2>{c.systemTitle}</h2><p>{c.systemBody}</p></div>
          </div>

          <div className="ajx-system">
            <div className="ajx-system-tabs" role="tablist" aria-label={fa ? "زاویه‌های هوشمندی" : "Intelligence perspectives"}>
              {c.signalTabs.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={activeSignal === index}
                  className={activeSignal === index ? "active" : ""}
                  onClick={() => setActiveSignal(index)}
                >
                  <span>0{index + 1}</span>{label}<i />
                </button>
              ))}
            </div>

            <div className="ajx-system-stage" role="tabpanel" key={signal.title}>
              <div className="ajx-stage-map" aria-hidden="true">
                <span className="ajx-stage-ring one" />
                <span className="ajx-stage-ring two" />
                <span className="ajx-stage-line line-one" />
                <span className="ajx-stage-line line-two" />
                {[0, 1, 2, 3, 4].map((node) => <i className={`stage-node n${node + 1}`} key={node} />)}
                <span className="ajx-stage-core"><EvidenceIcon size={30} /><b>AJ</b></span>
              </div>
              <div className="ajx-stage-copy">
                <span>{signal.eyebrow}</span>
                <h3>{signal.title}</h3>
                <p>{signal.body}</p>
                <div><b>{signal.stat}</b><small>{c.demo}</small></div>
                <Link href={`/${locale}/demo`} prefetch={false}>{signal.action}<ChevronInlineEndIcon size={16} /></Link>
              </div>
            </div>
          </div>
        </section>

        <section className="ajx-proof">
          <div className="ajx-proof-copy">
            <span className="ajx-kicker"><i />{c.proofKicker}</span>
            <h2>{c.proofTitle}</h2>
            <p>{c.proofBody}</p>
          </div>
          <div className="ajx-proof-metrics">
            {c.principles.map(([number, label], index) => (
              <article key={label}><small>0{index + 1}</small><strong>{number}</strong><span>{label}</span></article>
            ))}
          </div>
        </section>

        <section className="ajx-product" id="product">
          <div className="ajx-section-heading compact">
            <span className="ajx-kicker dark"><i />{c.productKicker}</span>
            <h2>{c.productTitle}</h2>
          </div>
          <div className="ajx-product-grid">
            {c.systems.map(([title, body, index, action], cardIndex) => {
              const Icon = [ProgramDiscoveryIcon, ApplicationStudioIcon, FundingIcon][cardIndex];
              return (
                <Link href={`/${locale}/demo`} prefetch={false} className="ajx-product-card" key={title}>
                  <div className="ajx-card-top"><span>{index}</span><Icon size={27} /></div>
                  <div><h3>{title}</h3><p>{body}</p></div>
                  <footer><span>{action}</span><ChevronInlineEndIcon size={18} /></footer>
                </Link>
              );
            })}
          </div>
        </section>

        <section className="ajx-closing">
          <div className="ajx-closing-art" aria-hidden="true"><Image src={filmFrames[2]} alt="" fill sizes="100vw" /></div>
          <div className="ajx-closing-inner">
            <OrbitMark />
            <h2>{c.closing}</h2>
            <p>{c.closingBody}</p>
            <Link className="ajx-button ajx-button-light" href={`/${locale}/demo`} prefetch={false}>
              {c.enter}<ChevronInlineEndIcon size={18} />
            </Link>
            <small>{c.trust}</small>
          </div>
        </section>
      </main>

      <footer className="ajx-footer">
        <div className="ajx-brand"><OrbitMark /><span>{fa ? "اپلای جت" : "APPLY / JET"}</span></div>
        <span>© 2026 · {c.demo}</span>
        <div><Link href={`/${locale}/responsible-ai`}>{fa ? "هوش مصنوعی مسئولانه" : "Responsible AI"}</Link><Link href={`/${locale}/privacy`}>{fa ? "حریم خصوصی" : "Privacy"}</Link></div>
      </footer>
    </div>
  );
}
