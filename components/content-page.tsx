import Link from "next/link";
import type { ApplyJetIcon } from "./icons";
import {
  AmbiguousIcon,
  ApplicantProfileIcon,
  ApplicationManagerIcon,
  ApplicationStudioIcon,
  ChevronInlineEndIcon,
  ConditionalIcon,
  DeadlineIcon,
  DocumentMatrixIcon,
  DocumentVaultIcon,
  EligibilityIcon,
  EvidenceIcon,
  FinalAuditIcon,
  FundingIcon,
  HumanReviewIcon,
  IntelligenceLayerIcon,
  NarrativeIcon,
  ProgramDiscoveryIcon,
  ProvenanceIcon,
  RiskIcon,
  SimulatedIcon,
  StrategyEngineIcon,
  SupervisorIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";
import { getPublicPageContent } from "@/lib/public-content";
import type { Locale } from "@/lib/i18n";
import { PublicShell } from "./public-shell";
import { ResourceBrowser } from "./resource-browser";

const productConfig: Record<string, { icon: ApplyJetIcon; label: [string, string]; demo: string; accent: string }> = {
  product: { icon: IntelligenceLayerIcon, label: ["Connected product", "محصول یکپارچه"], demo: "overview", accent: "AJ-SYSTEM-01" },
  "how-it-works": { icon: StrategyEngineIcon, label: ["Applicant route", "مسیر متقاضی"], demo: "overview", accent: "AJ-ROUTE-06" },
  "strategy-engine": { icon: StrategyEngineIcon, label: ["Strategy Engine", "موتور راهبرد"], demo: "portfolio", accent: "AJ-STRATEGY-02" },
  "application-studio": { icon: ApplicationStudioIcon, label: ["Application Studio", "استودیوی اپلای"], demo: "statement", accent: "AJ-STUDIO-03" },
  "application-manager": { icon: ApplicationManagerIcon, label: ["Application Manager", "مدیریت درخواست‌ها"], demo: "applications", accent: "AJ-MANAGER-04" },
  funding: { icon: FundingIcon, label: ["Funding intelligence", "هوشمندی تأمین مالی"], demo: "funding", accent: "AJ-FUNDING-05" },
};

const productDetails: Record<string, { problem: [string, string]; input: [string, string]; output: [string, string]; uncertainty: [string, string] }> = {
  product: {
    problem: ["Applicants cross-check disconnected tools while decisions depend on the same profile, evidence, and constraints.", "متقاضی میان ابزارهای جدا جابه‌جا می‌شود، در حالی که تصمیم‌ها به همان پروفایل، شواهد و محدودیت‌ها وابسته‌اند."],
    input: ["Canonical profile, goals, program records, documents, funding constraints, and source history.", "پروفایل مرجع، هدف‌ها، سوابق دوره، مدارک، محدودیت‌های مالی و تاریخچهٔ منابع."],
    output: ["One traceable route from readiness through program, application, and offer decisions.", "یک مسیر قابل پیگیری از آمادگی تا تصمیم دوره، درخواست و پذیرش."],
    uncertainty: ["Changing rules and ambiguous evidence stay attached to the decision that depends on them.", "قواعد متغیر و شواهد مبهم کنار تصمیم وابسته به خود باقی می‌مانند."],
  },
  "how-it-works": {
    problem: ["The applicant cannot tell which step matters now or which earlier dependency is blocking it.", "متقاضی نمی‌داند اکنون کدام گام مهم است یا کدام وابستگی قبلی مانع آن شده است."],
    input: ["Current stage, applicant state, constraints, open evidence, and target cycle.", "مرحلهٔ فعلی، وضعیت متقاضی، محدودیت‌ها، شواهد باز و چرخهٔ هدف."],
    output: ["A six-stage route with a current state, risk, and concrete next action at every step.", "یک مسیر شش‌مرحله‌ای با وضعیت، ریسک و اقدام بعدی روشن در هر گام."],
    uncertainty: ["The route makes dependencies visible without pretending every applicant follows an identical sequence.", "مسیر وابستگی‌ها را نشان می‌دهد، بدون اینکه برای همهٔ متقاضیان یک توالی یکسان فرض کند."],
  },
  "strategy-engine": {
    problem: ["Program lists mix aspiration, formal eligibility, cost, and funding into one unexamined ranking.", "فهرست دوره‌ها آرزو، شرایط رسمی، هزینه و تأمین مالی را در یک رتبه‌بندی بررسی‌نشده مخلوط می‌کند."],
    input: ["Verified academic profile, goals, country context, funding sensitivity, and official requirements.", "پروفایل علمی تأییدشده، هدف‌ها، زمینهٔ کشور، حساسیت مالی و شرایط رسمی."],
    output: ["A balanced portfolio with fit, eligibility, evidence state, and action separated.", "سبدی متوازن که تناسب، شرایط، وضعیت شواهد و اقدام را جدا نشان می‌دهد."],
    uncertainty: ["Ambiguous prerequisites are flagged for evidence or interpretation—not converted into an admission probability.", "پیش‌نیاز مبهم به شواهد یا تفسیر ارجاع می‌شود و به احتمال پذیرش تبدیل نمی‌شود."],
  },
  "application-studio": {
    problem: ["Documents and narrative drafts drift away from verified facts, program context, and applicant authorship.", "مدارک و پیش‌نویس‌های روایی از واقعیت‌های تأییدشده، زمینهٔ دوره و اصالت نویسندگی متقاضی فاصله می‌گیرند."],
    input: ["Evidence vault, document state, applicant voice, program requirements, and integrity boundaries.", "گنجینهٔ شواهد، وضعیت مدارک، صدای متقاضی، شرایط دوره و مرزهای اصالت."],
    output: ["A coherent application package with traceable claims, ownership, and review state.", "بستهٔ درخواست منسجم با ادعاهای قابل پیگیری، مالکیت متن و وضعیت بازبینی."],
    uncertainty: ["AI-supported suggestions remain distinguishable from applicant-authored and verified material.", "پیشنهادهای پشتیبانی‌شده با هوش مصنوعی از متن متقاضی و محتوای تأییدشده قابل تشخیص می‌مانند."],
  },
  "application-manager": {
    problem: ["Deadlines look like isolated dates while documents, recommenders, and program decisions create hidden dependencies.", "مهلت‌ها تاریخ‌هایی جدا به نظر می‌رسند، در حالی که مدارک، توصیه‌کننده‌ها و تصمیم‌های دوره وابستگی پنهان می‌سازند."],
    input: ["Application portfolio, deadlines, document state, people, tasks, and blocking conditions.", "سبد درخواست، مهلت‌ها، وضعیت مدارک، افراد، کارها و شرایط مسدودکننده."],
    output: ["A prioritized execution plan and final audit without automatic submission.", "برنامهٔ اجرایی اولویت‌بندی‌شده و بازبینی نهایی، بدون ارسال خودکار."],
    uncertainty: ["Unverified dates and unresolved conditions are surfaced before they can become silent failure points.", "تاریخ‌های تأییدنشده و شرایط حل‌نشده پیش از تبدیل‌شدن به نقطهٔ شکست پنهان نمایان می‌شوند."],
  },
  funding: {
    problem: ["Funding is discovered too late or reduced to an award amount without rules, obligations, and payment reality.", "تأمین مالی دیر کشف می‌شود یا فقط به مبلغ کمک‌هزینه تقلیل می‌یابد، بدون قواعد، تعهدها و واقعیت پرداخت."],
    input: ["Applicant context, program cost, award rules, obligations, dates, and payment constraints.", "زمینهٔ متقاضی، هزینهٔ دوره، قواعد کمک‌هزینه، تعهدها، تاریخ‌ها و محدودیت پرداخت."],
    output: ["Funding-aware program decisions and a verification plan for every consequential opportunity.", "تصمیم دوره با درنظرگرفتن تأمین مالی و برنامهٔ بررسی برای هر فرصت مهم."],
    uncertainty: ["Eligibility and payment feasibility remain explicit instead of being painted as a guaranteed match.", "احراز شرایط و امکان پرداخت صریح می‌ماند و به‌عنوان تطبیق تضمینی نمایش داده نمی‌شود."],
  },
};

function ProductHeroVisual({ locale, slug }: { locale: Locale; slug: string }) {
  const fa = locale === "fa";
  const config = productConfig[slug] ?? productConfig.product;
  const Icon = config.icon;
  return (
    <div className="public-product-visual" aria-label={fa ? "نمونهٔ رابط سامانهٔ محصول" : "Product system interface composition"}>
      <div className="public-product-window">
        <header><Icon size={22} /><strong>{config.label[fa ? 1 : 0]}</strong><span className="metadata">{config.accent}</span></header>
        <div className="public-product-route" aria-hidden="true"><span className="complete"><VerifiedIcon size={16} /></span><i /><span className="active"><Icon size={18} /></span><i /><span><FinalAuditIcon size={16} /></span></div>
        <div className="public-product-result"><small>{fa ? "نتیجهٔ قابل پیگیری" : "Traceable result"}</small><strong>{fa ? "شواهد، قاعده، ابهام و اقدام بعدی" : "Evidence, rule, uncertainty, and next action"}</strong><p>{fa ? "دادهٔ نمایشی · نیازمند بررسی پیش از اقدام" : "Illustrative data · verification required before action"}</p></div>
      </div>
      <span className="public-product-source"><ProvenanceIcon size={18} />{fa ? "منبع نمایان" : "Source visible"}</span>
    </div>
  );
}

function ProductSystemPage({ locale, slug, title, description }: { locale: Locale; slug: string; title: string; description: string }) {
  const fa = locale === "fa";
  const config = productConfig[slug] ?? productConfig.product;
  const details = productDetails[slug] ?? productDetails.product;
  const Icon = config.icon;
  const sections = [
    ["problem", fa ? "مسئلهٔ واقعی کاربر" : "The user problem", details.problem[fa ? 1 : 0], RiskIcon],
    ["inputs", fa ? "ورودی‌های قابل اتکا" : "Trusted inputs", details.input[fa ? 1 : 0], ApplicantProfileIcon],
    ["workflow", fa ? "جریان کار" : "Workflow", fa ? "هر گام ورودی، تفسیر، وضعیت شواهد و مسئول اقدام بعدی را نگه می‌دارد." : "Every step carries its input, interpretation, evidence state, and owner of the next action.", StrategyEngineIcon],
    ["outputs", fa ? "خروجی قابل استفاده" : "Usable output", details.output[fa ? 1 : 0], Icon],
    ["evidence", fa ? "زنجیرهٔ شواهد" : "Evidence chain", fa ? "ادعای مهم به دادهٔ متقاضی، منبع یا قاعده و تاریخ بازبینی متصل می‌شود." : "A consequential claim links to applicant data, a source or rule, and its review date.", EvidenceIcon],
    ["uncertainty", fa ? "ابهام قابل اقدام" : "Actionable uncertainty", details.uncertainty[fa ? 1 : 0], AmbiguousIcon],
    ["human-role", fa ? "نقش قضاوت انسانی" : "Human judgment", fa ? "وقتی تفسیر اهمیت دارد، هدف بررسی و خروجی مورد انتظار مشخص می‌شود؛ دسترسی به بازبین وعده داده نمی‌شود." : "When interpretation matters, the inspection target and expected output are named. Reviewer availability is not promised.", HumanReviewIcon],
  ] as const;
  return (
    <>
      <section className="public-family-hero product-family-hero">
        <div className="shell product-family-hero-grid">
          <div><div className="kicker">{config.label[fa ? 1 : 0]}</div><h1>{title}</h1><p className="lead">{description}</p><Link className="public-hero-link" href={`/${locale}/demo/${config.demo}`} prefetch={false}>{fa ? "دیدن این سامانه در نسخهٔ نمایشی" : "Inspect this system in the demo"}<ChevronInlineEndIcon size={16} /></Link></div>
          <ProductHeroVisual locale={locale} slug={slug} />
        </div>
      </section>
      <nav className="public-local-nav" aria-label={fa ? "بخش‌های صفحه" : "Page sections"}><div className="shell">{sections.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}<a href="#adjacent-systems">{fa ? "سامانه‌های مجاور" : "Adjacent systems"}</a></div></nav>
      {sections.map(([id, label, copy, SectionIcon], index) => (
        <section className={`section public-narrative-section ${index % 2 ? "tint" : ""}`} id={id} key={id}>
          <div className={`shell public-narrative-grid ${index % 2 ? "reverse" : ""}`}>
            <div className="public-narrative-copy"><span className="public-section-number">{String(index + 1).padStart(2, "0")}</span><div className="kicker">{config.label[fa ? 1 : 0]}</div><h2>{label}</h2><p className="lead">{copy}</p></div>
            <div className="public-feature-composition"><SectionIcon size={32} /><div><small>{fa ? "ورودی" : "Input"}</small><strong>{index % 2 ? (fa ? "قاعده و وضعیت قابل بررسی" : "Reviewable rule and state") : (fa ? "پروفایل و شواهد متقاضی" : "Applicant profile and evidence")}</strong></div><i /><div><small>{fa ? "خروجی" : "Output"}</small><strong>{label}</strong></div><span className={id === "uncertainty" ? "status warn" : "status"}>{id === "uncertainty" ? <AmbiguousIcon size={14} /> : <VerifiedIcon size={14} />}{fa ? "دادهٔ نمونه" : "Illustrative state"}</span></div>
          </div>
        </section>
      ))}
      <section className="section adjacent-systems-section" id="adjacent-systems"><div className="shell"><div className="public-narrative-copy"><div className="kicker">{fa ? "معماری مشترک" : "Shared architecture"}</div><h2>{fa ? "این سامانه تنها کار نمی‌کند" : "This system does not work alone"}</h2></div><div className="adjacent-system-links">{[[StrategyEngineIcon,"Strategy Engine","strategy-engine"],[ApplicationStudioIcon,"Application Studio","application-studio"],[ApplicationManagerIcon,"Application Manager","application-manager"],[IntelligenceLayerIcon,"Intelligence Layer","product"]].filter(([, , route]) => route !== slug).slice(0,3).map(([AdjacentIcon,label,route])=><Link href={`/${locale}/${route}`} key={String(route)}><AdjacentIcon size={22} /><span>{label as string}<small>{fa ? "دیدن نقش این سامانه" : "See how this system contributes"}</small></span><ChevronInlineEndIcon size={16} /></Link>)}</div></div></section>
      <section className="section public-next-step"><div className="shell"><div><div className="kicker">{fa ? "گام بعدی" : "Next step"}</div><h2>{fa ? "جریان واقعی این سامانه را با دادهٔ نمونه بررسی کنید" : "Inspect this system’s workflow with illustrative data"}</h2><p>{fa ? "پروفایل سارا نشان می‌دهد وضعیت، شواهد و اقدام بعدی چگونه کنار هم می‌مانند." : "Sara’s profile shows how state, evidence, and the next action stay connected."}</p></div><Link className="btn primary" href={`/${locale}/demo/${config.demo}`} prefetch={false}>{fa ? "بازکردن نمای مرتبط" : "Open the relevant demo view"}<ChevronInlineEndIcon size={16} /></Link></div></section>
    </>
  );
}

const audienceConfig: Record<string, { eyebrow: [string, string]; changes: [string[], string[]]; scenario: [string, string]; next: string }> = {
  masters: { eyebrow: ["Master’s applicants", "متقاضیان کارشناسی ارشد"], changes: [["Program portfolios matter more than one ranking", "Formal prerequisites need course-level evidence", "Funding belongs in discovery", "Documents and narrative share dependencies"], ["سبد دوره مهم‌تر از یک رتبه‌بندی است", "پیش‌نیاز رسمی به شواهد سطح درس نیاز دارد", "تأمین مالی از مرحلهٔ جست‌وجو وارد می‌شود", "مدارک و روایت وابستگی مشترک دارند"]], scenario: ["Sara is comparing nine illustrative Data Science programs across Italy and Germany.", "سارا ۹ دورهٔ نمونهٔ علوم داده در ایتالیا و آلمان را مقایسه می‌کند."], next: "portfolio" },
  phd: { eyebrow: ["PhD applicants", "متقاضیان دکتری"], changes: [["Research fit precedes outreach", "Supervisor evidence is time-sensitive", "Proposal and funding context interact", "Generic outreach volume is not a strategy"], ["تناسب پژوهشی پیش از مکاتبه می‌آید", "شواهد استاد به زمان حساس است", "پروپوزال و تأمین مالی به هم وابسته‌اند", "تعداد پیام، راهبرد نیست"]], scenario: ["Reza is mapping one illustrative research direction to six supervisor profiles.", "رضا یک مسیر پژوهشی نمونه را با ۶ پروفایل استاد تطبیق می‌دهد."], next: "supervisors" },
  bachelors: { eyebrow: ["Bachelor’s applicants and families", "متقاضیان کارشناسی و خانواده‌ها"], changes: [["Responsibilities need named owners", "Costs need shared visibility", "Requirements vary by system", "Final decisions remain applicant-led"], ["مسئولیت‌ها به صاحب مشخص نیاز دارند", "هزینه‌ها باید برای همه نمایان باشند", "شرایط میان نظام‌ها تفاوت دارد", "تصمیم نهایی در دست متقاضی می‌ماند"]], scenario: ["Nika and her family are comparing three illustrative routes with different document and cost dependencies.", "نیکا و خانواده‌اش سه مسیر نمونه با وابستگی‌های متفاوت مدرک و هزینه را مقایسه می‌کنند."], next: "readiness" },
  "iranian-applicants": { eyebrow: ["Iranian applicant context", "زمینهٔ متقاضیان ایرانی"], changes: [["Documents and translations create linked dependencies", "Reliable information needs source and review dates", "Funding and payment feasibility are separate questions", "Operational complexity must be planned honestly"], ["مدارک و ترجمه‌ها وابستگی‌های متصل می‌سازند", "اطلاعات قابل اتکا به منبع و تاریخ بازبینی نیاز دارد", "تأمین مالی و امکان پرداخت دو پرسش جدا هستند", "پیچیدگی اجرایی باید صادقانه برنامه‌ریزی شود"]], scenario: ["Sara is building an illustrative Italy-focused plan while tracking translations, funding rules, payment constraints, and verification needs.", "سارا یک برنامهٔ نمونه با تمرکز بر ایتالیا می‌سازد و هم‌زمان ترجمه‌ها، قواعد تأمین مالی، محدودیت‌های پرداخت و نیازهای بررسی را پیگیری می‌کند."], next: "document-matrix" },
};

function AudiencePage({ locale, slug, title, description }: { locale: Locale; slug: string; title: string; description: string }) {
  const fa = locale === "fa";
  const config = audienceConfig[slug] ?? audienceConfig.masters;
  const changes = config.changes[fa ? 1 : 0];
  const iranian = slug === "iranian-applicants";
  return (
    <>
      <section className="public-family-hero audience-family-hero"><div className="shell audience-hero-grid"><div><div className="kicker">{config.eyebrow[fa ? 1 : 0]}</div><h1>{title}</h1><p className="lead">{description}</p></div><div className="audience-context-map"><ApplicantProfileIcon size={34} /><span>{fa ? "زمینهٔ متقاضی" : "Applicant context"}</span><i /><span>{fa ? "شواهد و محدودیت‌ها" : "Evidence and constraints"}</span><i /><span>{fa ? "برنامهٔ قابل پیگیری" : "Traceable plan"}</span></div></div></section>
      <section className="section audience-changes"><div className="shell"><header><div className="kicker">{fa ? "چه چیزی برای شما تغییر می‌کند؟" : "What changes for you"}</div><h2>{fa ? "زمینه، ترتیب تصمیم‌ها را تغییر می‌دهد" : "Context changes the decision sequence"}</h2></header><ol>{changes.map((item,index)=><li key={item}><span>{String(index+1).padStart(2,"0")}</span><strong>{item}</strong></li>)}</ol></div></section>
      <section className="section tint audience-journey"><div className="shell"><div className="public-narrative-copy"><div className="kicker">{fa ? "گام‌های پررنگ" : "Journey emphasis"}</div><h2>{iranian ? (fa ? "مدرک، اطلاعات قابل اتکا و امکان مالی زودتر وارد می‌شوند" : "Documents, reliable information, and financial feasibility enter earlier") : (fa ? "همهٔ گام‌ها وزن یکسان ندارند" : "Not every stage carries equal weight")}</h2></div><div className="audience-route"><span><ApplicantProfileIcon size={20} />{fa ? "زمینه" : "Context"}</span><i /><span className="active"><DocumentMatrixIcon size={20} />{iranian ? (fa ? "مدارک و ترجمه" : "Documents and translations") : (fa ? "آمادگی و شواهد" : "Readiness and evidence")}</span><i /><span><FundingIcon size={20} />{fa ? "تأمین مالی" : "Funding"}</span><i /><span><ApplicationManagerIcon size={20} />{fa ? "اجرا" : "Execution"}</span></div></div></section>
      <section className="section audience-scenario"><div className="shell audience-scenario-grid"><div><div className="kicker">{fa ? "سناریوی کاملاً نمونه" : "Clearly illustrative scenario"}</div><h2>{fa ? "یک جریان کار، با ابهام‌های نمایان" : "One workflow with uncertainty in view"}</h2><p className="lead">{config.scenario[fa ? 1 : 0]}</p><p className="notice"><SimulatedIcon size={18} />{fa ? "نام‌ها، سوابق، قواعد و وضعیت‌ها برای نمایش محصول ساخته شده‌اند." : "Names, records, rules, and states are constructed for product demonstration."}</p></div><article className="audience-scenario-panel"><header><span className="status warn"><AmbiguousIcon size={14} />{fa ? "۲ مورد نیازمند بررسی" : "2 items need review"}</span><span className="metadata">dataMode: illustrative-demo</span></header><div><small>{fa ? "ورودی" : "Input"}</small><strong>{iranian ? (fa ? "ریز‌نمرات، ترجمه‌ها، بودجه و مسیر پرداخت" : "Transcript, translations, budget, and payment route") : (fa ? "پروفایل، هدف و محدودیت‌ها" : "Profile, goal, and constraints")}</strong></div><div><small>{fa ? "تفسیر" : "Interpretation"}</small><strong>{fa ? "قاعده از تناسب و امکان مالی جدا می‌شود" : "Rule, fit, and financial feasibility stay separate"}</strong></div><div><small>{fa ? "اقدام بعدی" : "Next action"}</small><strong>{fa ? "دو مدرک رسمی را پیش از تصمیم تأیید کنید" : "Verify two official records before deciding"}</strong></div></article></div></section>
      <section className="section audience-constraints"><div className="shell"><div className="public-narrative-copy"><div className="kicker">{fa ? "مرزهای استفادهٔ مسئولانه" : "Responsible-use boundaries"}</div><h2>{fa ? "برنامه‌ریزی دقیق، جایگزین تأیید رسمی نیست" : "A precise plan does not replace official verification"}</h2></div><div className="constraint-list"><div><WarningIcon size={20} /><span><strong>{fa ? "بدون مشاورهٔ حقوقی یا ویزا" : "No legal or visa advice"}</strong><small>{fa ? "خدمات ویزا و مسکن خارج از محدوده‌اند." : "Visa services and housing remain out of scope."}</small></span></div><div><RiskIcon size={20} /><span><strong>{fa ? "بدون تضمین یا احتمال‌سازی" : "No guarantee or probability"}</strong><small>{fa ? "نتیجهٔ پذیرش پیش‌بینی عددی نمی‌شود." : "Admission outcomes are not assigned a numeric probability."}</small></span></div><div><ProvenanceIcon size={20} /><span><strong>{fa ? "بررسی منبع پیش از اقدام" : "Verify sources before acting"}</strong><small>{fa ? "فهرست از نسخه‌های منبع‌باز استفاده می‌کند؛ جریان‌های نمایشی به درگاه زندهٔ دانشگاه متصل نیستند." : "The catalog uses open-source snapshots; illustrative workflows are not connected to live university portals."}</small></span></div></div></div></section>
      <section className="section public-next-step"><div className="shell"><div><div className="kicker">{fa ? "گام مرتبط" : "Relevant next step"}</div><h2>{iranian ? (fa ? "ماتریس مدارک نمونه را برای برنامهٔ سارا ببینید" : "Inspect Sara’s illustrative document matrix") : (fa ? "این زمینه را در فضای کار نمونه دنبال کنید" : "Follow this context in the illustrative workspace")}</h2></div><Link className="btn primary" href={`/${locale}/demo/${config.next}`} prefetch={false}>{fa ? "بازکردن نمای مرتبط" : "Open the relevant view"}<ChevronInlineEndIcon size={16} /></Link></div></section>
    </>
  );
}

const guideSections = ["overview", "requirements", "cost", "funding", "verification", "next-step"] as const;

function GuidePage({ locale, slug, title, description }: { locale: Locale; slug: string; title: string; description: string }) {
  const fa = locale === "fa";
  const italy = slug.includes("italy") || slug.includes("italian");
  const articleSchema = { "@context": "https://schema.org", "@type": "Article", headline: title, description, inLanguage: locale, dateModified: "2026-07-15", author: { "@type": "Organization", name: "Apply Jet" } };
  const labels = fa ? ["نمای کلی", "شرایط رسمی", "هزینه و امکان مالی", "تأمین مالی", "نقاط بررسی", "اقدام بعدی"] : ["Overview", "Formal requirements", "Cost and feasibility", "Funding", "Verification points", "Next action"];
  return (
    <>
      <article className="guide-article">
        <header className="guide-header"><div className="article-shell"><nav className="breadcrumbs guide-breadcrumbs" aria-label={fa ? "مسیر صفحه" : "Breadcrumbs"}><Link href={`/${locale}/resources`}>{fa ? "راهنماها" : "Resources"}</Link><ChevronInlineEndIcon size={16} /><span aria-current="page">{title}</span></nav><div className="kicker">{italy ? (fa ? "راهنمای کشور · ایتالیا" : "Country guide · Italy") : (fa ? "راهنمای اپلای" : "Application guide")}</div><h1>{title}</h1><p className="guide-dek">{description}</p><div className="guide-meta"><span>{fa ? "۷ دقیقه مطالعه" : "7 min read"}</span><span>{fa ? "بازبینی محتوای نمایشی: ۲۴ تیر ۱۴۰۵" : "Demo-content revision: 15 July 2026"}</span></div><p className="notice"><SimulatedIcon size={18} />{fa ? "این راهنما ساختار تصمیم را نمایش می‌دهد؛ مهلت، هزینه و قاعدهٔ زنده ارائه نمی‌کند. هر مورد را در منبع رسمی بررسی کنید." : "This guide demonstrates a decision structure; it does not provide live deadlines, costs, or rules. Verify each item with an official source."}</p></div></header>
        <details className="guide-mobile-toc"><summary>{fa ? "فهرست مطالب" : "Table of contents"}</summary><nav>{guideSections.map((id,index)=><a href={`#${id}`} key={id}>{labels[index]}</a>)}</nav></details>
        <div className="shell guide-layout"><aside className="guide-toc"><strong>{fa ? "در این راهنما" : "In this guide"}</strong><nav>{guideSections.map((id,index)=><a href={`#${id}`} key={id}>{labels[index]}</a>)}</nav></aside><div className="guide-body">
          <section id="overview"><h2>{labels[0]}</h2><p>{fa ? "یک تصمیم خوب با نام کشور یا رتبهٔ دانشگاه شروع نمی‌شود؛ باید هدف تحصیلی، شرایط رسمی، هزینه، تأمین مالی و شواهد لازم کنار هم دیده شوند." : "A sound decision does not begin with a country name or university ranking. Academic goal, formal requirements, cost, funding, and required evidence need to be viewed together."}</p><p>{italy ? (fa ? "در زمینهٔ ایتالیا، ساختار دوره، فرایندهای دانشگاه و فرصت‌های تأمین مالی می‌توانند توالی و مدارک متفاوتی داشته باشند. تجربهٔ بنیان‌گذاران کمک می‌کند پرسش‌ها دقیق‌تر شوند، اما جایگزین منبع رسمی نیست." : "In the Italian context, program structures, university processes, and funding opportunities can follow different sequences and document conventions. Founder experience sharpens the questions; it does not replace official sources.") : (fa ? "این راهنما اطلاعات را به پرسش‌های تصمیم و نقاط بررسی تبدیل می‌کند." : "This guide turns information into decision questions and verification points.")}</p></section>
          <section id="requirements"><h2>{labels[1]}</h2><p>{fa ? "شرایط رسمی را در سطح دوره بررسی کنید: مدرک قبلی، واحدهای درسی، زبان، مدارک و هر قاعدهٔ خاص. تناسب علمی با احراز شرایط یکی نیست." : "Check formal requirements at program level: prior degree, course credits, language, documents, and any specific rule. Academic fit is not the same as formal eligibility."}</p><div className="guide-verification-callout"><EligibilityIcon size={22} /><div><strong>{fa ? "نیازمند بررسی" : "Verification required"}</strong><p>{fa ? "متن قاعده، نشانی منبع و تاریخ بازبینی را ذخیره کنید. خلاصهٔ ثانویه برای تصمیم نهایی کافی نیست." : "Save the rule text, source location, and review date. A secondary summary is not enough for a final decision."}</p></div></div></section>
          <section id="cost"><h2>{labels[2]}</h2><p>{fa ? "شهریه تنها جزء مالی نیست. هزینه‌های دانشگاه، زندگی، ترجمه، آزمون، پرداخت و زمان‌بندی را در یک سناریوی قابل تغییر نگه دارید. ارقام این نسخه نمونه هستند." : "Tuition is only one financial input. Keep university costs, living assumptions, translations, tests, payment, and timing in one adjustable scenario. Figures in this demo are illustrative."}</p></section>
          <section id="funding"><h2>{labels[3]}</h2><p>{fa ? "مبلغ، شرایط احراز، مهلت، تعهدها و شیوهٔ پرداخت را جدا ثبت کنید. وجود یک فرصت با قابل اتکا بودن آن برای برنامهٔ شخصی برابر نیست." : "Record award value, eligibility, deadline, obligations, and payment method separately. An opportunity’s existence does not make it dependable for an individual plan."}</p><div className="guide-verification-callout amber"><FundingIcon size={22} /><div><strong>{fa ? "ابهام مالی" : "Funding uncertainty"}</strong><p>{fa ? "تاریخ احراز شرایط و امکان دریافت یا پرداخت را پیش از وابسته‌کردن برنامه تأیید کنید." : "Verify the eligibility date and practical payment route before making the plan depend on the award."}</p></div></div></section>
          <section id="verification"><h2>{labels[4]}</h2><p>{fa ? "برای هر نتیجهٔ مهم پنج چیز را ببینید: ورودی متقاضی، منبع یا قاعده، ابهام، نیاز به بررسی و اقدام بعدی. اگر یکی غایب است، نتیجه هنوز آمادهٔ اقدام نیست." : "For every consequential result, inspect five things: applicant input, source or rule, uncertainty, verification need, and next action. If one is missing, the result is not ready for action."}</p><ol><li>{fa ? "صفحهٔ رسمی دوره و تاریخ بازبینی" : "Official program page and review date"}</li><li>{fa ? "مدرک متقاضی که قاعده را پشتیبانی می‌کند" : "Applicant evidence supporting the rule"}</li><li>{fa ? "فرض یا تفسیر حل‌نشده" : "Any unresolved assumption or interpretation"}</li></ol></section>
          <section id="next-step"><h2>{labels[5]}</h2><p>{fa ? "پیش از افزودن یک دوره به سبد، یک برگهٔ شواهد کوتاه بسازید: چرا مناسب است، کدام شرط تأیید شده، چه چیزی باز است و چه کسی اقدام بعدی را انجام می‌دهد." : "Before adding a program to the portfolio, create a short evidence brief: why it fits, which requirement is verified, what remains open, and who owns the next action."}</p></section>
        </div></div>
      </article>
      <section className="section related-guides"><div className="shell"><h2>{fa ? "راهنماهای مرتبط" : "Related guides"}</h2><div><Link href={`/${locale}/guides/academic-document-checklist`}>{fa ? "چک‌لیست مدارک تحصیلی" : "Academic document checklist"}<ChevronInlineEndIcon size={16} /></Link><Link href={`/${locale}/guides/italy-scholarships`}>{fa ? "تأمین مالی تحصیل در ایتالیا" : "Funding in Italy"}<ChevronInlineEndIcon size={16} /></Link><Link href={`/${locale}/guides/statement-of-purpose`}>{fa ? "راهنمای انگیزه‌نامه" : "Statement of purpose guide"}<ChevronInlineEndIcon size={16} /></Link></div></div></section>
      <section className="section public-next-step"><div className="shell"><div><div className="kicker">{fa ? "از راهنما تا محصول" : "From guide to product"}</div><h2>{fa ? "این نقاط بررسی را روی یک دورهٔ نمونه اعمال کنید" : "Apply these verification points to an illustrative program"}</h2></div><Link className="btn primary" href={`/${locale}/demo/programs`} prefetch={false}>{fa ? "بازکردن جست‌وجوی دوره" : "Open program discovery"}<ChevronInlineEndIcon size={16} /></Link></div></section>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g,"\\u003c") }} />
    </>
  );
}

