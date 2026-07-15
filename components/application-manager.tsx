"use client";

import Link from "next/link";
import { useEffect, useMemo, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  defaultOfferWeights,
  offerCriteria,
  offerRecords,
  rankOffers,
  type OfferDimension,
  type OfferWeights,
} from "@/lib/offer-comparison";
import {
  ApplicationManagerIcon,
  ApplicationStatusIcon,
  CalendarIcon,
  ChevronInlineEndIcon,
  DeadlineIcon,
  DecisionSupportIcon,
  DocumentVaultIcon,
  EvidenceIcon,
  FinalAuditIcon,
  MissingEvidenceIcon,
  NarrativeIcon,
  ProvenanceIcon,
  RecommendationLetterIcon,
  ReapplicationIcon,
  SimulatedIcon,
  SortIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";

export type ExecutionModule = "applications" | "offers" | "reapplication";

const executionNav = [
  ["applications", "Applications", "درخواست‌ها", ApplicationManagerIcon],
  ["offers", "Offer comparison", "مقایسهٔ پذیرش‌ها", DecisionSupportIcon],
  ["reapplication", "Reapplication", "اپلای مجدد", ReapplicationIcon],
] as const;

const executionCopy: Record<ExecutionModule, readonly [string, string, string, string]> = {
  applications: ["Application manager", "مدیریت درخواست‌ها", "One execution record across tasks, deadlines, dependencies, communications, and post-submission cases.", "یک سابقهٔ اجرایی مشترک برای کارها، مهلت‌ها، وابستگی‌ها، ارتباطات و وضعیت‌های پس از ارسال."],
  offers: ["Offer comparison", "مقایسهٔ پذیرش‌ها", "Raw offer facts and applicant-set preferences remain visibly separate.", "واقعیت‌های خام پذیرش از ترجیحات تعیین‌شدهٔ متقاضی جدا می‌مانند."],
  reapplication: ["Reapplication analysis", "تحلیل اپلای مجدد", "Compare cycles without inventing a reason for a prior decision.", "چرخه‌ها را بدون ساختن علت برای تصمیم قبلی مقایسه کنید."],
};

function ExecutionFrame({ locale, module, children }: { locale: Locale; module: ExecutionModule; children: React.ReactNode }) {
  const fa = locale === "fa";
  const copy = executionCopy[module];
  return <div className="execution-page" data-data-mode="illustrative-demo"><header className="execution-page-header"><div><span className="status">{fa ? "سامانهٔ اجرایی نمونه" : "Illustrative execution system"}</span><h1>{copy[fa ? 1 : 0]}</h1><p>{copy[fa ? 3 : 2]}</p></div><div className="execution-cycle"><small>{fa ? "چرخه" : "Cycle"}</small><strong><bdi dir="ltr">2027</bdi></strong><span>{fa ? "اروپا/رم · منطقهٔ زمانی سارا" : "Europe/Rome · Sara’s timezone"}</span></div></header><nav className="execution-local-nav" aria-label={fa ? "بخش‌های اجرای درخواست" : "Application execution sections"}>{executionNav.map(([slug, en, persian, Icon]) => <Link href={`/${locale}/demo/${slug}`} aria-current={module === slug ? "page" : undefined} key={slug}><Icon size={18} /><span>{fa ? persian : en}</span></Link>)}</nav>{children}</div>;
}

type ApplicationStatus = "Considering" | "Preparing" | "Waiting" | "Ready to submit" | "Submitted" | "Decision received" | "Archived";
type Risk = "Blocking" | "At risk" | "On track";
type ApplicationTask = { id: string; program: string; status: ApplicationStatus; output: readonly [string, string]; owner: readonly [string, string]; due: string; dependency: readonly [string, string]; dependencyType: "document" | "recommender" | "portal" | "funding"; risk: Risk; complete: boolean };

export const applicationStatuses: ApplicationStatus[] = ["Considering", "Preparing", "Waiting", "Ready to submit", "Submitted", "Decision received", "Archived"];
const statusFa: Record<ApplicationStatus, string> = { Considering: "در حال بررسی", Preparing: "در حال آماده‌سازی", Waiting: "در انتظار", "Ready to submit": "آمادهٔ ارسال", Submitted: "ارسال‌شده", "Decision received": "تصمیم دریافت‌شده", Archived: "بایگانی" };
const riskFa: Record<Risk, string> = { Blocking: "مسدودکننده", "At risk": "در معرض خطر", "On track": "در مسیر" };
export const initialTasks: ApplicationTask[] = [
  { id: "APP-01", program: "Politecnico Aurora", status: "Considering", output: ["Confirm program shortlist", "تأیید فهرست نهایی دوره"], owner: ["Sara", "سارا"], due: "15 Dec 2026", dependency: ["Portfolio decision", "تصمیم سبد دوره‌ها"], dependencyType: "portal", risk: "On track", complete: false },
  { id: "APP-02", program: "University of Valdora", status: "Preparing", output: ["Translate course descriptions", "ترجمهٔ شرح درس‌ها"], owner: ["Sara", "سارا"], due: "18 Dec 2026", dependency: ["Official source files", "فایل‌های منبع رسمی"], dependencyType: "document", risk: "Blocking", complete: false },
  { id: "APP-03", program: "Rhine Institute", status: "Waiting", output: ["Receive recommendation", "دریافت توصیه‌نامه"], owner: ["Dr. Karimi", "دکتر کریمی"], due: "18 Dec 2026", dependency: ["Approved reminder", "یادآوری تأییدشده"], dependencyType: "recommender", risk: "At risk", complete: false },
  { id: "APP-04", program: "Politecnico Aurora", status: "Ready to submit", output: ["Applicant final portal review", "بازبینی نهایی پورتال توسط متقاضی"], owner: ["Sara", "سارا"], due: "21 Dec 2026", dependency: ["Final audit record", "سابقهٔ بازبینی نهایی"], dependencyType: "portal", risk: "On track", complete: false },
  { id: "APP-05", program: "North Sea University", status: "Submitted", output: ["Save submission receipt", "ذخیرهٔ رسید ارسال"], owner: ["Sara", "سارا"], due: "22 Dec 2026", dependency: ["Portal receipt", "رسید پورتال"], dependencyType: "portal", risk: "On track", complete: true },
  { id: "APP-06", program: "University of Valdora", status: "Decision received", output: ["Review offer conditions", "بررسی شرایط پذیرش"], owner: ["Sara", "سارا"], due: "09 Apr 2027", dependency: ["Funding confirmation", "تأیید تأمین مالی"], dependencyType: "funding", risk: "At risk", complete: false },
  { id: "APP-07", program: "Uppsala Lakes University", status: "Archived", output: ["Retain decision evidence", "حفظ مدرک تصمیم"], owner: ["Sara", "سارا"], due: "12 Apr 2027", dependency: ["Direct portal notice", "اعلان مستقیم پورتال"], dependencyType: "portal", risk: "On track", complete: true },
];

type ManagerView = "Overview" | "Board" | "Calendar" | "Timeline";
const managerViews: ManagerView[] = ["Overview", "Board", "Calendar", "Timeline"];
const managerViewFa: Record<ManagerView, string> = { Overview: "نمای کلی", Board: "برد", Calendar: "تقویم", Timeline: "خط زمانی" };

function TaskRisk({ risk, fa }: { risk: Risk; fa: boolean }) {
  const Icon = risk === "On track" ? VerifiedIcon : risk === "Blocking" ? MissingEvidenceIcon : WarningIcon;
  return <span className={`task-risk ${risk.toLowerCase().replaceAll(" ", "-")}`}><Icon size={14} />{fa ? riskFa[risk] : risk}</span>;
}

function TaskCard({ task, fa, onMove }: { task: ApplicationTask; fa: boolean; onMove: (status: ApplicationStatus) => void }) {
  return <article className={`manager-task-card ${task.risk.toLowerCase().replaceAll(" ", "-")}`}><header><span className="metadata">{task.id}</span><TaskRisk risk={task.risk} fa={fa} /></header><h3><bdi dir="auto">{task.program}</bdi></h3><div><small>{fa ? "خروجی بعدی" : "Next output"}</small><strong>{task.output[fa ? 1 : 0]}</strong></div><dl><div><dt>{fa ? "مالک" : "Owner"}</dt><dd>{task.owner[fa ? 1 : 0]}</dd></div><div><dt>{fa ? "موعد" : "Due"}</dt><dd><bdi dir="ltr">{task.due}</bdi></dd></div><div><dt>{fa ? "وابستگی" : "Dependency"}</dt><dd>{task.dependency[fa ? 1 : 0]}</dd></div></dl><label className="manager-move-control"><span>{fa ? "انتقال وضعیت" : "Move status"}</span><select value={task.status} onChange={(event) => onMove(event.target.value as ApplicationStatus)} aria-label={fa ? `انتقال ${task.program}` : `Move ${task.program}`}>{applicationStatuses.map((status) => <option value={status} key={status}>{fa ? statusFa[status] : status}</option>)}</select></label><footer><span>{task.complete ? <VerifiedIcon size={14} /> : <ApplicationStatusIcon size={14} />}{task.complete ? (fa ? "کامل" : "Complete") : fa ? "باز" : "Open"}</span><small>{fa ? "جزئیات در سابقهٔ برنامه" : "Details stay in application record"}</small></footer></article>;
}

function ApplicationsOverview({ tasks, fa, setView }: { tasks: ApplicationTask[]; fa: boolean; setView: (view: ManagerView) => void }) {
  const [thread, setThread] = useState(0);
  const [proposal, setProposal] = useState(false);
  const [confirmed, setConfirmed] = useState(false);
  const threads = [fa ? "پورتال پلی‌تکنیک آرورا" : "Politecnico Aurora portal", fa ? "دکتر کریمی" : "Dr. Karimi", fa ? "تیم پذیرش والدورا" : "Valdora admissions"];
  return <div className="manager-overview"><section className="manager-pipeline-summary"><header><div><span className="metadata">{fa ? "واژگان مشترک وضعیت" : "Shared status vocabulary"}</span><h2>{fa ? "جریان درخواست‌ها" : "Application flow"}</h2></div><button className="btn secondary" type="button" onClick={() => setView("Board")}>{fa ? "بازکردن برد" : "Open board"}</button></header><div>{applicationStatuses.map((status) => <article key={status}><span>{fa ? statusFa[status] : status}</span><strong>{tasks.filter((task) => task.status === status).length}</strong><small>{tasks.find((task) => task.status === status)?.program ?? (fa ? "بدون درخواست" : "No application")}</small></article>)}</div></section><section className="manager-risk-list"><header><span className="metadata">{fa ? "نیازمند توجه" : "Needs attention"}</span><h2>{fa ? "کارهای در معرض خطر" : "At-risk execution"}</h2></header>{tasks.filter((task) => task.risk !== "On track").map((task) => <article key={task.id}><TaskRisk risk={task.risk} fa={fa} /><span><strong>{task.output[fa ? 1 : 0]}</strong><small>{task.program} · {task.owner[fa ? 1 : 0]} · <bdi dir="ltr">{task.due}</bdi></small></span><button type="button" onClick={() => setView("Timeline")}>{fa ? "دیدن وابستگی" : "View dependency"}<ChevronInlineEndIcon size={14} /></button></article>)}</section><section className="communications-mock"><header><div><span className="status">{fa ? "نمونه · بدون ارسال" : "Sample · non-sending"}</span><h2>{fa ? "ارتباطات متصل" : "Linked communications"}</h2></div><p>{fa ? "پیام‌ها نمونه‌اند و هیچ اتصال ایمیل فعالی وجود ندارد." : "Messages are illustrative and no email connection is active."}</p></header><div className="communications-layout"><nav aria-label={fa ? "گفت‌وگوهای نمونه" : "Sample threads"}>{threads.map((item, index) => <button type="button" aria-pressed={thread === index} onClick={() => { setThread(index); setProposal(false); }} key={item}><span>{item}</span><small>{fa ? "پیام نمونه" : "Illustrative message"}</small></button>)}</nav><article><span className="metadata">{fa ? "پیام انتخاب‌شده" : "Selected message"}</span><h3>{threads[thread]}</h3><p>{fa ? "برای تکمیل بررسی، لطفاً نسخهٔ رسمی شرح درس را پیش از مهلت نمونه به سابقهٔ درخواست اضافه کنید." : "To complete the review, please add the official course description to the application record before the illustrative deadline."}</p><button className="btn secondary" type="button" onClick={() => setProposal(true)}>{fa ? "پیشنهاد به‌عنوان کار" : "Propose as task"}</button></article><aside><small>{fa ? "زمینهٔ متصل" : "Linked context"}</small><strong>{thread === 1 ? "Rhine Institute" : "Politecnico Aurora"}</strong><span><DocumentVaultIcon size={14} />{fa ? "شرح درس · ناقص" : "Course description · missing"}</span><span><DeadlineIcon size={14} /><bdi dir="ltr">18 Dec 2026</bdi></span>{proposal ? <div className="proposed-task"><WarningIcon size={15} /><strong>{fa ? "کار پیشنهادی؛ هنوز تأیید نشده" : "Proposed task; not confirmed"}</strong><p>{fa ? "افزودن شرح رسمی درس به سابقهٔ درخواست" : "Add official course description to application record"}</p><button className="btn primary" type="button" disabled={confirmed} onClick={() => setConfirmed(true)}>{confirmed ? (fa ? "به‌صورت محلی تأیید شد" : "Confirmed locally") : fa ? "تأیید کار" : "Confirm task"}</button></div> : null}</aside></div></section><PostSubmissionCases fa={fa} /></div>;
}

function PostSubmissionCases({ fa }: { fa: boolean }) {
  const cases = [
    ["Interview", "مصاحبه", "Preview only", "فقط پیش‌نمایش", "02 Feb 2027", "Sara", "Interview invitation · sample", "Prepare evidence-backed examples"],
    ["Waitlist", "فهرست انتظار", "Coming later", "بعداً ارائه می‌شود", "18 Mar 2027", "Sara", "Portal notice · sample", "Record direct updates only"],
    ["Deficiency", "نقص پرونده", "Coming later", "بعداً ارائه می‌شود", "12 Jan 2027", "Sara", "Missing grading scale", "Verify the requested format"],
    ["Offer conditions", "شرایط پذیرش", "Coming later", "بعداً ارائه می‌شود", "09 Apr 2027", "Sara", "Conditional offer · sample", "Review every condition"],
  ];
  return <section className="post-submission-cases"><header><span className="metadata">{fa ? "الگوی مشترک وضعیت" : "Shared case pattern"}</span><h2>{fa ? "وضعیت‌های پس از ارسال" : "Post-submission cases"}</h2><p>{fa ? "این سطوح پیش‌نمایش محصول‌اند و جریان فعال یا سرویس زنده نیستند." : "These are product previews, not active workflows or live services."}</p></header><div>{cases.map((item) => <article key={item[0]}><span className="status preview">{fa ? item[3] : item[2]}</span><h3>{fa ? item[1] : item[0]}</h3><dl><div><dt>{fa ? "مهلت" : "Deadline"}</dt><dd><bdi dir="ltr">{item[4]}</bdi></dd></div><div><dt>{fa ? "مالک" : "Owner"}</dt><dd>{fa ? "سارا" : item[5]}</dd></div><div><dt>{fa ? "شاهد" : "Evidence"}</dt><dd>{fa ? "شاهد نمونهٔ متصل" : item[6]}</dd></div><div><dt>{fa ? "اقدام بعدی" : "Next action"}</dt><dd>{fa ? "پیش از هر اقدام، اعلان مستقیم را تأیید کنید" : item[7]}</dd></div></dl></article>)}</div></section>;
}

function ApplicationBoard({ tasks, fa, mobileStatus, setMobileStatus, onMove }: { tasks: ApplicationTask[]; fa: boolean; mobileStatus: ApplicationStatus; setMobileStatus: (status: ApplicationStatus) => void; onMove: (id: string, status: ApplicationStatus) => void }) {
  return <section className="manager-board-view"><label className="manager-mobile-status"><span>{fa ? "وضعیت نمایش‌داده‌شده" : "Visible status"}</span><select value={mobileStatus} onChange={(event) => setMobileStatus(event.target.value as ApplicationStatus)}>{applicationStatuses.map((status) => <option value={status} key={status}>{fa ? statusFa[status] : status}</option>)}</select></label><div className="manager-board" tabIndex={0} aria-label={fa ? "برد قابل پیمایش درخواست‌ها" : "Scrollable application board"}>{applicationStatuses.map((status) => <section className={`manager-board-column ${mobileStatus === status ? "mobile-active" : ""}`} aria-labelledby={`column-${status}`} key={status}><header><h2 id={`column-${status}`}>{fa ? statusFa[status] : status}</h2><span>{tasks.filter((task) => task.status === status).length}</span></header><div>{tasks.filter((task) => task.status === status).map((task) => <TaskCard task={task} fa={fa} onMove={(next) => onMove(task.id, next)} key={task.id} />)}{!tasks.some((task) => task.status === status) ? <p className="manager-empty-column">{fa ? "درخواستی در این وضعیت نیست" : "No application in this status"}</p> : null}</div></section>)}</div></section>;
}

function ApplicationCalendar({ tasks, fa }: { tasks: ApplicationTask[]; fa: boolean }) {
  const [mode, setMode] = useState<"Month" | "Agenda">("Month");
  const eventDays = [15, 18, 18, 20, 21, 22, 23];
  const events = tasks.map((task, index) => ({ ...task, day: eventDays[index] ?? 24, type: task.dependencyType === "recommender" ? "Recommendation" : task.dependencyType === "funding" ? "Funding" : task.dependencyType === "document" ? "Document" : "Portal" }));
  return <section className="manager-calendar-view"><header><div><span className="metadata">{fa ? "منطقهٔ زمانی متقاضی" : "Applicant timezone"}</span><h2>{fa ? "دسامبر ۲۰۲۶ · اروپا/رم" : "December 2026 · Europe/Rome"}</h2></div><div role="group" aria-label={fa ? "نمای تقویم" : "Calendar mode"}>{(["Month", "Agenda"] as const).map((item) => <button type="button" aria-pressed={mode === item} onClick={() => setMode(item)} key={item}>{item === "Month" ? <CalendarIcon size={15} /> : <SortIcon size={15} />}{fa ? (item === "Month" ? "ماه" : "فهرست") : item}</button>)}</div></header>{mode === "Month" ? <div className="manager-month-grid">{Array.from({ length: 28 }, (_, index) => index + 1).map((day) => <article className={day === 18 ? "conflict-day" : ""} key={day}><time>{day}</time>{events.filter((event) => event.day === day).map((event) => <span className={`calendar-event ${event.risk.toLowerCase().replaceAll(" ", "-")}`} key={event.id}>{event.type === "Recommendation" ? <RecommendationLetterIcon size={13} /> : event.type === "Funding" ? <EvidenceIcon size={13} /> : event.type === "Document" ? <DocumentVaultIcon size={13} /> : <ApplicationStatusIcon size={13} />}<b>{event.type}</b><small>{event.program}</small></span>)}{day === 18 ? <em><WarningIcon size={13} />{fa ? "دو مهلت به یک خروجی وابسته‌اند" : "Two deadlines share one output dependency"}</em> : null}</article>)}</div> : <ol className="manager-agenda">{events.sort((first, second) => first.day - second.day).map((event) => <li key={event.id}><time><bdi dir="ltr">{event.day} Dec</bdi></time><span>{event.type === "Recommendation" ? <RecommendationLetterIcon size={15} /> : <DeadlineIcon size={15} />}<strong>{fa ? event.output[1] : event.output[0]}</strong><small>{event.program} · {fa ? riskFa[event.risk] : event.risk}</small></span></li>)}</ol>}</section>;
}

function ApplicationTimeline({ tasks, fa }: { tasks: ApplicationTask[]; fa: boolean }) {
  const grouped = Array.from(new Set(tasks.map((task) => task.program)));
  const dependencyIcon = { document: DocumentVaultIcon, recommender: RecommendationLetterIcon, portal: ApplicationStatusIcon, funding: EvidenceIcon };
  return <section className="manager-timeline-view"><header><span className="metadata">{fa ? "نمای ترتیبی قابل دسترس" : "Accessible ordered dependency view"}</span><h2>{fa ? "خط زمانی بر اساس درخواست" : "Timeline by application"}</h2><p>{fa ? "مرجانی فقط برای وابستگی‌ای استفاده می‌شود که واقعاً پیشرفت را مسدود کرده است." : "Coral is reserved for a dependency that truly blocks progress."}</p></header>{grouped.map((program) => <section key={program}><h3><bdi dir="auto">{program}</bdi></h3><ol>{tasks.filter((task) => task.program === program).map((task) => { const Icon = dependencyIcon[task.dependencyType]; return <li className={task.risk === "Blocking" ? "critical" : ""} key={task.id}><span><Icon size={17} /></span><div><small>{fa ? statusFa[task.status] : task.status} · {task.id}</small><strong>{task.output[fa ? 1 : 0]}</strong><p>{fa ? "وابستگی" : "Dependency"}: {task.dependency[fa ? 1 : 0]}</p></div><aside><TaskRisk risk={task.risk} fa={fa} /><bdi dir="ltr">{task.due}</bdi></aside></li>; })}</ol></section>)}</section>;
}

function ApplicationManager({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [view, setView] = useState<ManagerView>("Overview");
  const [tasks, setTasks] = useState(initialTasks);
  const [program, setProgram] = useState("All");
  const [owner, setOwner] = useState("All");
  const [risk, setRisk] = useState("All");
  const [status, setStatus] = useState("All");
  const [mobileStatus, setMobileStatus] = useState<ApplicationStatus>("Preparing");
  const filtered = tasks.filter((task) => (program === "All" || task.program === program) && (owner === "All" || task.owner[0] === owner) && (risk === "All" || task.risk === risk) && (status === "All" || task.status === status));
  const move = (id: string, next: ApplicationStatus) => setTasks((current) => current.map((task) => task.id === id ? { ...task, status: next } : task));
  return <ExecutionFrame locale={locale} module="applications"><section className="manager-header-strip"><div><small>{fa ? "دوره‌های انتخاب‌شده" : "Selected programs"}</small><strong>5</strong></div><div><small>{fa ? "نزدیک‌ترین مهلت" : "Nearest deadline"}</small><strong><bdi dir="ltr">15 Dec 2026</bdi></strong></div><div><small>{fa ? "در معرض خطر" : "Applications at risk"}</small><strong>{tasks.filter((task) => task.risk !== "On track").length}</strong></div><button className="btn primary" type="button" onClick={() => setView("Calendar")}><WarningIcon size={16} />{fa ? "حل تداخل مهلت" : "Resolve deadline conflict"}</button></section><div className="manager-view-switcher" role="group" aria-label={fa ? "نمای مدیریت درخواست" : "Application manager view"}>{managerViews.map((item) => <button type="button" aria-pressed={view === item} onClick={() => setView(item)} key={item}>{fa ? managerViewFa[item] : item}</button>)}</div><section className="manager-filters" aria-label={fa ? "فیلترهای مشترک" : "Shared filters"}><span className="metadata">{fa ? "فیلترهای همهٔ نماها" : "Filters across every view"}</span><label>{fa ? "دوره" : "Program"}<select value={program} onChange={(event) => setProgram(event.target.value)}><option value="All">{fa ? "همه" : "All"}</option>{Array.from(new Set(tasks.map((task) => task.program))).map((item) => <option key={item}>{item}</option>)}</select></label><label>{fa ? "مالک" : "Owner"}<select value={owner} onChange={(event) => setOwner(event.target.value)}><option value="All">{fa ? "همه" : "All"}</option>{Array.from(new Set(tasks.map((task) => task.owner[0]))).map((item) => <option value={item} key={item}>{item}</option>)}</select></label><label>{fa ? "ریسک" : "Risk"}<select value={risk} onChange={(event) => setRisk(event.target.value)}><option value="All">{fa ? "همه" : "All"}</option>{(["Blocking", "At risk", "On track"] as const).map((item) => <option value={item} key={item}>{fa ? riskFa[item] : item}</option>)}</select></label><label>{fa ? "وضعیت" : "Status"}<select value={status} onChange={(event) => setStatus(event.target.value)}><option value="All">{fa ? "همه" : "All"}</option>{applicationStatuses.map((item) => <option value={item} key={item}>{fa ? statusFa[item] : item}</option>)}</select></label><strong aria-live="polite">{fa ? `${filtered.length} کار` : `${filtered.length} tasks`}</strong></section>{view === "Overview" ? <ApplicationsOverview tasks={filtered} fa={fa} setView={setView} /> : view === "Board" ? <ApplicationBoard tasks={filtered} fa={fa} mobileStatus={mobileStatus} setMobileStatus={setMobileStatus} onMove={move} /> : view === "Calendar" ? <ApplicationCalendar tasks={filtered} fa={fa} /> : <ApplicationTimeline tasks={filtered} fa={fa} />}</ExecutionFrame>;
}

const dimensionLabels: Record<OfferDimension, readonly [string, string]> = { academic: ["Academic strength", "قدرت علمی"], financial: ["Financial feasibility", "امکان مالی"], career: ["Career relevance", "ارتباط شغلی"], city: ["City preference", "ترجیح شهر"] };
const criterionFa: Record<(typeof offerCriteria)[number], string> = { "Academic fit": "تناسب علمی", Curriculum: "برنامهٔ درسی", "Faculty fit": "تناسب با اعضای هیئت علمی", Tuition: "شهریه", Scholarship: "بورسیه", Stipend: "کمک‌هزینه", "Living cost estimate": "برآورد هزینهٔ زندگی", "Total exposure": "مواجههٔ مالی کل", City: "شهر", "Career relevance": "ارتباط شغلی", Conditions: "شرایط", "Acceptance deadline": "مهلت پذیرش", "Personal preference": "ترجیح شخصی" };
const offerNameFa: Record<string, string> = { "Politecnico Aurora": "پلی‌تکنیک آرورا", "Rhine Institute": "مؤسسهٔ راین", "University of Valdora": "دانشگاه والدورا", "North Sea University": "دانشگاه دریای شمال" };
const genericValueFa: Record<(typeof offerCriteria)[number], string> = { "Academic fit": "تناسب سطح درس قابل بررسی", Curriculum: "ترکیب داده، سامانه و تحلیل", "Faculty fit": "هم‌راستایی نمونه؛ نیازمند تأیید", Tuition: "مبلغ نمونه در جدول خام", Scholarship: "قاعده و قابلیت ترکیب نیازمند بررسی", Stipend: "کمک‌هزینهٔ نمونه؛ قطعی نیست", "Living cost estimate": "برآورد سالانهٔ نمونه", "Total exposure": "برآورد مواجههٔ مالی نمونه", City: "شهر دوره", "Career relevance": "ارتباط توصیفی با هدف شغلی", Conditions: "شرط‌های پذیرش باید جداگانه تأیید شوند", "Acceptance deadline": "مهلت نمونهٔ پذیرش", "Personal preference": "ترجیح تعیین‌شدهٔ متقاضی" };

function OfferComparison({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [selected, setSelected] = useState(offerRecords.map((offer) => offer.id));
  const [weights, setWeights] = useState(defaultOfferWeights);
  const [raw, setRaw] = useState(false);
  const [recent, setRecent] = useState<OfferDimension | null>(null);
  const recentTimer = useRef<number | null>(null);
  useEffect(() => () => { if (recentTimer.current !== null) window.clearTimeout(recentTimer.current); }, []);
  const active = offerRecords.filter((offer) => selected.includes(offer.id));
  const ranking = rankOffers(active, weights);
  const updateWeight = (dimension: OfferDimension, value: number) => { setWeights((current) => ({ ...current, [dimension]: value })); setRecent(dimension); if (recentTimer.current !== null) window.clearTimeout(recentTimer.current); recentTimer.current = window.setTimeout(() => setRecent(null), 700); };
  const toggleOffer = (id: string) => setSelected((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 4 ? [...current, id] : current);
  const value = (offer: (typeof offerRecords)[number], criterion: (typeof offerCriteria)[number]) => fa ? genericValueFa[criterion] : offer.values[criterion];
  return <ExecutionFrame locale={locale} module="offers"><section className="offer-decision-notice"><DecisionSupportIcon size={22} /><div><strong>{fa ? "تصمیم نهایی با سارا است" : "The final decision belongs to Sara"}</strong><p>{fa ? "رتبه‌بندی فقط بازتاب وزن‌های آشکار متقاضی است؛ امتیاز پذیرش یا توصیهٔ قطعی نیست." : "Ranking only reflects visible applicant-set weights; it is not an admission score or a final recommendation."}</p></div><span>{fa ? `${active.length} پذیرش مقایسه‌شده` : `${active.length} offers compared`}</span></section><section className="offer-controls"><header><div><span className="metadata">{fa ? "ترجیحات قابل تنظیم" : "Adjustable preferences"}</span><h2>{fa ? "وزن‌دهی شفاف" : "Transparent weighting"}</h2></div><div><button className="btn ghost" type="button" onClick={() => setWeights(defaultOfferWeights)}>{fa ? "بازنشانی" : "Reset"}</button><label><input type="checkbox" checked={raw} onChange={(event) => setRaw(event.target.checked)} />{fa ? "حالت دادهٔ خام بدون وزن" : "Unweighted raw-data mode"}</label></div></header><div>{(Object.keys(weights) as OfferDimension[]).map((dimension) => <label key={dimension}><span>{dimensionLabels[dimension][fa ? 1 : 0]}<span className="offer-weight-stepper"><button type="button" disabled={weights[dimension] === 0} aria-label={fa ? `کاهش ${dimensionLabels[dimension][1]}` : `Decrease ${dimensionLabels[dimension][0]}`} onClick={() => updateWeight(dimension, Math.max(0, weights[dimension] - 1))}>−</button><output>{weights[dimension]}</output><button type="button" disabled={weights[dimension] === 5} aria-label={fa ? `افزایش ${dimensionLabels[dimension][1]}` : `Increase ${dimensionLabels[dimension][0]}`} onClick={() => updateWeight(dimension, Math.min(5, weights[dimension] + 1))}>+</button></span></span><input type="range" min="0" max="5" step="1" value={weights[dimension]} onChange={(event) => updateWeight(dimension, Number(event.target.value))} aria-label={dimensionLabels[dimension][fa ? 1 : 0]} /></label>)}</div><p><ProvenanceIcon size={14} />{fa ? "فرمول آشکار: مقدار توصیفی هر بُعد (۱ تا ۵) × وزن متقاضی (۰ تا ۵)." : "Visible formula: each descriptive dimension value (1–5) × applicant weight (0–5)."}</p></section>{!raw ? <section className={`offer-ranking ${recent ? "reordering" : ""}`} aria-live="polite"><header><div><span className="metadata">{fa ? "ترتیب ترجیحی نمونه" : "Illustrative preference order"}</span><h2>{fa ? "رتبه‌بندی با وزن‌های فعلی" : "Ranking with current weights"}</h2></div>{recent ? <span><SortIcon size={15} />{fa ? `${dimensionLabels[recent][1]} ترتیب را به‌روزرسانی کرد` : `${dimensionLabels[recent][0]} updated the order`}</span> : null}</header><ol>{ranking.map((item, index) => <li key={item.offer.id}><b>{index + 1}</b><span><strong>{fa ? offerNameFa[item.offer.name] : item.offer.name}</strong><small>{fa ? "جمع ترجیح شفاف" : "Transparent preference total"}: {item.total}</small></span><em>{fa ? `علمی × ${weights.academic} · مالی × ${weights.financial} · شغلی × ${weights.career} · شهر × ${weights.city}` : `Academic ×${weights.academic} · financial ×${weights.financial} · career ×${weights.career} · city ×${weights.city}`}</em></li>)}</ol></section> : <div className="offer-raw-banner"><EvidenceIcon size={17} />{fa ? "حالت دادهٔ خام فعال است؛ رتبه‌بندی و جمع وزن‌ها پنهان شده‌اند." : "Raw-data mode is active; ranking and weighted totals are hidden."}</div>}<section className="offer-selection" aria-label={fa ? "انتخاب پذیرش‌ها" : "Offer selection"}>{offerRecords.map((offer) => <button type="button" aria-pressed={selected.includes(offer.id)} disabled={!selected.includes(offer.id) && selected.length >= 4} onClick={() => toggleOffer(offer.id)} key={offer.id}>{selected.includes(offer.id) ? <VerifiedIcon size={14} /> : <DecisionSupportIcon size={14} />}{fa ? offerNameFa[offer.name] : offer.name}</button>)}</section><div className="offer-table-scroll" tabIndex={0} aria-label={fa ? "جدول قابل پیمایش مقایسهٔ پذیرش" : "Scrollable offer comparison table"}><table className="offer-comparison-table"><caption className="sr-only">{fa ? "مقایسهٔ حداکثر چهار پذیرش" : "Compare up to four offers"}</caption><thead><tr><th scope="col">{fa ? "معیار" : "Criterion"}</th>{active.map((offer) => <th scope="col" key={offer.id}><strong>{fa ? offerNameFa[offer.name] : offer.name}</strong><small>{offer.location}</small><button type="button" onClick={() => toggleOffer(offer.id)}>{fa ? "حذف" : "Remove"}</button></th>)}</tr></thead><tbody>{offerCriteria.map((criterion) => <tr key={criterion}><th scope="row">{fa ? criterionFa[criterion] : criterion}</th>{active.map((offer) => <td key={offer.id}>{value(offer, criterion)}</td>)}</tr>)}</tbody></table></div><section className="offer-mobile-list">{active.map((offer, index) => <details open={index === 0} key={offer.id}><summary><span><strong>{fa ? offerNameFa[offer.name] : offer.name}</strong><small>{raw ? (fa ? "دادهٔ خام" : "Raw data") : fa ? `رتبهٔ ترجیحی ${ranking.findIndex((item) => item.offer.id === offer.id) + 1}` : `Preference rank ${ranking.findIndex((item) => item.offer.id === offer.id) + 1}`}</small></span><ChevronInlineEndIcon size={16} /></summary><div>{offerCriteria.map((criterion) => <article key={criterion}><small>{fa ? criterionFa[criterion] : criterion}</small><strong>{value(offer, criterion)}</strong></article>)}</div></details>)}</section></ExecutionFrame>;
}

type DiffState = "Added" | "Changed" | "Removed" | "Unchanged";
const diffStateFa: Record<DiffState, string> = { Added: "افزوده", Changed: "تغییرکرده", Removed: "حذف‌شده", Unchanged: "بدون تغییر" };
const reapplicationSections = [
  ["Profile", "پروفایل", [["Academic direction", "هدف علمی", "Generic Data Science", "علوم دادهٔ عمومی", "Data systems + responsible ML", "سامانه‌های داده + یادگیری مسئولانه", "Changed"], ["IELTS evidence", "مدرک آیلتس", "6.5", "۶٫۵", "7.0", "۷٫۰", "Changed"]]],
  ["Evidence", "شواهد", [["Course-level evidence", "شواهد سطح درس", "3 linked records", "۳ رکورد متصل", "8 verified records", "۸ رکورد تأییدشده", "Added"], ["Unsupported leadership claim", "ادعای رهبری بدون شاهد", "Used in one draft", "در یک پیش‌نویس استفاده شد", "Excluded pending evidence", "تا زمان شاهد حذف شد", "Removed"]]],
  ["Documents", "مدارک", [["Course descriptions", "شرح درس‌ها", "Missing", "ناقص", "Translated and linked", "ترجمه و متصل‌شده", "Added"], ["Official transcript", "ریز‌نمرات رسمی", "Verified", "تأییدشده", "Verified", "تأییدشده", "Unchanged"]]],
  ["Portfolio", "سبد دوره‌ها", [["Country concentration", "تمرکز کشوری", "4 of 5 in one country", "۴ از ۵ در یک کشور", "3 countries represented", "۳ کشور در سبد", "Changed"], ["Funding dependency", "وابستگی مالی", "Reviewed after shortlist", "پس از فهرست بررسی شد", "Reviewed during discovery", "هم‌زمان با جست‌وجو بررسی شد", "Changed"]]],
  ["Timeline", "خط زمانی", [["Document lead time", "زمان آماده‌سازی مدارک", "18 days", "۱۸ روز", "54 days", "۵۴ روز", "Changed"], ["Recommender briefing", "بستهٔ توصیه‌کننده", "After request", "پس از درخواست", "Before approval", "پیش از تأیید", "Changed"]]],
] as const;

function DiffToken({ state, fa }: { state: DiffState; fa: boolean }) {
  const Icon = state === "Added" ? VerifiedIcon : state === "Removed" ? MissingEvidenceIcon : state === "Changed" ? WarningIcon : EvidenceIcon;
  return <span className={`diff-token ${state.toLowerCase()}`}><Icon size={14} />{fa ? diffStateFa[state] : state}</span>;
}

function Reapplication({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [layout, setLayout] = useState<"Side by side" | "Inline">("Side by side");
  return <ExecutionFrame locale={locale} module="reapplication"><section className="reapplication-evidence-note"><WarningIcon size={20} /><div><strong>{fa ? "علت قبلی را اختراع نکنید" : "Do not invent a prior rejection reason"}</strong><p>{fa ? "اعلان مستقیم پورتال فقط «ظرفیت تکمیل شد» را ثبت کرده است. ارتباط زمان‌بندی، سبد یا مدارک با نتیجه، فرضیه است نه واقعیت." : "The direct portal notice only records “capacity filled.” Any connection between timing, portfolio, documents, and the outcome is a hypothesis—not a fact."}</p></div><span>{fa ? "شاهد مستقیم + فرضیه‌های جدا" : "Direct evidence + separate hypotheses"}</span></section><section className="reapplication-cycle-summary"><div><small>{fa ? "چرخهٔ قبلی" : "Prior cycle"}</small><strong><bdi dir="ltr">2026</bdi></strong><span>{fa ? "۳ درخواست · تصمیم ثبت‌شده" : "3 applications · decisions recorded"}</span></div><CompareArrow /><div><small>{fa ? "چرخهٔ جاری" : "Current cycle"}</small><strong><bdi dir="ltr">2027</bdi></strong><span>{fa ? "۵ درخواست · در حال آماده‌سازی" : "5 applications · preparing"}</span></div><label><span>{fa ? "چیدمان تفاوت" : "Diff layout"}</span><select value={layout} onChange={(event) => setLayout(event.target.value as "Side by side" | "Inline")}><option value="Side by side">{fa ? "کنار هم" : "Side by side"}</option><option value="Inline">{fa ? "درون‌خطی" : "Inline"}</option></select></label></section><section className={`reapplication-diff ${layout === "Inline" ? "inline" : "side-by-side"}`}>{reapplicationSections.map((section) => <article key={section[0]}><header><span className="metadata">{fa ? section[1] : section[0]}</span><h2>{fa ? `تغییرات ${section[1]}` : `${section[0]} changes`}</h2></header><div>{section[2].map((row) => <section key={row[0]}><div className="diff-row-title"><strong>{fa ? row[1] : row[0]}</strong><DiffToken state={row[6] as DiffState} fa={fa} /></div><div className="diff-values"><div><small>{fa ? "۲۰۲۶ · قبل" : "2026 · before"}</small><span>{fa ? row[3] : row[2]}</span></div><div><small>{fa ? "۲۰۲۷ · اکنون" : "2027 · now"}</small><span>{fa ? row[5] : row[4]}</span></div></div></section>)}</div></article>)}</section><section className="reapplication-hypotheses"><header><span className="status preview">{fa ? "فرضیه · نه توضیح قطعی" : "Hypotheses · not explanations"}</span><h2>{fa ? "چه چیزی در این چرخه آزمایش می‌شود" : "What this cycle is testing"}</h2></header><ol><li><WarningIcon size={16} /><span><strong>{fa ? "فرضیهٔ زمان‌بندی" : "Timing hypothesis"}</strong><p>{fa ? "آماده‌سازی زودتر مدارک ممکن است فرصت رفع نقص را بیشتر کند؛ علت تصمیم قبلی معلوم نیست." : "Earlier document preparation may create more correction time; it is not a known cause of the prior decision."}</p></span></li><li><EvidenceIcon size={16} /><span><strong>{fa ? "فرضیهٔ سبد" : "Portfolio hypothesis"}</strong><p>{fa ? "تنوع بیشتر کشور و هزینه، شکنندگی برنامه را کاهش می‌دهد؛ نتیجهٔ پذیرش را تضمین نمی‌کند." : "More country and cost diversity reduces plan fragility; it does not guarantee an admission outcome."}</p></span></li></ol></section></ExecutionFrame>;
}

function CompareArrow() {
  return <span className="reapplication-arrow" aria-hidden="true"><ChevronInlineEndIcon size={18} /></span>;
}

export function ApplicationExecution({ locale, module }: { locale: Locale; module: ExecutionModule }) {
  if (module === "applications") return <ApplicationManager locale={locale} />;
  if (module === "offers") return <OfferComparison locale={locale} />;
  return <Reapplication locale={locale} />;
}
