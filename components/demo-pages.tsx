"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ChevronInlineEndIcon,
  CloseIcon,
  EvidenceIcon,
  SearchIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";
import { applicant, programs, scholarships } from "@/data/demo";
import type { Locale } from "@/lib/i18n";

const faTerms: Record<string, string> = {
  Eligible: "واجد شرایط",
  Conditional: "مشروط",
  Ambiguous: "مبهم",
  "Missing evidence": "مدرک ناقص",
  Strong: "قوی",
  Possible: "ممکن",
  Limited: "محدود",
  "Potential match": "تطبیق احتمالی",
  "Verify rule": "نیازمند بررسی قاعده",
  "Separate application": "درخواست جداگانه",
  "Admission-dependent": "وابسته به پذیرش",
  "Tuition + stipend": "شهریه و کمک‌هزینه",
  "Tuition waiver": "معافیت از شهریه",
  "Partial stipend": "کمک‌هزینهٔ جزئی",
};
const localTerm = (value: string, fa: boolean) =>
  fa ? (faTerms[value] ?? value) : value;

export function Overview({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  return (
    <>
      <div style={{ marginTop: 24 }}>
        <h1>{fa ? "صبح بخیر، سارا" : "Good morning, Sara"}</h1>
        <p className="lead">
          {fa
            ? "مهلت بعدی ۱۲ روز دیگر است. سه اقدام برنامه را در مسیر نگه می‌دارد."
            : "Your next deadline is in 12 days. Three actions will keep the plan on track."}
        </p>
      </div>
      <div className="metric-row" style={{ marginTop: 22 }}>
        <div className="metric">
          <span>{fa ? "پیشرفت مسیر" : "Journey progress"}</span>
          <strong>{fa ? "۴۲٪" : "42%"}</strong>
        </div>
        <div className="metric">
          <span>{fa ? "دوره‌های ذخیره‌شده" : "Saved programs"}</span>
          <strong>{fa ? "۶" : "6"}</strong>
        </div>
        <div className="metric">
          <span>{fa ? "ریسک‌های باز" : "Open risks"}</span>
          <strong>{fa ? "۳" : "3"}</strong>
        </div>
      </div>
      <div className="dash-grid">
        <section className="panel">
          <h2>{fa ? "اولویت‌های امروز" : "Today’s priorities"}</h2>
          {[
            fa
              ? "شرح درس الگوریتم‌ها را اضافه کنید"
              : "Add the Algorithms course description",
            fa
              ? "دو دورهٔ ایتالیا را مقایسه کنید"
              : "Compare two Italian programs",
            fa
              ? "شرایط بورسیهٔ منطقه‌ای را بررسی کنید"
              : "Verify the regional grant requirements",
          ].map((x, i) => (
            <div className="task" key={x}>
              <button
                className="check"
                aria-label={fa ? "تکمیل کار" : "Complete task"}
              />
              <div>
                <strong>{x}</strong>
                <br />
                <small>
                  {i === 0
                    ? fa
                      ? "تا جمعه · مدرک لازم"
                      : "Due Friday · Evidence needed"
                    : fa
                      ? "این هفته · سارا"
                      : "This week · Sara"}
                </small>
              </div>
            </div>
          ))}
        </section>
        <section className="panel">
          <h2>{fa ? "پیشرفت کلی" : "Overall progress"}</h2>
          <div style={{ display: "flex", gap: 20, alignItems: "center" }}>
            <div className="ring" />
            <p>
              <strong>{fa ? "مرحلهٔ جست‌وجو" : "Discovery stage"}</strong>
              <br />
              <small>
                {fa
                  ? "گام بعد: تأیید شرایط رسمی"
                  : "Next: verify formal eligibility"}
              </small>
            </p>
          </div>
        </section>
        <section className="panel">
          <h2>{fa ? "دوره‌های پیشنهادی" : "Recommended programs"}</h2>
          <div className="program-list">
            {programs.slice(0, 3).map((p) => (
              <Link
                href={`/${locale}/demo/programs`}
                className="program"
                key={p.id}
              >
                <div>
                  <h3>{p.name}</h3>
                  <p>
                    {p.university} · {p.country}
                  </p>
                </div>
                <span
                  className={`status ${p.status !== "Eligible" ? "warn" : ""}`}
                >
                  {localTerm(p.status, fa)}
                </span>
              </Link>
            ))}
          </div>
        </section>
        <section className="panel">
          <h2>
            {fa
              ? "از اپلای جت بپرسید · دستیار نمایشی"
              : "Ask Apply Jet · Demo assistant"}
          </h2>
          <p>
            {fa
              ? "یکی از پرسش‌های آماده را انتخاب کنید. پاسخ‌ها قطعی و محلی هستند."
              : "Choose a prepared question. Responses are deterministic and local."}
          </p>
          <button className="btn secondary">
            {fa ? "این هفته چه کاری انجام دهم؟" : "What should I do this week?"}
          </button>
        </section>
      </div>
    </>
  );
}

export function Programs({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [country, setCountry] = useState("All");
  const [saved, setSaved] = useState<string[]>([]);
  const [evidence, setEvidence] = useState<(typeof programs)[0] | null>(null);
  const shown = useMemo(
    () =>
      country === "All"
        ? programs
        : programs.filter((p) => p.country === country),
    [country],
  );
  return (
    <>
      <div style={{ marginTop: 24 }}>
        <span className="status">
          {fa ? "۱۵ رکورد نمونه" : "15 illustrative records"}
        </span>
        <h1>{fa ? "جست‌وجوی دوره" : "Program discovery"}</h1>
        <p className="lead">
          {fa
            ? "تناسب، شرایط رسمی، هزینه و وضعیت منابع را کنار هم ببینید."
            : "Review fit, formal eligibility, cost, and evidence status together."}
        </p>
      </div>
      <div className="filters">
        <label className="control">
          <SearchIcon size={16} />{" "}
          <input
            style={{ border: 0, outline: 0 }}
            placeholder={fa ? "جست‌وجوی دوره" : "Search programs"}
          />
        </label>
        <select
          className="control"
          value={country}
          onChange={(e) => setCountry(e.target.value)}
          aria-label={fa ? "کشور" : "Country"}
        >
          {["All", "Italy", "Germany", "Netherlands", "Norway", "Sweden"].map(
            (x) => (
              <option key={x}>{x}</option>
            ),
          )}
        </select>
        <button className="btn secondary">
          {fa ? `مقایسه (${saved.length})` : `Compare (${saved.length})`}
        </button>
      </div>
      <div className="program-list">
        {shown.map((p) => (
          <article className="program" key={p.id}>
            <div>
              <small>
                {p.id} · {p.country} · {p.discipline}
              </small>
              <h3>{p.name}</h3>
              <p>
                {p.university} · €{p.tuition.toLocaleString()}{" "}
                {fa ? "شهریهٔ نمونه" : "illustrative tuition"}
              </p>
              <div className="actions">
                <span
                  className={`status ${p.status !== "Eligible" ? "warn" : ""}`}
                >
                  {localTerm(p.status, fa)}
                </span>
                <span className="status">
                  {fa
                    ? `وضعیت بورسیه: ${localTerm(p.funding, fa)}`
                    : `${p.funding} funding`}
                </span>
              </div>
            </div>
            <div>
              <button className="btn ghost" onClick={() => setEvidence(p)}>
                {fa ? "شواهد" : "Evidence"}
              </button>
              <button
                className="btn secondary"
                onClick={() =>
                  setSaved((s) =>
                    s.includes(p.id)
                      ? s.filter((x) => x !== p.id)
                      : [...s, p.id],
                  )
                }
              >
                {saved.includes(p.id)
                  ? fa
                    ? "ذخیره شد"
                    : "Saved"
                  : fa
                    ? "ذخیره"
                    : "Save"}
              </button>
            </div>
          </article>
        ))}
      </div>
      {evidence && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fa ? "شواهد توصیه" : "Recommendation evidence"}
          style={{
            position: "fixed",
            inset: 0,
            background: "#071b3590",
            zIndex: 30,
            display: "flex",
            justifyContent: "flex-end",
          }}
          onClick={() => setEvidence(null)}
        >
          <aside
            style={{
              width: "min(480px,100%)",
              background: "white",
              padding: 28,
              height: "100%",
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="btn ghost icon-btn"
              onClick={() => setEvidence(null)}
              aria-label={fa ? "بستن" : "Close"}
            >
              <CloseIcon />
            </button>
            <span className="status">
              {fa ? "تحلیل نمونه" : "Demo analysis"}
            </span>
            <h2>{evidence.name}</h2>
            <h3>{fa ? "چرا پیشنهاد شده؟" : "Why this recommendation?"}</h3>
            <p>{evidence.fit.join(" · ")}</p>
            <h3>{fa ? "چه چیزی نامطمئن است؟" : "What is uncertain?"}</h3>
            <p>
              {fa
                ? "هم‌ارزی یکی از درس‌ها با پیش‌نیاز رسمی هنوز باید توسط متقاضی بررسی شود."
                : "One course equivalency still requires applicant verification against the official requirement."}
            </p>
            <h3>{fa ? "منبع نمونه" : "Illustrative source"}</h3>
            <p>
              {fa
                ? "صفحهٔ رسمی شرایط دوره · بررسی نمونه در ۲۲ خرداد ۱۴۰۵"
                : "Official program requirements · Illustratively checked 12 Jun 2026"}
            </p>
            <button className="btn primary">
              {fa ? "افزودن مدرک درس" : "Add course evidence"}
            </button>
          </aside>
        </div>
      )}
    </>
  );
}

const moduleText: Record<string, [string, string, string, string]> = {
  profile: [
    "Canonical applicant profile",
    "پروفایل یکپارچهٔ متقاضی",
    "82% complete · 14 evidence-backed fields",
    "۸۲٪ کامل · ۱۴ فیلد دارای مدرک",
  ],
  readiness: [
    "Readiness diagnosis",
    "ارزیابی آمادگی",
    "Strengths, gaps, lead times, and what can still change",
    "نقاط قوت، شکاف‌ها، زمان لازم و آنچه هنوز قابل تغییر است",
  ],
  eligibility: [
    "Eligibility audit",
    "بررسی شرایط رسمی",
    "Requirement-by-requirement results—never a mysterious score",
    "نتیجهٔ تک‌تک شرایط، نه یک امتیاز مبهم",
  ],
  portfolio: [
    "Portfolio strategy",
    "راهبرد سبد دوره‌ها",
    "Balance effort, funding, eligibility risk, and country concentration",
    "توازن تلاش، بورسیه، ریسک شرایط و تنوع کشورها",
  ],
  supervisors: [
    "Supervisor intelligence",
    "جست‌وجوی استاد",
    "Research alignment, evidence, funding signals, and outreach readiness",
    "هم‌راستایی پژوهش، شواهد، نشانه‌های بودجه و آمادگی مکاتبه",
  ],
  funding: [
    "Funding explorer",
    "جست‌وجوی بورسیه",
    "Understand benefits, obligations, dependencies, and deadline conflicts",
    "مزایا، تعهدها، وابستگی‌ها و تداخل مهلت‌ها را ببینید",
  ],
  "evidence-vault": [
    "Evidence vault",
    "گنجینهٔ مدارک",
    "One reusable source for verified, missing, expiring, and translated files",
    "یک مرجع برای مدارک تأییدشده، ناقص، در حال انقضا و ترجمه‌شده",
  ],
  "document-matrix": [
    "Master document matrix",
    "ماتریس اصلی مدارک",
    "Every document requirement across every selected program",
    "تمام الزامات مدارک در همهٔ دوره‌های انتخاب‌شده",
  ],
  "cv-studio": [
    "CV studio",
    "استودیوی رزومه",
    "Transform verified evidence into audience-specific CV versions",
    "تبدیل شواهد تأییدشده به نسخه‌های متناسب رزومه",
  ],
  statement: [
    "Statement workspace",
    "فضای نگارش انگیزه‌نامه",
    "Outline, evidence bank, consistency checks, and applicant-controlled drafts",
    "طرح، بانک شواهد، بررسی سازگاری و پیش‌نویس تحت کنترل متقاضی",
  ],
  recommendations: [
    "Recommendation orchestration",
    "مدیریت توصیه‌نامه‌ها",
    "Briefing packs, deadlines, approval, and submission status",
    "بستهٔ اطلاعات، مهلت، تأیید و وضعیت ارسال",
  ],
  "research-proposal": [
    "Research proposal studio",
    "استودیوی پروپوزال پژوهشی",
    "Question, gap, method, feasibility, citations, and specialist review",
    "پرسش، شکاف، روش، امکان‌سنجی، منابع و بازبینی تخصصی",
  ],
  "final-audit": [
    "Final application audit",
    "بازبینی نهایی درخواست",
    "A comprehensive pre-submission check with unresolved risks visible",
    "بررسی جامع پیش از ارسال با نمایش ریسک‌های حل‌نشده",
  ],
  applications: [
    "Application manager",
    "مدیریت درخواست‌ها",
    "Considering → preparing → waiting → ready → submitted → decision",
    "بررسی → آماده‌سازی → انتظار → آمادهٔ ارسال → ارسال‌شده → تصمیم",
  ],
  offers: [
    "Offer comparison",
    "مقایسهٔ پذیرش‌ها",
    "Adjust preferences and see trade-offs without surrendering the final decision",
    "اولویت‌ها را تنظیم و بده‌بستان‌ها را ببینید؛ تصمیم نهایی با شماست",
  ],
  reapplication: [
    "Reapplication analysis",
    "تحلیل اپلای مجدد",
    "Compare evidence and strategy changes without inventing rejection reasons",
    "تغییر شواهد و راهبرد را بدون حدس‌زدن علت ردشدن مقایسه کنید",
  ],
};
export function ModulePage({
  locale,
  module,
}: {
  locale: Locale;
  module: string;
}) {
  const fa = locale === "fa";
  const t = moduleText[module] ?? moduleText.readiness;
  return (
    <>
      <div style={{ marginTop: 24 }}>
        <span className="status">
          {fa ? "گردش کار شبیه‌سازی‌شده" : "Simulated workflow"}
        </span>
        <h1>{t[fa ? 1 : 0]}</h1>
        <p className="lead">{t[fa ? 3 : 2]}</p>
      </div>
      {module === "funding" ? (
        <div className="program-list" style={{ marginTop: 24 }}>
          {scholarships.map((s) => (
            <article className="program" key={s.id}>
              <div>
                <small>
                  {s.country} · {localTerm(s.relationship, fa)}
                </small>
                <h3>{s.name}</h3>
                <p>{localTerm(s.coverage, fa)}</p>
              </div>
              <span
                className={`status ${s.status !== "Potential match" ? "warn" : ""}`}
              >
                {localTerm(s.status, fa)}
              </span>
            </article>
          ))}
        </div>
      ) : (
        <div className="dash-grid">
          <section className="panel">
            <h2>{fa ? "وضعیت فعلی" : "Current state"}</h2>
            {(fa
              ? [
                  "ریزنمرات و مدرک معدل",
                  "گواهی آزمون زبان",
                  "شرح درس الگوریتم‌ها",
                  "وابستگی به بورسیه",
                ]
              : [
                  "Transcript and GPA evidence",
                  "English test certificate",
                  "Algorithms course description",
                  "Funding dependency",
                ]
            ).map((x, i) => (
              <div className="task" key={x}>
                {i === 2 ? (
                  <WarningIcon className="status-icon-warning" />
                ) : (
                  <VerifiedIcon className="status-icon-verified" />
                )}
                <div>
                  <strong>{x}</strong>
                  <br />
                  <small>
                    {i === 2
                      ? fa
                        ? "نیازمند اقدام · ۴ روز"
                        : "Action required · 4 days"
                      : fa
                        ? "مدرک متصل · نتیجهٔ نمونه"
                        : "Evidence linked · Sample result"}
                  </small>
                </div>
              </div>
            ))}
          </section>
          <section className="panel">
            <h2>{fa ? "اقدام پیشنهادی" : "Recommended action"}</h2>
            <EvidenceIcon />
            <p>
              {fa
                ? "ابتدا ابهام دارای بیشترین اثر را برطرف کنید؛ سپس سبد دوره‌ها را دوباره بررسی کنید."
                : "Resolve the highest-impact uncertainty first, then review the program portfolio again."}
            </p>
            <button className="btn primary">
              {fa ? "نمایش شواهد" : "View evidence"}
              <ChevronInlineEndIcon size={16} />
            </button>
          </section>
        </div>
      )}
    </>
  );
}