function TrustPage({ locale, slug, title, description }: { locale: Locale; slug: string; title: string; description: string }) {
  const fa = locale === "fa";
  const responsible = slug === "responsible-ai";
  return (
    <>
      <section className="trust-page-header"><div className="trust-reading-shell"><nav className="breadcrumbs trust-breadcrumbs" aria-label={fa ? "مسیر صفحه" : "Breadcrumbs"}><Link href={`/${locale}`}>{fa ? "خانه" : "Home"}</Link><ChevronInlineEndIcon size={16} /><span aria-current="page">{title}</span></nav><div className="kicker">{fa ? "اصل و مرز محصول" : "Product principles and boundaries"}</div><h1>{title}</h1><p className="lead">{description}</p><p className="trust-effective">{fa ? "وضعیت و تاریخ اجرا: نسخهٔ نمایشی چشم‌انداز محصول · ۲۴ تیر ۱۴۰۵. این متن سیاست یک سرویس فعال نیست." : "Effective status and date: product-vision demo · 15 July 2026. This is not the policy of a live service."}</p></div></section>
      <nav className="trust-local-nav" aria-label={fa ? "بخش‌های صفحه" : "Page sections"}><a href="#principles">{fa ? "اصول" : "Principles"}</a><a href="#boundaries">{fa ? "مرزها" : "Boundaries"}</a><a href="#examples">{fa ? "نمونه‌ها" : "Examples"}</a><a href="#contact-path">{fa ? "مسیر تماس" : "Contact path"}</a></nav>
      <div className="trust-reading-shell trust-body">
        <section id="principles"><h2>{fa ? "اصول" : "Principles"}</h2><p>{responsible ? (fa ? "هوش مصنوعی باید شواهد و ابهام را روشن‌تر کند، نه اینکه اقتدار کاذب بسازد. متقاضی باید بداند چه داده‌ای استفاده شده، کدام بخش پیشنهاد است و تصمیم نهایی با چه کسی است." : "AI should make evidence and uncertainty clearer, not manufacture authority. The applicant should know what data was used, which content is a suggestion, and who owns the final decision.") : (fa ? "این نسخه بر حداقل‌گرایی داده، هدف روشن، کنترل متقاضی و مرزهای قابل فهم بنا شده است." : "This demo is grounded in data minimization, clear purpose, applicant control, and legible boundaries.")}</p><div className="trust-principles">{[[ProvenanceIcon,fa?"منبع نمایان":"Visible source"],[ApplicantProfileIcon,fa?"کنترل متقاضی":"Applicant control"],[NarrativeIcon,fa?"اصالت نویسندگی":"Authorship integrity"],[RiskIcon,fa?"ابهام صریح":"Explicit uncertainty"]].map(([Icon,label])=><div key={String(label)}><Icon size={20} /><strong>{label as string}</strong></div>)}</div></section>
        <section id="boundaries"><h2>{fa ? "مرزها" : "Boundaries"}</h2><p>{fa ? "فهرست از نسخه‌های واردشدهٔ منابع باز استفاده می‌کند، اما جریان‌های نمایشی به درگاه زندهٔ دانشگاه متصل نیستند؛ سامانه درخواست ارسال نمی‌کند، احتمال پذیرش نمی‌سازد و مشاورهٔ حقوقی، ویزا یا مسکن ارائه نمی‌دهد." : "The catalog uses imported open-source snapshots, but illustrative workflows have no live university-portal connection; the system does not submit applications, predict admission probability, or provide legal, visa, or housing services."}</p><ul><li>{fa ? "رکوردهای منبع‌دار، دادهٔ متقاضی و دادهٔ نمونه جدا برچسب می‌خورند" : "Source-backed, applicant-provided, and illustrative records are labeled separately"}</li><li>{fa ? "قاعده و هزینه پیش از اقدام نیازمند بررسی رسمی است" : "Rules and costs require official verification before action"}</li><li>{fa ? "دسترسی به بازبین انسانی وعده داده نمی‌شود" : "Human reviewer availability is not promised"}</li></ul></section>
        <section id="examples"><h2>{fa ? "نمونه‌های رفتاری" : "Behavior examples"}</h2><div className="trust-examples"><article><VerifiedIcon size={20} /><h3>{fa ? "رفتار مورد انتظار" : "Expected"}</h3><p>{fa ? "نمایش ورودی، منبع، ابهام، نیاز به بررسی و اقدام بعدی کنار توصیهٔ مهم." : "Show the input, source, uncertainty, verification need, and next action beside a consequential recommendation."}</p></article><article><WarningIcon size={20} /><h3>{fa ? "رفتار خارج از مرز" : "Out of bounds"}</h3><p>{fa ? "ساختن احتمال پذیرش یا تولید متنی که نقش متقاضی و هوش مصنوعی را پنهان کند." : "Inventing an admission probability or generating text that hides applicant and AI involvement."}</p></article></div></section>
        <section id="contact-path"><h2>{fa ? "مسیر تماس و اصلاح" : "Contact and correction path"}</h2><p>{fa ? "برای گزارش ابهام در متن نمایشی یا پیشنهاد اصلاح، از صفحهٔ تماس استفاده کنید. مسیر پشتیبانی عملیاتی یا رسیدگی حقوقی هنوز پیاده‌سازی نشده است." : "Use the contact page to report ambiguity in demo copy or propose a correction. Operational support and legal request handling are not implemented."}</p><Link className="context-link" href={`/${locale}/contact`}>{fa ? "رفتن به مسیر تماس نمایشی" : "Open the demo contact path"}<ChevronInlineEndIcon size={16} /></Link></section>
      </div>
      <section className="section public-next-step"><div className="shell"><div><div className="kicker">{fa ? "گام مرتبط" : "Relevant next step"}</div><h2>{responsible ? (fa ? "نمونهٔ زنجیرهٔ شواهد را در محصول ببینید" : "Inspect an evidence chain in the product") : (fa ? "مرزهای محصول را در چشم‌انداز کامل ببینید" : "See these boundaries in the complete product vision")}</h2></div><Link className="btn primary" href={responsible?`/${locale}/demo/eligibility`:`/${locale}/vision`} prefetch={responsible ? false : undefined}>{fa ? "بازکردن نمای مرتبط" : "Open the relevant view"}<ChevronInlineEndIcon size={16} /></Link></div></section>
    </>
  );
}

