import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  CircleDashed,
  Database,
  Eye,
  FileText,
  Scale,
  UserRoundCheck,
} from "lucide-react";
import type { Locale } from "@/lib/i18n";
import { PublicShell } from "./public-shell";

const vision = [
  [
    "Strategy Engine",
    "Unclear program choices",
    "Canonical profile",
    "Verified strategy and portfolio",
    "Search, extraction, comparison",
    "Ambiguous eligibility",
    "High",
  ],
  [
    "Application Studio",
    "Fragmented evidence and drafts",
    "Evidence vault",
    "Consistent application package",
    "Classification, drafting support, checks",
    "Authenticity and final review",
    "High",
  ],
  [
    "Application Manager",
    "Deadlines and dependencies drift",
    "Programs and task state",
    "Prioritized execution plan",
    "Reminders and conflict detection",
    "Consequential submission audit",
    "Medium",
  ],
  [
    "Intelligence Layer",
    "Rules are scattered and changing",
    "Sources, rules, corrections",
    "Evidence-backed interpretation",
    "Extraction and change detection",
    "Policy and edge-case validation",
    "Very high",
  ],
] as const;
export function Vision({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  return (
    <PublicShell locale={locale}>
      <main id="main">
        <section className="page-hero">
          <div className="shell">
            <div className="notice">
              {fa
                ? "این صفحه مرجع چشم‌انداز محصول است، نه نقشهٔ راه متعهدشده."
                : "This page is a product vision reference, not a committed roadmap."}
            </div>
            <div className="kicker" style={{ marginTop: 24 }}>
              {fa ? "حالت بنیان‌گذاران" : "Founder vision mode"}
            </div>
            <h1>
              {fa
                ? "از تجربهٔ نمایشی تا سامانهٔ واقعی"
                : "From visible product to real operating system"}
            </h1>
            <p className="lead">
              {fa
                ? "این نقشه نشان می‌دهد هر تجربهٔ کاربر به چه داده، نقش هوش مصنوعی، قضاوت انسانی و اعتبارسنجی نیاز دارد."
                : "This map shows the data, possible AI role, human judgment, and validation behind each visible experience."}
            </p>
          </div>
        </section>
        <section className="section">
          <div className="shell">
            <div className="section-head">
              <div>
                <div className="kicker">
                  {fa ? "چهار سامانه" : "Four product systems"}
                </div>
                <h2>
                  {fa
                    ? "نمایش محصول با تعهد ساخت برابر نیست"
                    : "Showing a product possibility is not a build commitment"}
                </h2>
              </div>
            </div>
            <div className="prose-grid">
              {vision.map((v, i) => (
                <article className="card" key={v[0]}>
                  <span className={`status ${i === 3 ? "warn" : ""}`}>
                    {v[6]} {fa ? "ریسک" : "risk"}
                  </span>
                  <h3>{v[0]}</h3>
                  <p>
                    <strong>{fa ? "مسئلهٔ کاربر:" : "User problem:"}</strong>{" "}
                    {v[1]}
                  </p>
                  <p>
                    <strong>{fa ? "ورودی:" : "Input:"}</strong> {v[2]}
                  </p>
                  <p>
                    <strong>{fa ? "خروجی:" : "Output:"}</strong> {v[3]}
                  </p>
                  <p>
                    <Bot size={15} /> {v[4]}
                  </p>
                  <p>
                    <UserRoundCheck size={15} /> {v[5]}
                  </p>
                  <small>
                    {fa
                      ? "وضعیت: تجربهٔ نمونه؛ نیازمند اعتبارسنجی"
                      : "Status: illustrative experience; validation required"}
                  </small>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="shell proof">
            <div>
              <div className="kicker">
                {fa ? "مرز نسخهٔ نمایشی" : "Demo boundary"}
              </div>
              <h2>{fa ? "چه چیزهایی واقعی نیستند؟" : "What is mocked?"}</h2>
            </div>
            <div className="recommendation">
              {[
                [
                  Database,
                  fa ? "داده‌ها و منابع برنامه‌ها" : "Program data and sources",
                ],
                [
                  Bot,
                  fa
                    ? "تحلیل و پاسخ دستیار"
                    : "Analysis and assistant responses",
                ],
                [
                  UserRoundCheck,
                  fa ? "وضعیت بازبینی انسانی" : "Human review states",
                ],
                [
                  Scale,
                  fa
                    ? "تفسیر قواعد و خط‌مشی"
                    : "Rule and policy interpretation",
                ],
              ].map(([Icon, x]) => (
                <div className="evidence-row" key={String(x)}>
                  <Icon />
                  <span>{x as string}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="shell">
            <div className="section-head">
              <div>
                <div className="kicker">
                  {fa ? "توالی احتمالی یادگیری" : "Possible learning sequence"}
                </div>
                <h2>
                  {fa
                    ? "تمرکز راهبردی با حفظ چشم‌انداز کامل"
                    : "Strategic focus without losing the complete vision"}
                </h2>
              </div>
            </div>
            <div className="journey">
              {[
                "Profile",
                "Readiness",
                "Discovery",
                "Eligibility",
                "Funding",
                "Assembly",
              ].map((x, i) => (
                <div className="journey-step" key={x}>
                  <div className="dot">{i + 1}</div>
                  {x}
                </div>
              ))}
            </div>
            <p className="notice" style={{ marginTop: 36 }}>
              {fa
                ? "این توالی پیشنهادی برای یادگیری است. انتخاب MVP، کشور نخست و مرز خدمات انسانی هنوز تصمیم‌گیری نشده‌اند."
                : "This is a proposed learning sequence. MVP, first launch country, and human-service boundaries remain undecided."}
            </p>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}

export function DesignSystem({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const colors = [
    ["Midnight", "#071b35"],
    ["Cobalt", "#2667ff"],
    ["Mint", "#43d6b2"],
    ["Amber", "#f3a83b"],
    ["Coral", "#ef6f64"],
    ["Lavender", "#9d8cff"],
  ];
  return (
    <PublicShell locale={locale}>
      <main id="main">
        <section className="page-hero">
          <div className="shell">
            <div className="kicker">
              {fa ? "مرجع رابط کاربری" : "Interface reference"}
            </div>
            <h1>{fa ? "سیستم طراحی اپلای جت" : "Apply Jet design system"}</h1>
            <p className="lead">
              {fa
                ? "یک زبان بصری دقیق، آرام و قابل دسترس برای تصمیم‌های پیچیده."
                : "A precise, calm, accessible visual language for complex decisions."}
            </p>
          </div>
        </section>
        <section className="section">
          <div className="shell">
            <h2>{fa ? "رنگ‌ها" : "Color tokens"}</h2>
            <div className="cards">
              {colors.map(([n, c]) => (
                <div className="card" key={n}>
                  <div
                    style={{ height: 90, borderRadius: 12, background: c }}
                  />
                  <h3 style={{ marginTop: 16 }}>{n}</h3>
                  <code>{c}</code>
                </div>
              ))}
            </div>
            <h2 style={{ marginTop: 60 }}>
              {fa ? "دکمه‌ها و وضعیت‌ها" : "Buttons and status"}
            </h2>
            <div className="actions">
              <button className="btn primary">
                {fa ? "اقدام اصلی" : "Primary action"}
              </button>
              <button className="btn secondary">
                {fa ? "اقدام دوم" : "Secondary action"}
              </button>
              <button className="btn ghost">
                {fa ? "بدون پس‌زمینه" : "Ghost action"}
              </button>
              <span className="status">
                <CheckCircle2 size={14} />
                {fa ? "تأییدشده" : "Verified"}
              </span>
              <span className="status warn">
                <AlertTriangle size={14} />
                {fa ? "نیازمند بررسی" : "Needs review"}
              </span>
            </div>
            <h2 style={{ marginTop: 60 }}>{fa ? "کنترل‌ها" : "Controls"}</h2>
            <div className="prose-grid">
              <label>
                {fa ? "رشتهٔ هدف" : "Target discipline"}
                <input
                  className="control"
                  placeholder={fa ? "مثلاً علوم داده" : "e.g. Data Science"}
                />
              </label>
              <label>
                {fa ? "کشور" : "Country"}
                <select className="control">
                  <option>Italy</option>
                  <option>Germany</option>
                </select>
              </label>
              <label>
                <input type="checkbox" />{" "}
                {fa ? "فقط بورسیهٔ کامل" : "Fully funded only"}
              </label>
            </div>
            <h2 style={{ marginTop: 60 }}>
              {fa ? "بازخورد و حالت‌ها" : "Feedback and states"}
            </h2>
            <div className="prose-grid">
              <div className="notice">
                <Eye />{" "}
                {fa
                  ? "تحلیل نمونه؛ پیش از اقدام بررسی شود."
                  : "Demo analysis; verify before acting."}
              </div>
              <div className="card">
                <CircleDashed />
                <h3>
                  {fa ? "هنوز دوره‌ای ذخیره نشده" : "No saved programs yet"}
                </h3>
                <p>
                  {fa
                    ? "جست‌وجو را با کشور و رشته شروع کنید."
                    : "Begin with country and discipline."}
                </p>
              </div>
              <div className="card">
                <FileText />
                <h3>{fa ? "در حال بررسی مدارک" : "Reviewing evidence"}</h3>
                <p>
                  {fa
                    ? "حالت بارگذاری نمونه با متن توضیحی."
                    : "Illustrative loading state with explanatory text."}
                </p>
              </div>
            </div>
            <h2 style={{ marginTop: 60 }}>
              {fa ? "نمونهٔ راست‌به‌چپ" : "RTL example"}
            </h2>
            <div className="card" dir="rtl">
              <h3>توصیهٔ توضیح‌پذیر</h3>
              <p>
                فاصله‌گذاری، جهت آیکن و ترتیب اطلاعات با راست‌به‌چپ سازگار است.
              </p>
              <button className="btn primary">نمایش شواهد</button>
            </div>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
