"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { Locale } from "@/lib/i18n";
import {
  ApplicationStatusIcon,
  CalendarIcon,
  ChevronInlineEndIcon,
  CloseIcon,
  CompareIcon,
  DeadlineIcon,
  DocumentMatrixIcon,
  DocumentVaultIcon,
  EvidenceIcon,
  FinalAuditIcon,
  HumanReviewIcon,
  MissingEvidenceIcon,
  NarrativeIcon,
  ProvenanceIcon,
  RecommendationLetterIcon,
  ResearchProposalIcon,
  SearchIcon,
  SortIcon,
  UploadIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";

export type StudioModule =
  | "evidence-vault"
  | "document-matrix"
  | "cv-studio"
  | "narrative"
  | "statement"
  | "recommendations"
  | "research-proposal"
  | "final-audit";

const studioNav = [
  ["evidence-vault", "Evidence", "شواهد", DocumentVaultIcon],
  ["document-matrix", "Documents", "مدارک", DocumentMatrixIcon],
  ["cv-studio", "CV", "رزومه", ApplicationStatusIcon],
  ["narrative", "Narrative", "روایت", NarrativeIcon],
  ["statement", "Statement", "انگیزه‌نامه", NarrativeIcon],
  ["recommendations", "Recommendations", "توصیه‌نامه‌ها", RecommendationLetterIcon],
  ["research-proposal", "Proposal", "پروپوزال", ResearchProposalIcon],
  ["final-audit", "Final audit", "بازبینی نهایی", FinalAuditIcon],
] as const;

const moduleCopy: Record<StudioModule, readonly [string, string, string, string]> = {
  "evidence-vault": [
    "Evidence vault",
    "گنجینهٔ شواهد",
    "Reusable documents with verification, translation, and provenance kept visible.",
    "مدارک قابل استفادهٔ مجدد با وضعیت تأیید، ترجمه و منشأ روشن.",
  ],
  "document-matrix": [
    "Master document matrix",
    "ماتریس اصلی مدارک",
    "One requirement language across every selected program.",
    "یک زبان مشترک برای الزامات همهٔ دوره‌های انتخاب‌شده.",
  ],
  "cv-studio": [
    "CV studio",
    "استودیوی رزومه",
    "Applicant-controlled versions grounded in verified evidence.",
    "نسخه‌های تحت کنترل متقاضی و متکی به شواهد تأییدشده.",
  ],
  narrative: [
    "Narrative and claim bank",
    "بانک روایت و ادعا",
    "Themes, stories, and claims stay separate until evidence connects them.",
    "درون‌مایه، داستان و ادعا تا زمان اتصال شواهد از هم جدا می‌مانند.",
  ],
  statement: [
    "Statement workspace",
    "فضای نگارش انگیزه‌نامه",
    "A writing surface where requirements and evidence support—never replace—applicant authorship.",
    "فضای نگارشی که شرایط و شواهد از نویسندگی متقاضی پشتیبانی می‌کنند، نه اینکه جای آن را بگیرند.",
  ],
  recommendations: [
    "Recommendation orchestration",
    "مدیریت توصیه‌نامه‌ها",
    "Briefing packs, deadlines, and reminders with explicit applicant approval.",
    "بسته‌های اطلاعاتی، مهلت‌ها و یادآوری‌ها با تأیید صریح متقاضی.",
  ],
  "research-proposal": [
    "Research proposal studio",
    "استودیوی پروپوزال پژوهشی",
    "A structured outline with incomplete citations and alignment uncertainty exposed.",
    "طرحی ساختاریافته با نمایش منابع ناقص و ابهام هم‌راستایی.",
  ],
  "final-audit": [
    "Final application audit",
    "بازبینی نهایی درخواست",
    "Blocking, important, and advisory findings before applicant-controlled submission.",
    "یافته‌های مسدودکننده، مهم و پیشنهادی پیش از ارسال تحت کنترل متقاضی.",
  ],
};

const focusableSelector =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

function useStudioDialog({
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
    containerRef.current
      ?.querySelectorAll<HTMLElement>(focusableSelector)[0]
      ?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        restoreRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const items = Array.from(
        containerRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      );
      const first = items[0];
      const last = items.at(-1);
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [close, containerRef, open, restoreRef]);
}

function StudioFrame({
  locale,
  module,
  children,
}: {
  locale: Locale;
  module: StudioModule;
  children: React.ReactNode;
}) {
  const fa = locale === "fa";
  const router = useRouter();
  const copy = moduleCopy[module];
  const programSpecific = !["evidence-vault", "document-matrix"].includes(module);
  return (
    <div className="studio-page" data-data-mode="illustrative-demo">
      <header className="studio-page-header">
        <div>
          <span className="status">{fa ? "گردش کار محلی نمونه" : "Illustrative local workflow"}</span>
          <h1>{copy[fa ? 1 : 0]}</h1>
          <p>{copy[fa ? 3 : 2]}</p>
        </div>
        {programSpecific ? (
          <div className="studio-program-context">
            <small>{fa ? "زمینهٔ دوره" : "Program context"}</small>
            <strong>{fa ? "پلی‌تکنیک آرورا · علوم داده" : "Politecnico Aurora · Data Science"}</strong>
            <span>{fa ? "مهلت نمونه · ۱۵ ژانویهٔ ۲۰۲۷" : "Illustrative deadline · 15 Jan 2027"}</span>
          </div>
        ) : null}
      </header>
      <nav className="studio-local-nav" aria-label={fa ? "بخش‌های استودیو" : "Studio sections"}>
        {studioNav.map(([slug, en, persian, Icon]) => (
          <Link href={`/${locale}/demo/${slug}`} aria-current={module === slug ? "page" : undefined} key={slug}>
            <Icon size={17} />
            <span>{fa ? persian : en}</span>
          </Link>
        ))}
      </nav>
      <label className="studio-section-switcher">
        <span>{fa ? "بخش استودیو" : "Studio section"}</span>
        <select value={module} onChange={(event) => router.push(`/${locale}/demo/${event.target.value}`)}>
          {studioNav.map(([slug, en, persian]) => <option value={slug} key={slug}>{fa ? persian : en}</option>)}
        </select>
      </label>
      {children}
    </div>
  );
}

type VaultStatus = "Verified" | "Needs action" | "Expiring" | "Missing";
type VaultDocument = {
  id: string;
  title: readonly [string, string];
  type: string;
  date: string;
  status: VaultStatus;
  translation: "Original" | "Translated" | "Translation required";
  reuse: number;
};

const initialDocuments: VaultDocument[] = [
  { id: "DOC-01", title: ["Official transcript", "ریز‌نمرات رسمی"], type: "Academic", date: "04 Jul 2026", status: "Verified", translation: "Translated", reuse: 4 },
  { id: "DOC-02", title: ["Degree certificate", "گواهی دانشنامه"], type: "Academic", date: "02 Jul 2026", status: "Verified", translation: "Translated", reuse: 4 },
  { id: "DOC-03", title: ["IELTS certificate", "گواهی آیلتس"], type: "Language", date: "28 Jun 2026", status: "Expiring", translation: "Original", reuse: 3 },
  { id: "DOC-04", title: ["Algorithms course description", "شرح درس الگوریتم‌ها"], type: "Course", date: "—", status: "Missing", translation: "Translation required", reuse: 2 },
  { id: "DOC-05", title: ["Internship certificate", "گواهی کارآموزی"], type: "Experience", date: "24 Jun 2026", status: "Needs action", translation: "Translation required", reuse: 2 },
  { id: "DOC-06", title: ["Passport identity page", "صفحهٔ هویتی گذرنامه"], type: "Identity", date: "18 Jun 2026", status: "Verified", translation: "Original", reuse: 4 },
  { id: "DOC-07", title: ["Grading scale letter", "نامهٔ مقیاس نمره‌دهی"], type: "Academic", date: "12 Jun 2026", status: "Needs action", translation: "Translated", reuse: 1 },
];

const vaultStatusFa: Record<VaultStatus, string> = {
  Verified: "تأییدشده",
  "Needs action": "نیازمند اقدام",
  Expiring: "در حال انقضا",
  Missing: "ناقص",
};
const translationFa: Record<VaultDocument["translation"], string> = {
  Original: "نسخهٔ اصلی",
  Translated: "ترجمه‌شده",
  "Translation required": "نیازمند ترجمه",
};
const vaultTypeFa: Record<string, string> = {
  Academic: "تحصیلی",
  Language: "زبان",
  Course: "درس",
  Experience: "تجربه",
  Identity: "هویتی",
};

function VaultStatusMark({ status, fa }: { status: VaultStatus; fa: boolean }) {
  const Icon = status === "Verified" ? VerifiedIcon : status === "Missing" ? MissingEvidenceIcon : WarningIcon;
  return <span className={`studio-state ${status.toLowerCase().replace(" ", "-")}`}><Icon size={15} />{fa ? vaultStatusFa[status] : status}</span>;
}

function EvidenceVault({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [documents, setDocuments] = useState(initialDocuments);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [status, setStatus] = useState("All");
  const [reuse, setReuse] = useState("All");
  const [sort, setSort] = useState("date");
  const [preview, setPreview] = useState<string | null>(null);
  const [uploaded, setUploaded] = useState<string | null>(null);
  const summary = (["Verified", "Needs action", "Expiring", "Missing"] as VaultStatus[]).map((item) => ({ item, count: documents.filter((document) => document.status === item).length }));
  const results = useMemo(() => documents.filter((document) => {
    const title = document.title[fa ? 1 : 0].toLowerCase();
    return title.includes(search.toLowerCase()) && (type === "All" || document.type === type) && (status === "All" || document.status === status) && (reuse === "All" || (reuse === "3+" ? document.reuse >= 3 : document.reuse < 3));
  }).sort((first, second) => sort === "reuse" ? second.reuse - first.reuse : first.id.localeCompare(second.id)), [documents, fa, reuse, search, sort, status, type]);
  const markReviewed = (id: string) => setDocuments((current) => current.map((document) => document.id === id ? { ...document, status: "Verified" as const } : document));
  return (
    <StudioFrame locale={locale} module="evidence-vault">
      <section className="vault-summary" aria-label={fa ? "خلاصهٔ وضعیت مدارک" : "Document status summary"}>
        {summary.map(({ item, count }) => <div key={item}><VaultStatusMark status={item} fa={fa} /><strong>{count}</strong><small>{fa ? "رکورد نمونه" : "illustrative records"}</small></div>)}
      </section>
      <section className="vault-upload-zone">
        <UploadIcon size={24} />
        <div><span className="metadata">{fa ? "شبیه‌سازی محلی بارگذاری" : "Local upload simulation"}</span><strong>{uploaded ? (fa ? `انتخاب شد: ${uploaded}` : `Selected: ${uploaded}`) : (fa ? "یک فایل نمایشی انتخاب کنید" : "Choose an illustrative file")}</strong><small>{fa ? "فایل به سرور ارسال نمی‌شود و با تازه‌سازی حذف می‌شود." : "Nothing is sent to a server; the selection clears on refresh."}</small></div>
        <label className="btn secondary"><UploadIcon size={16} />{fa ? "انتخاب فایل" : "Choose file"}<input type="file" onChange={(event) => setUploaded(event.target.files?.[0]?.name ?? null)} /></label>
      </section>
      <section className="vault-list-section">
        <div className="vault-toolbar">
          <label className="vault-search"><SearchIcon size={16} /><span className="sr-only">{fa ? "جست‌وجوی مدارک" : "Search documents"}</span><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder={fa ? "جست‌وجوی مدارک" : "Search documents"} /></label>
          <label><span>{fa ? "نوع" : "Type"}</span><select value={type} onChange={(event) => setType(event.target.value)}><option value="All">{fa ? "همه" : "All"}</option>{["Academic", "Language", "Course", "Experience", "Identity"].map((item) => <option value={item} key={item}>{fa ? vaultTypeFa[item] : item}</option>)}</select></label>
          <label><span>{fa ? "وضعیت" : "Status"}</span><select value={status} onChange={(event) => setStatus(event.target.value)}><option value="All">{fa ? "همه" : "All"}</option>{(["Verified", "Needs action", "Expiring", "Missing"] as const).map((item) => <option value={item} key={item}>{fa ? vaultStatusFa[item] : item}</option>)}</select></label>
          <label><span>{fa ? "استفاده در دوره" : "Program reuse"}</span><select value={reuse} onChange={(event) => setReuse(event.target.value)}><option value="All">{fa ? "همه" : "All"}</option><option value="3+">{fa ? "۳ یا بیشتر" : "3+ programs"}</option><option value="under3">{fa ? "کمتر از ۳" : "Under 3"}</option></select></label>
          <label><SortIcon size={15} /><span>{fa ? "مرتب‌سازی" : "Sort"}</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="date">{fa ? "تاریخ" : "Date"}</option><option value="reuse">{fa ? "استفادهٔ مجدد" : "Reuse"}</option></select></label>
        </div>
        <div className="vault-table-wrap">
          <table className="vault-table">
            <caption className="sr-only">{fa ? "فهرست متراکم مدارک نمونه" : "Dense list of illustrative documents"}</caption>
            <thead><tr>{(fa ? ["مدرک", "نوع", "تاریخ", "تأیید", "ترجمه", "استفاده", "اقدام"] : ["Document", "Type", "Date", "Verification", "Translation", "Reuse", "Actions"]).map((label) => <th scope="col" key={label}>{label}</th>)}</tr></thead>
            <tbody>{results.map((document) => <tr key={document.id}><th scope="row"><DocumentVaultIcon size={18} /><span><strong>{document.title[fa ? 1 : 0]}</strong><small>{document.id}</small></span></th><td>{fa ? vaultTypeFa[document.type] : document.type}</td><td><bdi dir="ltr">{document.date}</bdi></td><td><VaultStatusMark status={document.status} fa={fa} /></td><td>{fa ? translationFa[document.translation] : document.translation}</td><td>{fa ? `${document.reuse} دوره` : `${document.reuse} programs`}</td><td><div className="vault-row-actions"><button type="button" onClick={() => setPreview(preview === document.id ? null : document.id)}>{preview === document.id ? (fa ? "بستن" : "Close") : fa ? "پیش‌نمایش" : "Preview"}</button>{document.status !== "Verified" ? <button type="button" onClick={() => markReviewed(document.id)}>{fa ? "ثبت بررسی" : "Mark reviewed"}</button> : null}</div>{preview === document.id ? <div className="vault-row-preview"><ProvenanceIcon size={16} /><span><strong>{fa ? "پیش‌نمایش محلی نمونه" : "Illustrative local preview"}</strong><small>{fa ? "این رکورد هیچ فایل واقعی یا وضعیت زنده‌ای ندارد." : "This record has no real file or live backend state."}</small></span></div> : null}</td></tr>)}</tbody>
          </table>
        </div>
        {!results.length ? <div className="studio-empty"><SearchIcon size={24} /><strong>{fa ? "مدرکی با این فیلترها پیدا نشد" : "No documents match these filters"}</strong><button className="btn secondary" type="button" onClick={() => { setSearch(""); setType("All"); setStatus("All"); setReuse("All"); }}>{fa ? "پاک‌کردن فیلترها" : "Clear filters"}</button></div> : null}
      </section>
    </StudioFrame>
  );
}

type MatrixState = "Required" | "Optional" | "Accepted" | "Missing" | "Translation" | "Certification";
const matrixStates: MatrixState[] = ["Required", "Optional", "Accepted", "Missing", "Translation", "Certification"];
const matrixStateFa: Record<MatrixState, string> = { Required: "الزامی", Optional: "اختیاری", Accepted: "پذیرفته", Missing: "ناقص", Translation: "ترجمه", Certification: "گواهی رسمی" };
const matrixDocuments = [
  ["Official transcript", "ریز‌نمرات رسمی"],
  ["Degree certificate", "گواهی دانشنامه"],
  ["Language certificate", "گواهی زبان"],
  ["Course descriptions", "شرح درس‌ها"],
  ["Grading scale", "مقیاس نمره‌دهی"],
  ["Passport copy", "کپی گذرنامه"],
] as const;
const matrixPrograms = ["Politecnico Aurora", "Rhine Institute", "University of Valdora", "North Sea University"];
const matrixCell = (row: number, column: number): MatrixState => matrixStates[(row * 2 + column) % matrixStates.length];

function MatrixMark({ state, fa }: { state: MatrixState; fa: boolean }) {
  const Icon = state === "Accepted" ? VerifiedIcon : state === "Missing" ? MissingEvidenceIcon : state === "Optional" ? EvidenceIcon : WarningIcon;
  return <span className={`matrix-mark ${state.toLowerCase()}`} title={fa ? matrixStateFa[state] : state}><Icon size={15} /><b>{fa ? matrixStateFa[state] : state}</b></span>;
}

function DocumentMatrix({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  return (
    <StudioFrame locale={locale} module="document-matrix">
      <section className="matrix-legend" aria-label={fa ? "راهنمای وضعیت ماتریس" : "Matrix status legend"}><span className="metadata">{fa ? "راهنما" : "Legend"}</span>{matrixStates.map((state) => <MatrixMark state={state} fa={fa} key={state} />)}</section>
      <section className="document-matrix-desktop">
        <div className="document-matrix-scroll" tabIndex={0} aria-label={fa ? "ماتریس قابل پیمایش مدارک" : "Scrollable document matrix"}>
          <table><caption className="sr-only">{fa ? "الزامات مدارک بر اساس دوره" : "Document requirements by selected program"}</caption><thead><tr><th scope="col">{fa ? "مدرک" : "Document"}</th>{matrixPrograms.map((program) => <th scope="col" key={program}>{program}<small>{fa ? "دورهٔ انتخاب‌شده" : "Selected program"}</small></th>)}</tr></thead><tbody>{matrixDocuments.map((document, row) => <tr key={document[0]}><th scope="row"><DocumentVaultIcon size={17} />{document[fa ? 1 : 0]}</th>{matrixPrograms.map((program, column) => <td key={program}><MatrixMark state={matrixCell(row, column)} fa={fa} /></td>)}</tr>)}</tbody></table>
        </div>
      </section>
      <section className="document-matrix-mobile" aria-label={fa ? "مدارک به تفکیک دوره" : "Documents program by program"}>
        {matrixPrograms.map((program, column) => <details key={program} open={column === 0}><summary><span><strong>{program}</strong><small>{fa ? "۶ مدرک نمونه" : "6 illustrative documents"}</small></span><ChevronInlineEndIcon size={16} /></summary><div>{matrixDocuments.map((document, row) => <article key={document[0]}><span><DocumentVaultIcon size={16} />{document[fa ? 1 : 0]}</span><MatrixMark state={matrixCell(row, column)} fa={fa} /></article>)}</div></details>)}
      </section>
      <p className="studio-local-note"><ProvenanceIcon size={16} />{fa ? "وضعیت‌ها نمونه‌اند و پیش از اقدام باید در پورتال رسمی هر دوره تأیید شوند." : "States are illustrative and require verification in each program’s official portal before action."}</p>
    </StudioFrame>
  );
}

const cvVersions = [
  ["Academic core", "هستهٔ علمی", "Research master’s", "کارشناسی ارشد پژوهشی"],
  ["Data Science", "علوم داده", "Politecnico Aurora", "پلی‌تکنیک آرورا"],
  ["AI research", "پژوهش هوش مصنوعی", "Supervisor outreach", "مکاتبه با استاد"],
] as const;

function CvStudio({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [version, setVersion] = useState(1);
  const [compare, setCompare] = useState(false);
  return (
    <StudioFrame locale={locale} module="cv-studio">
      <div className="cv-studio-layout">
        <aside className="cv-version-list"><header><span className="metadata">{fa ? "نسخه‌ها" : "Versions"}</span><h2>{fa ? "هدف رزومه" : "CV purpose"}</h2></header>{cvVersions.map((item, index) => <button type="button" aria-pressed={version === index} onClick={() => setVersion(index)} key={item[0]}><ApplicationStatusIcon size={17} /><span><strong>{item[fa ? 1 : 0]}</strong><small>{item[fa ? 3 : 2]}</small></span></button>)}<p><ProvenanceIcon size={15} />{fa ? "متقاضی نویسندهٔ نهایی است؛ پیشنهادها فقط تغییرات قابل بررسی‌اند." : "The applicant remains final author; suggestions are reviewable changes only."}</p></aside>
        <section className="cv-preview-shell"><header><div><span className="status">{fa ? `نسخهٔ ${version + 1}` : `Version ${version + 1}`}</span><strong>{cvVersions[version][fa ? 1 : 0]}</strong></div><button className="btn secondary" type="button" aria-pressed={compare} onClick={() => setCompare((current) => !current)}><CompareIcon size={16} />{compare ? (fa ? "نمایش نسخهٔ جاری" : "Show current") : fa ? "مقایسهٔ تغییرات" : "Compare changes"}</button></header><article className="cv-paper" aria-label={fa ? "پیش‌نمایش رزومهٔ علمی" : "Academic CV preview"}><header><h2>{fa ? "سارا محمدی" : "Sara Mohammadi"}</h2><p>{fa ? "مهندسی کامپیوتر · داده و یادگیری ماشین" : "Computer Engineering · Data and machine learning"}</p></header><section><h3>{fa ? "تحصیلات" : "Education"}</h3><strong>{fa ? "کارشناسی مهندسی کامپیوتر" : "BSc Computer Engineering"}</strong><p>{fa ? "پروژهٔ پایانی: ارزیابی مدل‌های طبقه‌بندی برای داده‌های نامتوازن" : "Thesis: Evaluating classification models for imbalanced datasets"}</p></section><section><h3>{fa ? "تجربهٔ پژوهشی" : "Research experience"}</h3><strong>{fa ? "دستیار پژوهشی · آزمایشگاه سامانه‌های هوشمند" : "Research assistant · Intelligent Systems Lab"}</strong><p>{compare ? <><del>{fa ? "بهبود مدل پیش‌بینی" : "Improved a prediction model"}</del> <mark>{fa ? "مقایسهٔ سه مدل با ارزیابی بازتولیدپذیر روی ۱۲هزار رکورد" : "Compared three models through reproducible evaluation on 12,000 records"}</mark></> : (fa ? "مقایسهٔ سه مدل با ارزیابی بازتولیدپذیر روی ۱۲هزار رکورد" : "Compared three models through reproducible evaluation on 12,000 records")}</p></section><section><h3>{fa ? "پروژه‌ها" : "Projects"}</h3><strong>{fa ? "سامانهٔ تحلیل ریزش مشتری" : "Customer churn analysis system"}</strong><p>{fa ? "پایتون، scikit-learn، طراحی آزمایش و مستندسازی" : "Python, scikit-learn, experiment design, and documentation"}</p></section><section><h3>{fa ? "مهارت‌ها" : "Skills"}</h3><p>Python · SQL · Machine learning · Statistics · Git</p></section></article></section>
        <aside className="cv-evidence-rail"><section><header><EvidenceIcon size={18} /><strong>{fa ? "شواهد استفاده‌شده" : "Evidence used"}</strong></header>{[fa ? "ریز‌نمرات رسمی" : "Official transcript", fa ? "گزارش پروژهٔ نهایی" : "Thesis report", fa ? "گواهی کارآموزی" : "Internship certificate"].map((item) => <span key={item}><VerifiedIcon size={14} />{item}</span>)}</section><section className="cv-warning"><header><WarningIcon size={18} /><strong>{fa ? "ادعای بدون پشتیبان" : "Unsupported claim"}</strong></header><p>{fa ? "«رهبری تیم» هنوز به نقش یا خروجی تأییدشده متصل نیست و در نسخهٔ جاری استفاده نشده است." : "“Team leadership” is not yet linked to a verified role or output and is excluded from the current version."}</p></section><section><span className="metadata">{fa ? "فرادادهٔ نسخه" : "Version metadata"}</span><dl><div><dt>{fa ? "مالک" : "Owner"}</dt><dd>{fa ? "سارا" : "Sara"}</dd></div><div><dt>{fa ? "بازبینی" : "Review"}</dt><dd>{fa ? "نمونه · ۱۴ ژوئیه" : "Illustrative · 14 Jul"}</dd></div><div><dt>{fa ? "منشأ" : "Provenance"}</dt><dd>{fa ? "نوشتهٔ متقاضی + پیشنهادهای پذیرفته‌شده" : "Applicant-authored + accepted suggestions"}</dd></div></dl></section></aside>
      </div>
    </StudioFrame>
  );
}

function NarrativeBank({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const claims = [
    { claim: ["Built reproducible model evaluations", "ارزیابی بازتولیدپذیر مدل‌ها را اجرا کردم"], evidence: ["Thesis report · §4", "گزارش پایان‌نامه · بخش ۴"], programs: 3, verified: true, warning: false },
    { claim: ["Connected statistics to product decisions", "آمار را به تصمیم‌های محصول متصل کردم"], evidence: ["Internship review", "گزارش کارآموزی"], programs: 2, verified: true, warning: true },
    { claim: ["Led a multidisciplinary team", "یک تیم چندرشته‌ای را رهبری کردم"], evidence: ["No linked evidence", "بدون مدرک متصل"], programs: 0, verified: false, warning: true },
  ];
  return (
    <StudioFrame locale={locale} module="narrative">
      <div className="narrative-architecture"><section><span className="metadata">{fa ? "درون‌مایه‌ها" : "Themes"}</span><h2>{fa ? "سه محور، نه سه ادعا" : "Three directions, not claims"}</h2><div>{[fa ? "دقت تحلیلی" : "Analytical rigor", fa ? "یادگیری میان‌رشته‌ای" : "Cross-disciplinary learning", fa ? "اثر قابل سنجش" : "Measurable impact"].map((theme, index) => <span key={theme}><b>{String(index + 1).padStart(2, "0")}</b>{theme}</span>)}</div></section><section><span className="metadata">{fa ? "داستان‌های قابل استفادهٔ مجدد" : "Reusable stories"}</span><h2>{fa ? "جزئیات فقط هنگام نیاز" : "Detail on demand"}</h2>{[["When the baseline failed", "وقتی مدل پایه شکست خورد", "Analytical rigor", "دقت تحلیلی", "Thesis experiment log", "دفتر آزمایش پایان‌نامه", 3], ["From analysis to product choice", "از تحلیل تا انتخاب محصول", "Measurable impact", "اثر قابل سنجش", "Internship review", "گزارش کارآموزی", 2]].map((story) => <details key={String(story[0])}><summary><span><strong>{story[fa ? 1 : 0]}</strong><small>{fa ? story[3] : story[2]} · {fa ? story[5] : story[4]} · {fa ? `${story[6]} استفاده` : `${story[6]} uses`}</small></span><ChevronInlineEndIcon size={16} /></summary><p>{fa ? "موقعیت، انتخاب متقاضی، نتیجه و آموخته‌ها جدا می‌مانند تا بازنویسی برای هر دوره اصالت داستان را تغییر ندهد." : "Situation, applicant choice, result, and learning stay separate so program tailoring does not change the story’s truth."}</p></details>)}</section></div>
      <section className="claim-bank"><header><div><span className="metadata">{fa ? "ادعاهای متکی به شواهد" : "Evidence-backed claims"}</span><h2>{fa ? "بانک ادعا" : "Claim bank"}</h2></div><span className="status">{fa ? "نویسندگی نهایی با متقاضی" : "Applicant retains final authorship"}</span></header><div className="claim-table" role="table" aria-label={fa ? "ادعاها و شواهد" : "Claims and evidence"}><div role="row" className="claim-table-head">{(fa ? ["ادعا", "شاهد", "دوره‌ها", "وضعیت", "سازگاری"] : ["Claim", "Linked evidence", "Programs", "Verification", "Consistency"]).map((item) => <span role="columnheader" key={item}>{item}</span>)}</div>{claims.map((claim) => <article role="row" className={!claim.verified ? "unsupported" : ""} key={claim.claim[0]}><strong role="cell">{claim.claim[fa ? 1 : 0]}</strong><span role="cell">{claim.verified ? <EvidenceIcon size={15} /> : <MissingEvidenceIcon size={15} />}{claim.evidence[fa ? 1 : 0]}</span><span role="cell">{fa ? `${claim.programs} دوره` : `${claim.programs} programs`}</span><span role="cell">{claim.verified ? <><VerifiedIcon size={15} />{fa ? "تأییدشده" : "Verified"}</> : <><MissingEvidenceIcon size={15} />{fa ? "بدون پشتیبان" : "Unsupported"}</>}</span><span role="cell" className={claim.warning ? "warning" : ""}>{claim.warning ? <><WarningIcon size={15} />{fa ? (claim.verified ? "عبارت میان نسخه‌ها یکسان نیست" : "تا اتصال مدرک استفاده نکنید") : (claim.verified ? "Wording differs across versions" : "Do not use until evidence is linked")}</> : <><VerifiedIcon size={15} />{fa ? "سازگار" : "Consistent"}</>}</span></article>)}</div></section>
    </StudioFrame>
  );
}

type StatementMode = "Draft" | "Requirements" | "Evidence" | "Comments";
const statementModes: StatementMode[] = ["Draft", "Requirements", "Evidence", "Comments"];
const statementModeFa: Record<StatementMode, string> = { Draft: "پیش‌نویس", Requirements: "شرایط", Evidence: "شواهد", Comments: "نظرها" };

function StatementWorkspace({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [mode, setMode] = useState<StatementMode>("Draft");
  const [selectedEvidence, setSelectedEvidence] = useState<"thesis" | "internship" | null>(null);
  const [draft, setDraft] = useState(fa ? "کار با داده برای من از جایی جدی شد که یک مدل ظاهراً دقیق در برابر نمونه‌های کم‌نماینده شکست خورد. این تجربه مرا واداشت ارزیابی را نه یک عدد، بلکه یک مسئولیت ببینم." : "My work with data became serious when an apparently accurate model failed on underrepresented examples. That experience taught me to treat evaluation not as a number, but as a responsibility.");
  const [saveState, setSaveState] = useState(fa ? "ذخیرهٔ محلی" : "Saved locally");
  const [drawer, setDrawer] = useState(false);
  const saveTimerRef = useRef<number | null>(null);
  const drawerRef = useRef<HTMLElement>(null);
  const drawerTriggerRef = useRef<HTMLButtonElement>(null);
  const closeDrawer = useCallback(() => { setDrawer(false); window.requestAnimationFrame(() => drawerTriggerRef.current?.focus()); }, []);
  useStudioDialog({ open: drawer, containerRef: drawerRef, restoreRef: drawerTriggerRef, close: closeDrawer });
  useEffect(() => () => {
    if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
  }, []);
  const updateDraft = (value: string) => {
    setDraft(value);
    setSaveState(fa ? "در حال ذخیرهٔ نمونه…" : "Saving demo…");
    if (saveTimerRef.current !== null) window.clearTimeout(saveTimerRef.current);
    saveTimerRef.current = window.setTimeout(
      () => setSaveState(fa ? "ذخیرهٔ محلی" : "Saved locally"),
      450,
    );
  };
  const words = draft.trim() ? draft.trim().split(/\s+/).length : 0;
  const rightRail = <aside className={`statement-evidence-rail statement-pane ${drawer ? "open" : ""} ${(mode === "Evidence" || mode === "Comments") ? "mobile-active" : ""}`} role={drawer ? "dialog" : undefined} aria-modal={drawer ? true : undefined} aria-label={fa ? "شواهد و نظرها" : "Evidence and comments"} ref={drawerRef}><header><div><span className="metadata">{fa ? "پشتیبانی از متن" : "Writing support"}</span><h2>{fa ? "شواهد و نظرها" : "Evidence & comments"}</h2></div><button className="btn ghost icon-btn statement-drawer-close" type="button" aria-label={fa ? "بستن پنل" : "Close panel"} onClick={closeDrawer}><CloseIcon /></button></header><section className={`statement-evidence-block ${mode === "Comments" ? "mobile-hidden" : ""}`}><strong><EvidenceIcon size={16} />{fa ? "شواهد متصل" : "Linked evidence"}</strong><button type="button" aria-pressed={selectedEvidence === "thesis"} onClick={() => setSelectedEvidence("thesis")}><VerifiedIcon size={14} />{fa ? "گزارش پایان‌نامه · ارزیابی" : "Thesis report · evaluation"}</button><button type="button" aria-pressed={selectedEvidence === "internship"} onClick={() => setSelectedEvidence("internship")}><VerifiedIcon size={14} />{fa ? "گزارش کارآموزی · اثر" : "Internship review · impact"}</button>{selectedEvidence ? <p className="statement-evidence-feedback" role="status"><VerifiedIcon size={14} />{selectedEvidence === "thesis" ? (fa ? "شاهد ارزیابی پایان‌نامه انتخاب شد." : "Thesis evaluation evidence selected.") : (fa ? "شاهد اثر کارآموزی انتخاب شد." : "Internship impact evidence selected.")}</p> : null}<p><ProvenanceIcon size={14} />{fa ? "هیچ جمله‌ای به‌عنوان متن نهایی تولید یا ارسال نمی‌شود." : "No sentence is generated or submitted as final authorship."}</p></section><section className={`statement-comments ${mode === "Evidence" ? "mobile-hidden" : ""}`}><strong><HumanReviewIcon size={16} />{fa ? "نظرهای متصل به بخش" : "Section-anchored comments"}</strong><article><b>{fa ? "مقدمه" : "Opening"}</b><p>{fa ? "انتخاب شخصی شما روشن است؛ شاهد نتیجه را به جملهٔ بعد پیوند دهید." : "Your choice is clear; connect the result evidence to the next sentence."}</p><small>{fa ? "بازبین نمونه · حل‌نشده" : "Illustrative reviewer · unresolved"}</small></article></section></aside>;
  return (
    <StudioFrame locale={locale} module="statement">
      <div className="statement-mobile-modes" role="group" aria-label={fa ? "حالت فضای نگارش" : "Statement workspace mode"}>{statementModes.map((item) => <button type="button" aria-pressed={mode === item} onClick={() => setMode(item)} key={item}>{fa ? statementModeFa[item] : item}</button>)}</div>
      <div className="statement-workspace">
        <aside className={`statement-requirements statement-pane ${mode === "Requirements" ? "mobile-active" : ""}`}><header><span className="metadata">{fa ? "شرایط دوره" : "Program requirements"}</span><h2>{fa ? "پلی‌تکنیک آرورا" : "Politecnico Aurora"}</h2></header><div><strong>{fa ? "حداکثر ۸۰۰ واژه" : "Maximum 800 words"}</strong><span><VerifiedIcon size={14} />{fa ? "هدف علمی" : "Academic direction"}</span><span><VerifiedIcon size={14} />{fa ? "آمادگی مرتبط" : "Relevant preparation"}</span><span><WarningIcon size={14} />{fa ? "چرایی این دوره" : "Why this program"}</span><span><MissingEvidenceIcon size={14} />{fa ? "هدف پس از تحصیل" : "Post-study direction"}</span></div><p><ProvenanceIcon size={15} />{fa ? "برداشت نمونه از شرط؛ متن رسمی باید تأیید شود." : "Illustrative interpretation; verify the official requirement."}</p></aside>
        <section className={`statement-editor statement-pane ${mode === "Draft" ? "mobile-active" : ""}`}><header><div><span className="status">{fa ? "نسخهٔ ۳" : "Version 3"}</span><span>{saveState}</span><span>{fa ? `${words} واژه` : `${words} words`}</span></div><div><strong>{fa ? "پلی‌تکنیک آرورا" : "Politecnico Aurora"}</strong><span className="studio-state needs-action"><WarningIcon size={14} />{fa ? "نیازمند بازبینی متقاضی" : "Applicant review needed"}</span></div></header><label><span className="sr-only">{fa ? "متن پیش‌نویس انگیزه‌نامه" : "Statement draft"}</span><textarea value={draft} onChange={(event) => updateDraft(event.target.value)} spellCheck="true" /></label><footer><span><ProvenanceIcon size={14} />{fa ? "نوشتهٔ متقاضی · پیشنهادهای کمکی قابل ردگیری" : "Applicant-authored · assistive suggestions remain traceable"}</span><button className="btn secondary statement-drawer-trigger" type="button" ref={drawerTriggerRef} onClick={() => setDrawer(true)}>{fa ? "شواهد و نظرها" : "Evidence & comments"}</button></footer></section>
        {rightRail}
      </div>
      {drawer ? <button className="statement-drawer-backdrop" aria-label={fa ? "بستن پنل" : "Close panel"} type="button" onClick={closeDrawer} /> : null}
    </StudioFrame>
  );
}

type RecommendationRow = { id: string; name: string; relationship: readonly [string, string]; programs: number; pack: string; status: string; deadline: string; approved: boolean };
const initialRecommendations: RecommendationRow[] = [
  { id: "REC-1", name: "Dr. Leila Karimi", relationship: ["Thesis supervisor · knows research process", "استاد پایان‌نامه · آشنا با فرایند پژوهش"], programs: 3, pack: "Ready", status: "Draft request", deadline: "19 Dec 2026", approved: false },
  { id: "REC-2", name: "Arman Rahimi", relationship: ["Internship manager · observed delivery", "مدیر کارآموزی · شاهد اجرای کار"], programs: 2, pack: "Needs CV", status: "Waiting for approval", deadline: "22 Dec 2026", approved: false },
  { id: "REC-3", name: "Prof. Nima Ahmadi", relationship: ["Course instructor · knows academic work", "مدرس درس · آشنا با کار علمی"], programs: 1, pack: "Ready", status: "Request approved", deadline: "08 Jan 2027", approved: true },
];

function Recommendations({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [rows, setRows] = useState(initialRecommendations);
  const [pending, setPending] = useState<string | null>(null);
  const dialogRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLElement>(null);
  const close = useCallback(() => { setPending(null); window.requestAnimationFrame(() => triggerRef.current?.focus()); }, []);
  useStudioDialog({ open: Boolean(pending), containerRef: dialogRef, restoreRef: triggerRef, close });
  const approve = () => { if (!pending) return; setRows((current) => current.map((row) => row.id === pending ? { ...row, approved: true, status: "Reminder scheduled locally" } : row)); close(); };
  return (
    <StudioFrame locale={locale} module="recommendations">
      <section className="recommendation-notice"><RecommendationLetterIcon size={20} /><div><strong>{fa ? "یادآوری بدون تأیید ارسال نمی‌شود" : "No reminder without applicant approval"}</strong><p>{fa ? "این جریان فقط تغییر وضعیت محلی را شبیه‌سازی می‌کند؛ پیام واقعی ارسال نمی‌شود." : "This flow only simulates local state; no real message is sent."}</p></div></section>
      <div className="recommendation-table-wrap"><table className="recommendation-table"><caption className="sr-only">{fa ? "مدیریت توصیه‌کنندگان" : "Recommendation management"}</caption><thead><tr>{(fa ? ["توصیه‌کننده", "رابطه", "دوره‌ها", "بستهٔ اطلاعاتی", "وضعیت درخواست", "نزدیک‌ترین مهلت", "یادآوری تأییدشده"] : ["Recommender", "Relationship", "Target programs", "Briefing pack", "Request status", "Nearest deadline", "Approved reminder"]).map((item) => <th scope="col" key={item}>{item}</th>)}</tr></thead><tbody>{rows.map((row) => <tr key={row.id}><th scope="row"><span className="recommendation-avatar">{row.name.split(" ").map((part) => part[0]).slice(0, 2).join("")}</span><span><strong>{row.name}</strong><small>{row.id}</small></span></th><td>{row.relationship[fa ? 1 : 0]}<small>{fa ? "توصیفی، نه امتیاز" : "Descriptive, not scored"}</small></td><td>{fa ? `${row.programs} دوره` : `${row.programs} programs`}</td><td><span className={row.pack === "Ready" ? "studio-state verified" : "studio-state needs-action"}>{row.pack === "Ready" ? <VerifiedIcon size={14} /> : <WarningIcon size={14} />}{fa ? (row.pack === "Ready" ? "آماده" : "نیازمند رزومه") : row.pack}</span></td><td>{fa ? ({ "Draft request": "پیش‌نویس درخواست", "Waiting for approval": "منتظر تأیید", "Request approved": "درخواست تأییدشده", "Reminder scheduled locally": "یادآوری به‌صورت محلی ثبت شد" }[row.status] ?? row.status) : row.status}</td><td><DeadlineIcon size={15} /><bdi dir="ltr">{row.deadline}</bdi></td><td>{row.approved ? <span className="studio-state verified"><VerifiedIcon size={14} />{fa ? "تأییدشده" : "Approved"}</span> : <button className="btn secondary" type="button" onClick={(event) => { triggerRef.current = event.currentTarget; setPending(row.id); }}>{fa ? "بررسی و تأیید" : "Review & approve"}</button>}</td></tr>)}</tbody></table></div>
      {pending ? <div className="studio-dialog-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) close(); }}><section className="studio-confirm-dialog" role="dialog" aria-modal="true" aria-labelledby="reminder-title" ref={dialogRef}><header><div><span className="status">{fa ? "شبیه‌سازی محلی" : "Local simulation"}</span><h2 id="reminder-title">{fa ? "تأیید یادآوری" : "Approve reminder"}</h2></div><button className="btn ghost icon-btn" type="button" aria-label={fa ? "بستن" : "Close"} onClick={close}><CloseIcon /></button></header><p>{fa ? "آیا سارا این یادآوری نمونه را تأیید می‌کند؟ هیچ ایمیل یا پیامی ارسال نخواهد شد." : "Does Sara approve this illustrative reminder? No email or message will be sent."}</p><footer><button className="btn ghost" type="button" onClick={close}>{fa ? "لغو" : "Cancel"}</button><button className="btn primary" type="button" onClick={approve}>{fa ? "تأیید محلی" : "Approve locally"}</button></footer></section></div> : null}
    </StudioFrame>
  );
}

const proposalSections = ["Question", "Literature", "Gap", "Objectives", "Method", "Feasibility", "Alignment", "Citations"] as const;
const proposalSectionFa: Record<(typeof proposalSections)[number], string> = { Question: "پرسش", Literature: "پیشینه", Gap: "شکاف", Objectives: "اهداف", Method: "روش", Feasibility: "امکان‌سنجی", Alignment: "هم‌راستایی", Citations: "منابع" };

function ResearchProposal({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [active, setActive] = useState<(typeof proposalSections)[number]>("Question");
  return (
    <StudioFrame locale={locale} module="research-proposal">
        <div className="proposal-layout"><nav aria-label={fa ? "طرح ساختاریافتهٔ پروپوزال" : "Structured proposal outline"}>{proposalSections.map((item, index) => <button type="button" aria-current={active === item ? "step" : undefined} onClick={() => setActive(item)} key={item}><b>{String(index + 1).padStart(2, "0")}</b><span>{fa ? proposalSectionFa[item] : item}</span>{item === "Citations" ? <WarningIcon size={14} /> : <VerifiedIcon size={14} />}</button>)}</nav><section className="proposal-document"><header><span className="metadata">{fa ? "بخش فعال" : "Active outline section"}</span><h2>{fa ? proposalSectionFa[active] : active}</h2><span className="studio-state needs-action"><WarningIcon size={14} />{fa ? "نیازمند بازبینی تخصصی" : "Specialist review needed"}</span></header><article><h3>{fa ? "ارزیابی مقاومت مدل‌های یادگیری در داده‌های آموزشی نامتوازن" : "Evaluating robust learning models for imbalanced education data"}</h3><p>{fa ? "این بخش بررسی می‌کند چگونه انتخاب معیار ارزیابی می‌تواند تصمیم‌های مداخله‌ای را برای گروه‌های کم‌نماینده تغییر دهد. متن نمونه است و جهت پژوهش باید توسط متقاضی و استاد بررسی شود." : "This section asks how evaluation-metric choice changes intervention decisions for underrepresented groups. The text is illustrative; the applicant and supervisor must review the research direction."}</p><blockquote><strong>{fa ? "جای منبع ناقص" : "Incomplete citation placeholder"}</strong><code>{fa ? "[منبع لازم — منبع تأییدشده اضافه شود]" : "[CITATION NEEDED — add verified source]"}</code><span>{fa ? "این جای‌نگهدار منبع نیست و پیش از استفاده باید حل شود." : "This is not a citation and must be resolved before use."}</span></blockquote><section><h4>{fa ? "یادداشت امکان‌سنجی" : "Feasibility note"}</h4><p>{fa ? "دسترسی به داده هنوز تأیید نشده؛ طرح جایگزین باید از مجموعه‌دادهٔ عمومی با محدودیت‌های مستند استفاده کند." : "Data access is not verified; the fallback must use a public dataset with documented limitations."}</p></section></article></section><aside><header><EvidenceIcon size={18} /><strong>{fa ? "شواهد هم‌راستایی استاد" : "Supervisor alignment evidence"}</strong></header><div><small>{fa ? "ورودی متقاضی" : "Applicant input"}</small><strong>{fa ? "علاقه به ارزیابی منصفانه و بازتولیدپذیر" : "Interest in fair, reproducible evaluation"}</strong></div><div><small>{fa ? "شاهد منبع" : "Source evidence"}</small><strong>{fa ? "خلاصهٔ مقالهٔ نمونه · بازبینی ۱۰ ژوئیه" : "Illustrative paper abstract · reviewed 10 Jul"}</strong></div><div className="attention"><small>{fa ? "ابهام" : "Uncertainty"}</small><strong>{fa ? "ظرفیت راهنمایی و دادهٔ قابل دسترس معلوم نیست" : "Supervision capacity and available data are unknown"}</strong></div><div><small>{fa ? "اقدام بعدی" : "Next action"}</small><strong>{fa ? "پرسش روش‌شناختی را با دو منبع رسمی بررسی کنید" : "Test the method question against two official sources"}</strong></div></aside></div>
    </StudioFrame>
  );
}

type AuditFinding = { id: string; level: "blocking" | "important" | "advisory"; title: readonly [string, string]; program: string; evidence: readonly [string, string]; owner: readonly [string, string]; action: readonly [string, string]; due: string };
const auditFindings: AuditFinding[] = [
  { id: "AUD-1", level: "blocking", title: ["Course description is missing", "شرح درس موجود نیست"], program: "Politecnico Aurora", evidence: ["Algorithms requirement · no linked file", "شرط الگوریتم‌ها · بدون فایل متصل"], owner: ["Sara", "سارا"], action: ["Upload and translate official description", "شرح رسمی را بارگذاری و ترجمه کنید"], due: "18 Dec 2026" },
  { id: "AUD-2", level: "blocking", title: ["Income evidence year is unresolved", "سال مدرک درآمد روشن نیست"], program: "Regional Study Grant", evidence: ["Funding rule · needs official source", "قاعدهٔ بورسیه · نیازمند منبع رسمی"], owner: ["Sara", "سارا"], action: ["Verify fiscal-year wording", "متن سال مالی را تأیید کنید"], due: "19 Dec 2026" },
  { id: "AUD-3", level: "important", title: ["Statement goal lacks program evidence", "هدف انگیزه‌نامه شاهد دوره ندارد"], program: "Politecnico Aurora", evidence: ["Statement §3 · alignment note", "بخش ۳ انگیزه‌نامه · یادداشت هم‌راستایی"], owner: ["Sara", "سارا"], action: ["Link one verified curriculum source", "یک منبع تأییدشدهٔ برنامهٔ درسی متصل کنید"], due: "22 Dec 2026" },
  { id: "AUD-4", level: "important", title: ["Reminder awaits approval", "یادآوری منتظر تأیید است"], program: "Rhine Institute", evidence: ["Recommendation REC-2", "توصیه‌نامهٔ REC-2"], owner: ["Sara", "سارا"], action: ["Review and approve local reminder", "یادآوری محلی را بررسی و تأیید کنید"], due: "22 Dec 2026" },
  { id: "AUD-5", level: "advisory", title: ["CV wording differs across versions", "عبارت رزومه میان نسخه‌ها متفاوت است"], program: "3 selected programs", evidence: ["Claim CL-02 · verified", "ادعای CL-02 · تأییدشده"], owner: ["Sara", "سارا"], action: ["Confirm intentional tailoring", "هدفمند بودن تفاوت را تأیید کنید"], due: "08 Jan 2027" },
];
const auditLevelFa = { blocking: "مسدودکننده", important: "مهم", advisory: "پیشنهادی" };
const auditProgramFa: Record<string, string> = {
  "Politecnico Aurora": "پلی‌تکنیک آرورا",
  "Regional Study Grant": "کمک‌هزینهٔ منطقه‌ای تحصیل",
  "Rhine Institute": "مؤسسهٔ راین",
  "3 selected programs": "۳ دورهٔ انتخاب‌شده",
};

function FinalAudit({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [resolved, setResolved] = useState<string[]>([]);
  const blockingOpen = auditFindings.filter((finding) => finding.level === "blocking" && !resolved.includes(finding.id)).length;
  const allComplete = resolved.length === auditFindings.length;
  return (
    <StudioFrame locale={locale} module="final-audit">
      <section className={`audit-readiness ${allComplete ? "complete" : ""}`} aria-live="polite"><FinalAuditIcon size={24} /><div><span className="metadata">{fa ? "بیانیهٔ آمادگی کلی" : "Overall readiness statement"}</span><h2>{allComplete ? (fa ? "یافته‌های ثبت‌شده حل شده‌اند؛ کنترل نهایی با سارا است" : "Recorded findings are resolved; final control remains with Sara") : blockingOpen ? (fa ? "برای ارسال آماده نیست؛ یافته‌های مسدودکننده باز هستند" : "Not ready to submit; blocking findings remain open") : (fa ? "مسدودکننده‌ای باز نیست؛ یافته‌های مهم را بررسی کنید" : "No blocker remains; review important findings")}</h2><p>{fa ? "این نتیجه امتیاز پذیرش یا اجازهٔ ارسال خودکار نیست. سابقهٔ بازبینی حفظ می‌شود." : "This is not an admission score or permission for automatic submission. The audit record remains visible."}</p></div></section>
      {(["blocking", "important", "advisory"] as const).map((level) => <section className={`audit-group ${level}`} key={level}><header><div><span className="metadata">{fa ? auditLevelFa[level] : level}</span><h2>{level === "blocking" ? (fa ? "پیش از ادامه حل شود" : "Resolve before proceeding") : level === "important" ? (fa ? "پیش از ارسال بررسی شود" : "Review before submission") : (fa ? "بهبود پیشنهادی" : "Advisory improvements")}</h2></div><strong>{auditFindings.filter((finding) => finding.level === level).length}</strong></header><div>{auditFindings.filter((finding) => finding.level === level).map((finding) => <article className={resolved.includes(finding.id) ? "resolved" : ""} key={finding.id}><div className="audit-finding-title">{resolved.includes(finding.id) ? <VerifiedIcon size={18} /> : level === "blocking" ? <MissingEvidenceIcon size={18} /> : <WarningIcon size={18} />}<span><strong>{finding.title[fa ? 1 : 0]}</strong><small>{finding.id} · {resolved.includes(finding.id) ? (fa ? "حل‌شده؛ در سابقه حفظ شد" : "Resolved; retained in audit record") : fa ? auditLevelFa[level] : level}</small></span></div><dl><div><dt>{fa ? "دورهٔ متأثر" : "Affected program"}</dt><dd>{fa ? (auditProgramFa[finding.program] ?? finding.program) : finding.program}</dd></div><div><dt>{fa ? "شاهد" : "Evidence"}</dt><dd>{finding.evidence[fa ? 1 : 0]}</dd></div><div><dt>{fa ? "مالک" : "Owner"}</dt><dd>{finding.owner[fa ? 1 : 0]}</dd></div><div><dt>{fa ? "اقدام بعدی" : "Next action"}</dt><dd>{finding.action[fa ? 1 : 0]}</dd></div><div><dt>{fa ? "موعد" : "Due date"}</dt><dd><bdi dir="ltr">{finding.due}</bdi></dd></div></dl><button className="btn secondary" type="button" disabled={resolved.includes(finding.id)} onClick={() => setResolved((current) => [...current, finding.id])}>{resolved.includes(finding.id) ? (fa ? "حل شد" : "Resolved") : fa ? "ثبت به‌عنوان حل‌شده" : "Mark resolved"}</button></article>)}</div></section>)}
      {allComplete ? <div className="audit-completion"><VerifiedIcon size={20} /><span><strong>{fa ? "بازبینی نمونه کامل شد" : "Illustrative audit complete"}</strong><small>{fa ? "سابقهٔ یافته‌ها حفظ شده و ارسال همچنان نیازمند اقدام صریح سارا است." : "Finding history is preserved and submission still requires Sara’s explicit action."}</small></span></div> : null}
    </StudioFrame>
  );
}

export function ApplicationStudio({ locale, module }: { locale: Locale; module: StudioModule }) {
  if (module === "evidence-vault") return <EvidenceVault locale={locale} />;
  if (module === "document-matrix") return <DocumentMatrix locale={locale} />;
  if (module === "cv-studio") return <CvStudio locale={locale} />;
  if (module === "narrative") return <NarrativeBank locale={locale} />;
  if (module === "statement") return <StatementWorkspace locale={locale} />;
  if (module === "recommendations") return <Recommendations locale={locale} />;
  if (module === "research-proposal") return <ResearchProposal locale={locale} />;
  return <FinalAudit locale={locale} />;
}
