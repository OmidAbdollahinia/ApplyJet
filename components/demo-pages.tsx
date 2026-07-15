"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AmbiguousIcon,
  ApplicantProfileIcon,
  ChevronInlineEndIcon,
  CloseIcon,
  DeadlineIcon,
  DocumentVaultIcon,
  EvidenceIcon,
  FundingIcon,
  MissingEvidenceIcon,
  MoreIcon,
  ProgramDiscoveryIcon,
  ProvenanceIcon,
  SearchIcon,
  SimulatedIcon,
  StrategyEngineIcon,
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
  const [assistantTopic, setAssistantTopic] = useState(0);
  const priorities = fa
    ? [
        { title: "شرح رسمی درس الگوریتم‌ها را اضافه کنید", context: "بررسی شرایط · Politecnico Aurora", owner: "سارا", due: "۲۷ تیر", dependency: "تطبیق درس با ریزنمرات", risk: "مانع بررسی شرایط", emphasized: true },
        { title: "خروجی مقایسهٔ دو دورهٔ ایتالیا را نهایی کنید", context: "راهبرد سبد · ایتالیا", owner: "سارا", due: "۲۹ تیر", dependency: "تأیید هزینه و شرایط رسمی", risk: "", emphasized: false },
        { title: "قاعدهٔ کمک‌هزینهٔ منطقه‌ای را تأیید کنید", context: "تأمین مالی · Regional Study Grant", owner: "سارا", due: "۳۱ تیر", dependency: "ملیت، تاریخ و مسیر پرداخت", risk: "ریسک مهم", emphasized: false },
      ]
    : [
        { title: "Add the official Algorithms course description", context: "Eligibility audit · Politecnico Aurora", owner: "Sara", due: "18 Jul", dependency: "Transcript course mapping", risk: "Blocks eligibility review", emphasized: true },
        { title: "Finalize the two-program Italy comparison", context: "Portfolio strategy · Italy", owner: "Sara", due: "20 Jul", dependency: "Cost and formal-rule verification", risk: "", emphasized: false },
        { title: "Verify the regional grant rule", context: "Funding · Regional Study Grant", owner: "Sara", due: "22 Jul", dependency: "Nationality, date, and payment route", risk: "Important risk", emphasized: false },
      ];
  const decisions = fa
    ? [
        { title: "آیا دورهٔ هوش مصنوعی راین در سبد بماند؟", why: "شرط درس یادگیری ماشین می‌تواند تعادل ریسک سبد را تغییر دهد.", evidence: "۳ از ۴ مدرک آماده", deadline: "۲۹ تیر" },
        { title: "کدام مسیر ایتالیا اولویت نخست باشد؟", why: "تأمین مالی قوی‌تر با یک ابهام مدرک همراه است.", evidence: "۲ منبع نیازمند بررسی", deadline: "۱ مرداد" },
      ]
    : [
        { title: "Keep Rhine AI in the portfolio?", why: "A machine-learning course condition changes the portfolio’s risk balance.", evidence: "3 of 4 evidence items ready", deadline: "20 Jul" },
        { title: "Which Italy route is the first priority?", why: "The stronger funding path carries one unresolved document dependency.", evidence: "2 sources need verification", deadline: "23 Jul" },
      ];
  const assistantAnswers = fa
    ? [
        { conclusion: "ابتدا شرح درس الگوریتم‌ها را اضافه کنید.", why: "این مدرک هم بررسی شرایط و هم تصمیم سبد را باز می‌کند.", evidence: "ریز‌نمرات سارا + قاعدهٔ AJ-RULE-DS-04", uncertainty: "هم‌ارزی تا بررسی شرح رسمی قطعی نیست.", action: "فایل رسمی را تا ۲۷ تیر بارگذاری کنید." },
        { conclusion: "چهار فرصت مالی ارزش بررسی دارند؛ هیچ‌کدام تضمین‌شده نیست.", why: "دو فرصت از نظر مبلغ مناسب‌اند اما تاریخ احراز شرایط باز است.", evidence: "دفتر مالی نمونه · FS-01 تا FS-04", uncertainty: "مسیر پرداخت و قواعد ملیت باید تأیید شوند.", action: "دو منبع رسمی را تا ۳۱ تیر بررسی کنید." },
        { conclusion: "بررسی انسانی برای تفسیر هم‌ارزی مناسب است.", why: "متن رسمی به محتوای درس و روش ارزیابی وابسته است.", evidence: "شرح درس + قاعدهٔ پیش‌نیاز دوره", uncertainty: "این نسخه دسترسی به بازبین را وعده نمی‌دهد.", action: "خروجی مورد انتظار: تفسیر مستند و اقدام پیشنهادی." },
      ]
    : [
        { conclusion: "Add the Algorithms course description first.", why: "This evidence unlocks both the eligibility review and the portfolio decision.", evidence: "Sara’s transcript + rule AJ-RULE-DS-04", uncertainty: "Equivalency remains unresolved until the official description is reviewed.", action: "Upload the official file by 18 July." },
        { conclusion: "Four funding leads merit review; none is guaranteed.", why: "Two leads are financially relevant, but their eligibility dates remain open.", evidence: "Illustrative funding ledger · FS-01 to FS-04", uncertainty: "Payment route and nationality rules require verification.", action: "Check two official sources by 22 July." },
        { conclusion: "Human review is appropriate for the equivalency interpretation.", why: "The formal wording depends on course content and assessment method.", evidence: "Course description + program prerequisite rule", uncertainty: "This demo does not promise reviewer availability.", action: "Expected output: documented interpretation and recommended action." },
      ];
  const answer = assistantAnswers[assistantTopic];
  return (
    <>
      <header className="overview-page-header">
        <div>
          <span className="metadata">{fa ? "فضای کار · نمای کلی · چرخهٔ ۲۰۲۷" : "Workspace · Overview · 2027 cycle"}</span>
          <h1>{fa ? "صبح بخیر، سارا" : "Good morning, Sara"}</h1>
          <p>{fa ? "مهلت بعدی ۱۲ روز دیگر است؛ سه خروجی مشخص برنامه را در مسیر نگه می‌دارد." : "Your next deadline is in 12 days; three concrete outputs will keep the cycle on track."}</p>
        </div>
        <details className="overview-actions">
          <summary className="btn ghost icon-btn" aria-label={fa ? "اقدام‌های بیشتر" : "More actions"}><MoreIcon size={20} /></summary>
          <div><Link href={`/${locale}/demo?restart=true`}>{fa ? "شروع دوبارهٔ نسخهٔ نمایشی" : "Restart demo"}</Link></div>
        </details>
      </header>

      <section className="orientation-band" aria-labelledby="orientation-title">
        <div className="orientation-route-zone">
          <div><span className="metadata">{fa ? "مرحلهٔ فعلی متقاضی" : "Current applicant stage"}</span><h2 id="orientation-title">{fa ? "جست‌وجو و ساخت سبد" : "Discovery and portfolio building"}</h2><p>{fa ? "پروفایل پایه آماده است. اکنون تناسب، شرایط رسمی و تأمین مالی را جدا بررسی کنید تا یک سبد متوازن شکل بگیرد." : "The baseline profile is ready. Separate fit, formal eligibility, and funding now to build a balanced portfolio."}</p></div>
          <div className="overview-journey" aria-label={fa ? "پیشرفت مسیر متقاضی" : "Applicant journey progress"}>
            {[fa?"آمادگی":"Readiness",fa?"جست‌وجو":"Discovery",fa?"شرایط":"Eligibility",fa?"مالی":"Funding",fa?"درخواست":"Application",fa?"تصمیم":"Decision"].map((stage,index)=><span className={index<1?"complete":index===1?"current":""} key={stage}><i>{index<1?<VerifiedIcon size={14}/>:String(index+1)}</i>{stage}</span>)}
          </div>
          <div className="orientation-next"><ChevronInlineEndIcon size={18} /><span><small>{fa ? "مرحلهٔ بعد" : "Next stage"}</small><strong>{fa ? "تأیید شرایط رسمی" : "Formal eligibility verification"}</strong></span></div>
        </div>
        <div className="orientation-metrics">
          <div><ApplicantProfileIcon size={20} /><span>{fa ? "تکمیل پروفایل" : "Profile completeness"}</span><strong>{fa ? "۸۲٪" : "82%"}</strong><small>{fa ? "۲ ورودی باقی مانده" : "2 inputs remaining"}</small></div>
          <div><DocumentVaultIcon size={20} /><span>{fa ? "آمادگی مدارک" : "Document readiness"}</span><strong>{fa ? "۷ از ۹" : "7 / 9"}</strong><small>{fa ? "۱ مورد مسدودکننده" : "1 blocking item"}</small></div>
          <div><DeadlineIcon size={20} /><span>{fa ? "زمان چرخه" : "Cycle timing"}</span><strong>{fa ? "۱۲ روز" : "12 days"}</strong><small>{fa ? "تا مهلت بعدی" : "to nearest deadline"}</small></div>
        </div>
      </section>

      <div className="overview-main-grid">
        <div className="overview-primary-rail">
          <section className="overview-zone priorities-zone" aria-labelledby="priorities-title">
            <header><div><span className="metadata">{fa ? "اقدام فوری" : "Urgent action"}</span><h2 id="priorities-title">{fa ? "اولویت‌های امروز" : "Today’s priorities"}</h2></div><span className="status">3</span></header>
            <div className="priority-list">{priorities.map((task,index)=><article className={`priority-row ${task.emphasized?"recommended":""}`} key={task.title}><button className="priority-state" aria-label={fa?`تکمیل: ${task.title}`:`Complete: ${task.title}`} aria-pressed="false"><span /></button><div className="priority-output"><strong>{task.title}</strong><small>{task.context}</small></div><dl><div><dt>{fa?"مالک":"Owner"}</dt><dd>{task.owner}</dd></div><div><dt>{fa?"مهلت":"Due"}</dt><dd>{task.due}</dd></div></dl><div className="priority-dependency"><small>{fa?"وابستگی":"Dependency"}</small><span>{task.dependency}</span>{task.risk?<b><WarningIcon size={14}/>{task.risk}</b>:null}</div>{index===0?<span className="recommended-label">{fa?"اقدام نخست پیشنهادی":"Recommended first"}</span>:null}</article>)}</div>
          </section>

          <section className="overview-zone decisions-zone" aria-labelledby="decisions-title">
            <header><div><span className="metadata">{fa ? "تصمیم راهبردی" : "Strategic decisions"}</span><h2 id="decisions-title">{fa ? "تصمیم‌های منتظر" : "Decisions waiting"}</h2></div></header>
            <div className="decision-list">{decisions.map((decision)=><article key={decision.title}><div><h3>{decision.title}</h3><p>{decision.why}</p></div><div className="decision-evidence"><EvidenceIcon size={18}/><span><small>{fa?"وضعیت شواهد":"Evidence status"}</small><strong>{decision.evidence}</strong></span></div><div className="decision-deadline"><DeadlineIcon size={16}/>{decision.deadline}</div><Link className="btn secondary" href={`/${locale}/demo/portfolio`}>{fa?"بازبینی تصمیم":"Review decision"}</Link></article>)}</div>
          </section>

          <section className="overview-zone programs-overview-zone" aria-labelledby="programs-title">
            <header><div><span className="metadata">{fa ? "سبد نمونه" : "Illustrative portfolio"}</span><h2 id="programs-title">{fa ? "دوره‌های پیشنهادی" : "Recommended programs"}</h2></div><Link href={`/${locale}/demo/programs`}>{fa?"دیدن همه":"View all"}<ChevronInlineEndIcon size={14}/></Link></header>
            <div className="program-overview-table" role="table" aria-label={fa?"سه دورهٔ پیشنهادی":"Three recommended programs"}><div className="program-table-head" role="row"><span>{fa?"دوره و دانشگاه":"Program / university"}</span><span>{fa?"کشور":"Country"}</span><span>{fa?"شرایط":"Eligibility"}</span><span>{fa?"مالی":"Funding"}</span><span>{fa?"اقدام نزدیک":"Nearest action"}</span></div>{programs.slice(0,3).map((program,index)=><Link href={`/${locale}/demo/programs`} className="program-overview-row" role="row" key={program.id}><span><strong>{program.name}</strong><small>{program.university}</small></span><span>{program.country}</span><span className={`status ${program.status!=="Eligible"?"warn":""}`}>{localTerm(program.status,fa)}</span><span>{localTerm(program.funding,fa)}</span><span>{index===0?(fa?"افزودن شرح درس":"Add course evidence"):index===1?(fa?"بررسی شرط":"Verify condition"):(fa?"مقایسهٔ هزینه":"Compare cost")}</span></Link>)}</div>
          </section>
        </div>

        <aside className="overview-secondary-rail">
          <section className="overview-zone deadline-zone"><header><span className="metadata">{fa?"نزدیک‌ترین مهلت":"Nearest deadline"}</span><DeadlineIcon size={20}/></header><strong className="deadline-value">{fa?"۱۲ روز":"12 days"}</strong><p>{fa?"۲۷ ژوئیهٔ ۲۰۲۶ · تاریخ نمونه":"27 July 2026 · illustrative date"}</p><div><small>{fa?"دوره":"Program"}</small><strong>Data Science & Engineering</strong></div><div><small>{fa?"خروجی لازم":"Required output"}</small><strong>{fa?"شرح رسمی درس الگوریتم‌ها":"Official Algorithms course description"}</strong></div><span className="deadline-attention"><WarningIcon size={15}/>{fa?"نیازمند توجه":"Attention required"}</span></section>

          <section className="overview-zone risks-zone"><header><h2>{fa?"ریسک‌ها":"Risks"}</h2><Link href={`/${locale}/demo/readiness`}>{fa?"همه":"All"}<ChevronInlineEndIcon size={14}/></Link></header><div className="risk-list"><div className="blocking"><MissingEvidenceIcon size={18}/><span><b>{fa?"مسدودکننده · مدرک":"Blocking · Evidence"}</b><strong>{fa?"شرح درس الگوریتم‌ها ناقص است":"Algorithms description is missing"}</strong><em>{fa?"Politecnico Aurora · شرط الگوریتم‌ها":"Politecnico Aurora · Algorithms prerequisite"}</em><small>{fa?"اقدام: فایل رسمی را اضافه کنید":"Next: add the official file"}</small></span></div><div className="important"><FundingIcon size={18}/><span><b>{fa?"مهم · تأمین مالی":"Important · Funding"}</b><strong>{fa?"قاعدهٔ ملیت تأیید نشده":"Nationality rule is unverified"}</strong><em>{fa?"کمک‌هزینهٔ منطقه‌ای تحصیل":"Regional Study Grant"}</em><small>{fa?"اقدام: منبع رسمی را بررسی کنید":"Next: inspect the official source"}</small></span></div><div className="advisory"><StrategyEngineIcon size={18}/><span><b>{fa?"راهنما · سبد":"Advisory · Portfolio"}</b><strong>{fa?"تمرکز زیاد روی ایتالیا":"Italy concentration is high"}</strong><em>{fa?"سبد نمونهٔ سه‌دوره‌ای":"Illustrative three-program portfolio"}</em><small>{fa?"اقدام: یک گزینهٔ آلمان مقایسه شود":"Next: compare one Germany option"}</small></span></div></div></section>

          <section className="overview-zone funding-match-zone"><header><FundingIcon size={20}/><span className="metadata">{fa?"تطبیق مالی نمونه":"Illustrative funding match"}</span></header><h2>{fa?"۴ فرصت برای بررسی":"4 leads to inspect"}</h2><p>{fa?"۲ مورد از نظر مبلغ مناسب‌اند؛ تاریخ احراز شرایط و مسیر پرداخت هنوز باز است.":"Two are financially relevant; eligibility dates and payment routes remain open."}</p><Link href={`/${locale}/demo/funding`}>{fa?"بررسی فرصت‌ها":"Review funding leads"}<ChevronInlineEndIcon size={14}/></Link></section>

          <section className="overview-zone documents-zone"><header><h2>{fa?"آمادگی مدارک":"Document readiness"}</h2><DocumentVaultIcon size={20}/></header><div className="document-counts"><span className="ready"><strong>7</strong>{fa?"آماده":"Ready"}</span><span className="review"><strong>1</strong>{fa?"بررسی":"Review"}</span><span className="missing"><strong>1</strong>{fa?"ناقص":"Missing"}</span></div><div className="document-alerts"><div><MissingEvidenceIcon size={17}/><span><strong>{fa?"شرح درس الگوریتم‌ها":"Algorithms course description"}</strong><small>{fa?"ناقص · مانع بررسی شرایط":"Missing · blocks eligibility"}</small></span></div><div><WarningIcon size={17}/><span><strong>{fa?"ترجمهٔ گواهی کارآموزی":"Internship certificate translation"}</strong><small>{fa?"انقضای بازبینی نمونه در ۱۸ روز":"Illustrative review expires in 18 days"}</small></span></div></div><Link href={`/${locale}/demo/document-matrix`}>{fa?"بازکردن ماتریس مدارک":"Open document matrix"}<ChevronInlineEndIcon size={14}/></Link></section>
        </aside>
      </div>

      <section className="overview-zone recent-activity-zone"><header><div><span className="metadata">{fa?"فعالیت ثانویه":"Secondary activity"}</span><h2>{fa?"فعالیت اخیر":"Recent activity"}</h2></div></header><div className="activity-timeline"><div className="activity-day"><strong>{fa?"امروز":"Today"}</strong><ol><li><span className="activity-avatar">SM</span><p><b>{fa?"سارا":"Sara"}</b> {fa?"وضعیت":"changed the status of"} <strong>Rhine AI</strong> {fa?"را به «مشروط» تغییر داد":"to Conditional"}.</p><time>{fa?"۰۹:۴۲":"09:42"}</time></li><li><span className="activity-icon"><ProvenanceIcon size={16}/></span><p><b>{fa?"سامانهٔ نمایشی":"Demo system"}</b> {fa?"تاریخ بررسی منبع":"updated the source-review date for"} <strong>AJ-RULE-DS-04</strong> {fa?"را به‌روز کرد":""}.</p><time>{fa?"۰۸:۱۵":"08:15"}</time></li></ol></div><div className="activity-day"><strong>{fa?"دیروز":"Yesterday"}</strong><ol><li><span className="activity-avatar">SM</span><p><b>{fa?"سارا":"Sara"}</b> {fa?"دورهٔ":"saved"} <strong>Data Science & Engineering</strong> {fa?"را ذخیره کرد":""}.</p><time>{fa?"۱۷:۲۰":"17:20"}</time></li><li><span className="activity-icon"><EvidenceIcon size={16}/></span><p><b>{fa?"سارا":"Sara"}</b> {fa?"ریز‌نمرات رسمی را به":"linked the official transcript to"} <strong>{fa?"پروفایل مرجع":"canonical profile"}</strong> {fa?"متصل کرد":""}.</p><time>{fa?"۱۴:۰۵":"14:05"}</time></li></ol></div></div></section>

      <details className="demo-assistant">
        <summary><span><SimulatedIcon size={20}/><span><strong>{fa?"دستیار نمایشی":"Demo assistant"}</strong><small>{fa?"پاسخ‌های از پیش تعریف‌شده با دادهٔ نمونه":"Curated answers using illustrative data"}</small></span></span><ChevronInlineEndIcon size={18}/></summary>
        <div className="assistant-body"><div className="assistant-chips">{[fa?"اول چه کاری انجام دهم؟":"What should I do first?",fa?"کدام فرصت مالی مهم است؟":"Which funding lead matters?",fa?"چرا بررسی انسانی؟":"Why human review?"].map((question,index)=><button className={assistantTopic===index?"active":""} aria-pressed={assistantTopic===index} onClick={()=>setAssistantTopic(index)} key={question}>{question}</button>)}</div><article className="assistant-answer" aria-live="polite"><div><small>{fa?"نتیجه":"Conclusion"}</small><strong>{answer.conclusion}</strong></div><div><small>{fa?"چرا":"Why"}</small><p>{answer.why}</p></div><div><small>{fa?"شواهد":"Evidence"}</small><Link href={`/${locale}/demo/evidence-vault`}>{answer.evidence}<ChevronInlineEndIcon size={14}/></Link></div><div><small>{fa?"ابهام":"Uncertainty"}</small><p>{answer.uncertainty}</p></div><div><small>{fa?"اقدام بعدی":"Next action"}</small><strong>{answer.action}</strong></div></article></div>
      </details>

      <details className="dashboard-state-reference"><summary>{fa?"نمایش حالت‌های فضای کار":"Preview workspace states"}</summary><div><article className="state-empty"><ProgramDiscoveryIcon size={20}/><strong>{fa?"خالی":"Empty"}</strong><small>{fa?"هنوز دوره‌ای ذخیره نشده":"No programs saved yet"}</small></article><article className="state-loading"><span/><strong>{fa?"در حال بارگذاری":"Loading"}</strong><small>{fa?"در حال آماده‌سازی دادهٔ نمونه":"Preparing illustrative data"}</small></article><article className="state-offline"><WarningIcon size={20}/><strong>{fa?"آفلاین":"Offline"}</strong><small>{fa?"آخرین وضعیت محلی نمایش داده می‌شود":"Showing the last local state"}</small></article><article className="state-partial"><AmbiguousIcon size={20}/><strong>{fa?"جزئی":"Partial"}</strong><small>{fa?"۲ منبع هنوز بررسی نشده":"2 sources remain unverified"}</small></article><article className="state-completed"><VerifiedIcon size={20}/><strong>{fa?"تکمیل‌شده":"Completed"}</strong><small>{fa?"خروجی و شواهد ثبت شد":"Output and evidence recorded"}</small></article></div></details>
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