function ResourcesPage({ locale, title, description }: { locale: Locale; title: string; description: string }) {
  const fa = locale === "fa";
  return (
    <>
      <section className="public-family-hero resources-family-hero"><div className="shell resources-hero-grid"><div><div className="kicker">{fa ? "کتابخانهٔ تصمیم" : "Decision library"}</div><h1>{title}</h1><p className="lead">{description}</p></div><div className="resource-index-visual"><span>01</span><strong>{fa ? "پرسش را پیدا کنید" : "Find the question"}</strong><i /><span>02</span><strong>{fa ? "منبع و تاریخ را ببینید" : "Inspect source and date"}</strong><i /><span>03</span><strong>{fa ? "به اقدام محصول متصل شوید" : "Connect to a product action"}</strong></div></div></section>
      <section className="featured-guide"><div className="shell"><div><span className="metadata">{fa ? "راهنمای ویژه · ۸ دقیقه" : "Featured guide · 8 min"}</span><h2>{fa ? "تحصیل در ایتالیا: راهنمای تصمیم‌محور" : "Study in Italy: a decision-first guide"}</h2><p>{fa ? "تناسب دوره، شرایط رسمی، هزینه، تأمین مالی و نقاط بررسی را در یک ساختار دنبال کنید." : "Follow program fit, formal requirements, cost, funding, and verification points in one structure."}</p><Link className="context-link" href={`/${locale}/guides/study-in-italy`}>{fa ? "خواندن راهنمای ایتالیا" : "Read the Italy guide"}<ChevronInlineEndIcon size={16} /></Link></div><div className="featured-guide-map"><ProgramDiscoveryIcon size={30} /><i /><EligibilityIcon size={30} /><i /><FundingIcon size={30} /></div></div></section>
      <section className="section resource-index-section"><div className="shell"><ResourceBrowser locale={locale} /></div></section>
      <section className="section public-next-step"><div className="shell"><div><div className="kicker">{fa ? "از مطالعه تا تصمیم" : "From reading to decision"}</div><h2>{fa ? "یک راهنما را به بررسی واقعی دوره متصل کنید" : "Connect a guide to a real program review"}</h2></div><Link className="btn primary" href={`/${locale}/demo/programs`} prefetch={false}>{fa ? "بازکردن جست‌وجوی دوره" : "Open program discovery"}<ChevronInlineEndIcon size={16} /></Link></div></section>
    </>
  );
}

export function ContentPage({ locale, slug }: { locale: Locale; slug: string }) {
  const { family, title, description } = getPublicPageContent(locale, slug);
  let content: React.ReactNode;
  if (family === "product") content = <ProductSystemPage locale={locale} slug={slug} title={title} description={description} />;
  else if (family === "audience") content = <AudiencePage locale={locale} slug={slug} title={title} description={description} />;
  else if (family === "guide") content = <GuidePage locale={locale} slug={slug} title={title} description={description} />;
  else if (family === "trust") content = <TrustPage locale={locale} slug={slug} title={title} description={description} />;
  else content = <ResourcesPage locale={locale} title={title} description={description} />;
  return <PublicShell locale={locale}><main id="main" className={`public-page-family ${family}-page-family`}>{content}</main></PublicShell>;
}
