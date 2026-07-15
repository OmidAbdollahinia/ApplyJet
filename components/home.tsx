import Link from "next/link";
import {
  AmbiguousIcon,
  ApplicantProfileIcon,
  ApplicationManagerIcon,
  ApplicationStudioIcon,
  ChevronInlineEndIcon,
  ConditionalIcon,
  DeadlineIcon,
  DocumentMatrixIcon,
  EvidenceIcon,
  FinalAuditIcon,
  FundingIcon,
  HumanReviewIcon,
  IntelligenceLayerIcon,
  MissingEvidenceIcon,
  NarrativeIcon,
  ProgramDiscoveryIcon,
  ProvenanceIcon,
  RiskIcon,
  SimulatedIcon,
  StrategyEngineIcon,
  VerifiedIcon,
} from "./icons";
import { JourneyExplorer, SystemsArchitecture } from "./home-interactions";
import { getCopy, type Locale } from "@/lib/i18n";
import { PublicShell } from "./public-shell";

function SectionIntro({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body?: string;
}) {
  return (
    <header className="home-section-intro">
      <div className="kicker">{eyebrow}</div>
      <h2>{title}</h2>
      {body ? <p className="lead">{body}</p> : null}
    </header>
  );
}

export function Home({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const fa = locale === "fa";
  const faqs = fa
    ? [
        ["آیا اپلای جت احتمال پذیرش اعلام می‌کند؟", "خیر. این محصول احتمال عددی یا تضمین پذیرش نمی‌سازد. تناسب، شرایط رسمی، شواهد و ابهام‌ها جداگانه نمایش داده می‌شوند."],
        ["داده‌های دانشگاه‌ها در این نسخه زنده هستند؟", "خیر. این وب‌سایت یک نسخهٔ نمایشی چشم‌انداز محصول با داده‌های نمونه است و به سرویس زندهٔ دانشگاه‌ها متصل نیست."],
        ["توصیه‌ها چگونه توضیح داده می‌شوند؟", "هر توصیهٔ مهم باید ورودی متقاضی، منبع یا قاعده، ابهام، نیاز به بررسی و اقدام بعدی را نشان دهد."],
        ["آیا اپلای جت درخواست را خودکار ارسال می‌کند؟", "خیر. ارسال خودکار درخواست در محدودهٔ این نسخه نیست. متقاضی کنترل تصمیم و ارسال نهایی را حفظ می‌کند."],
        ["نقش هوش مصنوعی در نوشتن مدارک چیست؟", "هوش مصنوعی می‌تواند سازمان‌دهی، بازخورد و بررسی انسجام را پشتیبانی کند، اما اصالت، مالکیت متن و تأیید نهایی باید برای متقاضی روشن بماند."],
        ["چه زمانی بررسی انسانی مطرح می‌شود؟", "وقتی یک قاعده مبهم، مدرک ناسازگار یا تصمیم حساس به تفسیر نیاز دارد، محصول هدف بررسی و خروجی مورد انتظار را مشخص می‌کند؛ این نسخه وعدهٔ دسترسی به بازبین نمی‌دهد."],
        ["آیا خدمات ویزا یا مسکن ارائه می‌شود؟", "خیر. خدمات ویزا، مشاورهٔ حقوقی و مسکن خارج از محدودهٔ محصول نمایشی هستند."],
      ]
    : [
        ["Does Apply Jet predict admission probability?", "No. The product does not invent a numeric probability or guarantee admission. Fit, formal eligibility, evidence, and uncertainty remain separate."],
        ["Is the university data live in this demo?", "No. This website is a product-vision demo using illustrative records and is not connected to live university services."],
        ["How are recommendations explained?", "Every consequential recommendation should show the applicant input, source or rule, uncertainty, verification need, and next action."],
        ["Does Apply Jet submit applications automatically?", "No. Automatic submission is outside this demo. The applicant retains control of decisions and final submission."],
        ["What role does AI play in application writing?", "AI can support organization, feedback, and consistency checks, while authorship, text ownership, and final approval remain explicit for the applicant."],
        ["When is human review relevant?", "When an ambiguous rule, conflicting document, or sensitive interpretation needs judgment, the product identifies the inspection target and expected output. This demo does not promise reviewer availability."],
        ["Are visa or housing services included?", "No. Visa services, legal advice, and housing are outside the product-vision demo scope."],
      ];
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  };

  return (
    <PublicShell locale={locale}>
      <main id="main">
        <section className="hero home-hero">
          <div className="shell home-hero-grid">
            <div className="home-hero-copy">
              <div className="eyebrow">{c.hero.eyebrow}</div>
              <h1>{c.hero.title}</h1>
              <p className="body-lg">{c.hero.body}</p>
              <div className="home-hero-actions">
                <Link href={`/${locale}/demo`} prefetch={false} className="btn primary home-primary-cta">
                  {c.hero.primary}
                  <ChevronInlineEndIcon size={16} />
                </Link>
                <Link href={`/${locale}/demo?onboarding=true`} prefetch={false} className="btn secondary home-secondary-cta">
                  {c.hero.secondary}
                </Link>
              </div>
              <p className="disclosure home-disclosure">
                {fa
                  ? "این تجربه از تحلیل شبیه‌سازی‌شده و داده‌های نمونه استفاده می‌کند و به سرویس دانشگاهی متصل نیست."
                  : "This experience uses simulated analysis and illustrative data. No university service is connected."}
              </p>
            </div>
            <div className="hero-product" aria-label={fa ? "پیش‌نمایش فضای کار اپلای جت" : "Apply Jet application workspace preview"}>
              <article className="hero-workspace">
                <header>
                  <span className="hero-window-controls" aria-hidden="true"><i /><i /><i /></span>
                  <span>{fa ? "برنامهٔ اپلای سارا" : "Sara’s application plan"}</span>
                  <span className="status"><VerifiedIcon size={14} />{fa ? "در مسیر" : "On track"}</span>
                </header>
                <div className="hero-workspace-body">
                  <aside aria-hidden="true">
                    <span className="active"><StrategyEngineIcon size={18} /></span>
                    <span><ProgramDiscoveryIcon size={18} /></span>
                    <span><FundingIcon size={18} /></span>
                    <span><ApplicationManagerIcon size={18} /></span>
                  </aside>
                  <div className="hero-plan">
                    <div className="hero-plan-heading">
                      <div>
                        <small>{fa ? "اقدام دارای اولویت" : "Priority action"}</small>
                        <strong>{fa ? "تکمیل شواهد درس الگوریتم‌ها" : "Complete Algorithms course evidence"}</strong>
                      </div>
                      <span>01</span>
                    </div>
                    <div className="hero-route-map" aria-hidden="true">
                      <span className="route-node complete"><VerifiedIcon size={16} /></span>
                      <i />
                      <span className="route-node current"><EvidenceIcon size={16} /></span>
                      <i />
                      <span className="route-node"><ApplicationStudioIcon size={16} /></span>
                    </div>
                    <div className="hero-plan-list">
                      <span><VerifiedIcon size={16} />{fa ? "پروفایل علمی بررسی شد" : "Academic profile reviewed"}</span>
                      <span><AmbiguousIcon size={16} />{fa ? "یک هم‌ارزی نیازمند بررسی" : "One equivalency needs review"}</span>
                      <span><DeadlineIcon size={16} />{fa ? "مهلت بعدی: ۱۲ روز" : "Next deadline: 12 days"}</span>
                    </div>
                  </div>
                </div>
              </article>
              <aside className="hero-evidence-panel">
                <div className="kicker">{fa ? "چرا این اقدام؟" : "Why this action?"}</div>
                <strong>{fa ? "قاعدهٔ رسمی + ریزنمرات" : "Official rule + transcript"}</strong>
                <p>{fa ? "شرح رسمی درس هنوز برای تأیید هم‌ارزی لازم است." : "The official course description is still needed to verify equivalency."}</p>
                <span><ProvenanceIcon size={16} />{fa ? "منبع و تاریخ بازبینی نمایان" : "Source and review date visible"}</span>
              </aside>
              <span className="hero-callout hero-callout-one"><FundingIcon size={16} />{fa ? "۴ فرصت بورسیه" : "4 funding leads"}</span>
              <span className="hero-callout hero-callout-two"><RiskIcon size={16} />{fa ? "۱ ابهام باز" : "1 open uncertainty"}</span>
            </div>
          </div>
        </section>

        <section className="trust-strip" aria-label={fa ? "اصول اعتماد" : "Trust principles"}>
          <div className="shell trust-strip-grid">
            <div><ProvenanceIcon size={20} /><strong>{fa ? "توصیه‌های متکی به منبع" : "Source-backed recommendations"}</strong></div>
            <div><RiskIcon size={20} /><strong>{fa ? "بدون احتمال‌سازی" : "No invented probabilities"}</strong></div>
            <div><ApplicantProfileIcon size={20} /><strong>{fa ? "تصمیم در کنترل متقاضی" : "Applicant-controlled decisions"}</strong></div>
          </div>
        </section>

        <section className="section home-journey-section">
          <div className="shell">
            <SectionIntro
              eyebrow={fa ? "یک مسیر، نه ده ابزار" : "One journey, not ten tools"}
              title={fa ? "از ابهام تا تصمیم، مسیر را ببینید" : "See the route from uncertainty to decision"}
              body={fa ? "هر مرحله وضعیت، ریسک و اقدام بعدی خود را دارد؛ انتخاب کنید تا نمای محصول همان مرحله را ببینید." : "Each stage carries its own state, risk, and next action. Select a stage to inspect its product view."}
            />
            <JourneyExplorer locale={locale} />
          </div>
        </section>

        <section className="section profile-plan-section">
          <div className="shell">
            <SectionIntro
              eyebrow={fa ? "از پروفایل تا برنامه" : "Profile to plan"}
              title={fa ? "ورودی‌های پراکنده به سه اقدام روشن تبدیل می‌شوند" : "Scattered inputs become three clear actions"}
              body={fa ? "تبدیل جادویی نیست؛ تفسیر، شواهد و ابهام در طول مسیر قابل مشاهده می‌مانند." : "It is not a black-box transformation: interpretation, evidence, and uncertainty remain visible along the route."}
            />
            <div className="profile-plan-demo">
              <article className="canonical-profile">
                <header><ApplicantProfileIcon size={22} /><div><small>{fa ? "ورودی" : "Input"}</small><strong>{fa ? "پروفایل مرجع سارا" : "Sara’s canonical profile"}</strong></div></header>
                <dl>
                  <div><dt>{fa ? "مدرک" : "Degree"}</dt><dd>{fa ? "کارشناسی مهندسی کامپیوتر" : "BSc Computer Engineering"}</dd></div>
                  <div><dt>{fa ? "هدف" : "Goal"}</dt><dd>{fa ? "کارشناسی ارشد علوم داده" : "MSc Data Science"}</dd></div>
                  <div><dt>{fa ? "محدودیت" : "Constraint"}</dt><dd>{fa ? "نیاز جدی به تأمین مالی" : "Funding-sensitive plan"}</dd></div>
                  <div><dt>{fa ? "وضعیت" : "State"}</dt><dd><span className="status warn">{fa ? "۲ ورودی ناقص" : "2 inputs missing"}</span></dd></div>
                </dl>
              </article>
              <div className="transformation-route">
                <span className="transformation-label">{fa ? "تفسیر" : "Interpretation"}</span>
                <div aria-hidden="true"><i /><EvidenceIcon size={24} /><i /><ProvenanceIcon size={24} /><i /></div>
                <p>{fa ? "هم‌ترازی ۲۴ واحد مرتبط با قواعد رسمی دوره" : "Map 24 relevant credits against official program rules"}</p>
                <span className="uncertainty-note"><AmbiguousIcon size={16} />{fa ? "هم‌ارزی الگوریتم‌ها حل‌نشده" : "Algorithms equivalency unresolved"}</span>
              </div>
              <article className="priority-plan">
                <header><StrategyEngineIcon size={22} /><div><small>{fa ? "خروجی" : "Output"}</small><strong>{fa ? "برنامهٔ اولویت‌بندی‌شده" : "Prioritized plan"}</strong></div></header>
                <ol>
                  <li><span>01</span><div><strong>{fa ? "شرح درس را بارگذاری کنید" : "Upload the course description"}</strong><small>{fa ? "برای رفع ابهام شرایط" : "Resolve eligibility uncertainty"}</small></div></li>
                  <li><span>02</span><div><strong>{fa ? "۴ فرصت تأمین مالی را بررسی کنید" : "Inspect four funding leads"}</strong><small>{fa ? "تعهدها و مهلت‌ها را تأیید کنید" : "Verify obligations and dates"}</small></div></li>
                  <li><span>03</span><div><strong>{fa ? "سبد ۹ دوره‌ای را متوازن کنید" : "Balance the nine-program portfolio"}</strong><small>{fa ? "تناسب و شرایط را جدا ببینید" : "Keep fit and eligibility separate"}</small></div></li>
                </ol>
              </article>
            </div>
          </div>
        </section>

        <section className="section explainability-section dark">
          <div className="shell explainability-grid">
            <SectionIntro
              eyebrow={fa ? "شواهد پشت هر توصیه" : "Evidence behind every recommendation"}
              title={fa ? "«چرا» پیش از کلیک هم قابل مشاهده است" : "The ‘why’ is visible before you click"}
              body={fa ? "نتیجهٔ مهم بدون ورودی، قاعده، ابهام و اقدام بعدی کامل نیست." : "A consequential result is incomplete without its input, rule, uncertainty, and next action."}
            />
            <article className="evidence-focus-panel">
              <header><div><span className="status"><VerifiedIcon size={14} />{fa ? "شرایط اولیه برقرار" : "Preliminarily eligible"}</span><h3>{fa ? "کارشناسی ارشد علوم داده · Politecnico Aurora" : "MSc Data Science · Politecnico Aurora"}</h3></div><span className="metadata">AJ-RULE-DS-04</span></header>
              <div className="evidence-focus-grid">
                <div><EvidenceIcon size={20} /><span><small>{fa ? "شواهد متقاضی" : "Applicant evidence"}</small><strong>{fa ? "۲۴ واحد مرتبط در ریزنمرات" : "24 relevant transcript credits"}</strong></span></div>
                <div><ProvenanceIcon size={20} /><span><small>{fa ? "قاعدهٔ منبع" : "Source rule"}</small><strong>{fa ? "حداقل ۱۸ واحد ریاضی و محاسبات" : "Minimum 18 math and computing credits"}</strong></span></div>
                <div><AmbiguousIcon size={20} /><span><small>{fa ? "ابهام" : "Uncertainty"}</small><strong>{fa ? "محتوای درس الگوریتم‌ها تأیید نشده" : "Algorithms content is not verified"}</strong></span></div>
                <div><HumanReviewIcon size={20} /><span><small>{fa ? "نیاز به بررسی" : "Verification need"}</small><strong>{fa ? "شرح رسمی درس با متن دوره مقایسه شود" : "Compare the official course description"}</strong></span></div>
              </div>
              <footer><div><small>{fa ? "اقدام بعدی" : "Next action"}</small><strong>{fa ? "شرح درس رسمی را تا ۲۶ ژوئیه اضافه کنید" : "Add the official course description by 26 July"}</strong></div><Link href={`/${locale}/demo/eligibility`} prefetch={false} className="btn secondary">{fa ? "دیدن زنجیرهٔ شواهد" : "Inspect evidence chain"}<ChevronInlineEndIcon size={16} /></Link></footer>
            </article>
          </div>
        </section>

        <section className="section story-section funding-story">
          <div className="shell story-grid">
            <div className="story-art funding-art" aria-label={fa ? "نمونهٔ فضای هوشمندی بورسیه" : "Funding intelligence product composition"}>
              <div className="funding-ledger">
                <header><FundingIcon size={22} /><strong>{fa ? "دفتر فرصت‌های مالی" : "Funding opportunity ledger"}</strong><span>{fa ? "۴ مورد" : "4 leads"}</span></header>
                <div className="funding-row featured"><span><small>{fa ? "بورسیهٔ منطقه‌ای" : "Regional scholarship"}</small><strong>{fa ? "شرایط اولیه برقرار" : "Preliminary match"}</strong></span><b>{fa ? "مهلت ۱۸ روز" : "18 days"}</b></div>
                <div className="funding-row"><span><small>{fa ? "معافیت شهریه" : "Tuition waiver"}</small><strong>{fa ? "نیازمند بررسی ملیت" : "Nationality rule to verify"}</strong></span><b>{fa ? "تعهد" : "Obligation"}</b></div>
                <div className="funding-obligation"><ConditionalIcon size={18} /><span><small>{fa ? "ابهام قابل اقدام" : "Actionable uncertainty"}</small><strong>{fa ? "روش پرداخت و تاریخ احراز شرایط را تأیید کنید" : "Verify payment method and eligibility date"}</strong></span></div>
              </div>
              <span className="art-index">07</span>
            </div>
            <div className="story-copy">
              <SectionIntro eyebrow={fa ? "هوشمندی تأمین مالی" : "Funding intelligence"} title={fa ? "فرصت مالی فقط یک مبلغ نیست" : "A funding opportunity is more than an amount"} body={fa ? "شرایط، مهلت، تعهدها و محدودیت‌های پرداخت باید کنار تناسب علمی دیده شوند." : "Eligibility, dates, obligations, and payment constraints belong beside academic fit."} />
              <ul className="proof-list"><li><VerifiedIcon size={18} />{fa ? "قواعد احراز شرایط از مبلغ جدا هستند" : "Eligibility rules stay separate from award value"}</li><li><DeadlineIcon size={18} />{fa ? "مهلت‌ها به برنامهٔ درخواست متصل‌اند" : "Deadlines connect to the application plan"}</li><li><ConditionalIcon size={18} />{fa ? "تعهد و ابهام با رنگ کهربایی مشخص می‌شود" : "Obligations and uncertainty use amber—not success green"}</li></ul>
              <Link className="context-link" href={`/${locale}/funding`}>{fa ? "دیدن رویکرد تأمین مالی" : "Explore the funding approach"}<ChevronInlineEndIcon size={16} /></Link>
            </div>
          </div>
        </section>

        <section className="section story-section assurance-story">
          <div className="shell story-grid reverse">
            <div className="story-copy">
              <SectionIntro eyebrow={fa ? "اطمینان پیش از ارسال" : "Application assurance"} title={fa ? "مسئلهٔ مسدودکننده پیش از مهلت دیده می‌شود" : "See the blocking issue before the deadline"} body={fa ? "مدارک، روایت و وابستگی‌ها در یک بازبینی نهایی جمع می‌شوند؛ بدون آنکه ارسال خودکار یا بی‌اجازه انجام شود." : "Documents, narrative, and dependencies converge in one final audit—without automatic or unapproved submission."} />
              <ul className="proof-list"><li><VerifiedIcon size={18} />{fa ? "هفت مدرک تأییدشده" : "Seven verified documents"}</li><li><NarrativeIcon size={18} />{fa ? "اصالت روایت و مالکیت متن نمایان" : "Narrative authorship remains visible"}</li><li className="blocking"><MissingEvidenceIcon size={18} />{fa ? "یک ترجمه مانع آمادگی ارسال است" : "One translation blocks submission readiness"}</li></ul>
              <Link className="context-link" href={`/${locale}/application-studio`}>{fa ? "دیدن فضای آماده‌سازی درخواست" : "Explore application assurance"}<ChevronInlineEndIcon size={16} /></Link>
            </div>
            <div className="story-art assurance-art" aria-label={fa ? "نمونهٔ بازبینی نهایی درخواست" : "Application final audit composition"}>
              <div className="audit-sheet">
                <header><FinalAuditIcon size={22} /><div><small>{fa ? "بازبینی نهایی" : "Final audit"}</small><strong>{fa ? "درخواست Politecnico Aurora" : "Politecnico Aurora application"}</strong></div><span>8/9</span></header>
                <div className="audit-row verified"><VerifiedIcon size={18} /><span>{fa ? "ریز‌نمرات رسمی" : "Official transcript"}</span><small>{fa ? "تأییدشده" : "Verified"}</small></div>
                <div className="audit-row verified"><VerifiedIcon size={18} /><span>{fa ? "انگیزه‌نامه" : "Statement of purpose"}</span><small>{fa ? "بازبینی‌شده" : "Reviewed"}</small></div>
                <div className="audit-row blocked"><MissingEvidenceIcon size={18} /><span>{fa ? "ترجمهٔ شرح درس" : "Course-description translation"}</span><small>{fa ? "مسدودکننده" : "Blocking"}</small></div>
                <footer><DeadlineIcon size={16} />{fa ? "مهلت نمونه: ۱۲ روز دیگر" : "Illustrative deadline: 12 days"}</footer>
              </div>
              <span className="art-index">08</span>
            </div>
          </div>
        </section>

        <section className="section systems-section">
          <div className="shell">
            <SectionIntro eyebrow={fa ? "چهار سامانهٔ متصل" : "Four connected systems"} title={fa ? "یک معماری مشترک، نه چهار ابزار جدا" : "One architecture—not four disconnected tools"} body={fa ? "سامانه‌ها یک زنجیرهٔ شواهد و وضعیت مشترک دارند. هر کدام را انتخاب کنید تا نقش آن روشن شود." : "The systems share one evidence and state layer. Select one to see how it contributes to the whole."} />
            <SystemsArchitecture locale={locale} />
          </div>
        </section>

        <section className="section human-judgment-section">
          <div className="shell human-review-grid">
            <SectionIntro eyebrow={fa ? "قضاوت مسئولانه" : "Responsible judgment"} title={fa ? "انسان فقط جایی وارد می‌شود که تفسیر اهمیت دارد" : "Human judgment appears where interpretation matters"} body={fa ? "این نمونهٔ مشخص نشان می‌دهد چه چیزی باید بررسی شود و خروجی مسئولانه چیست؛ وعدهٔ دسترسی یا درصد دخالت انسانی وجود ندارد." : "This concrete case names the inspection target and responsible output. It does not promise reviewer availability or a human-work percentage."} />
            <article className="human-review-case">
              <header><span className="status warn"><HumanReviewIcon size={16} />{fa ? "بررسی انسانی پیشنهاد می‌شود" : "Human review recommended"}</span><span className="metadata">AJ-CASE-018</span></header>
              <h3>{fa ? "تفسیر مبهم پیش‌نیاز الگوریتم‌ها" : "Ambiguous Algorithms prerequisite"}</h3>
              <div className="review-brief">
                <div><small>{fa ? "ورودی بازبین" : "Reviewer input"}</small><strong>{fa ? "ریز‌نمرات و شرح رسمی درس سارا" : "Sara’s transcript and official course description"}</strong></div>
                <div><small>{fa ? "هدف بررسی" : "Inspection target"}</small><strong>{fa ? "محتوا، ساعت آموزشی و شیوهٔ ارزیابی" : "Content, teaching hours, and assessment method"}</strong></div>
                <div><small>{fa ? "خروجی مورد انتظار" : "Expected output"}</small><strong>{fa ? "تفسیر مستند، ابهام باقی‌مانده و اقدام بعدی" : "Documented interpretation, residual uncertainty, and next action"}</strong></div>
              </div>
              <footer><AmbiguousIcon size={18} />{fa ? "وضعیت: منتظر مدرک رسمی" : "Status: waiting for official evidence"}</footer>
            </article>
          </div>
        </section>

        <section className="section context-section">
          <div className="shell">
            <SectionIntro eyebrow={fa ? "زمینه‌های متفاوت، استاندارد مشترک" : "Different contexts, one evidence standard"} title={fa ? "پیچیدگی را می‌بینیم؛ آن را به کلیشه تبدیل نمی‌کنیم" : "Recognize complexity without turning it into a stereotype"} />
            <div className="context-narratives">
              <article><span className="context-number">01</span><div className="context-icon"><DocumentMatrixIcon size={24} /></div><h3>{fa ? "زمینهٔ متقاضیان ایرانی" : "Iranian applicant context"}</h3><p>{fa ? "مدارک و ترجمه‌ها، دسترسی به اطلاعات قابل اتکا، محدودیت‌های تأمین مالی و پرداخت، و پیچیدگی اجرایی باید در برنامه دیده شوند؛ بدون ارائهٔ مشاورهٔ حقوقی یا خدمات ویزا." : "Documents and translations, access to reliable information, funding and payment constraints, and operational complexity need explicit planning—without legal advice or visa services."}</p><strong>{fa ? "هدف محصول: کاهش ابهام و کار پنهان" : "Product intent: reduce uncertainty and hidden labor"}</strong></article>
              <article><span className="context-number">02</span><div className="context-icon"><IntelligenceLayerIcon size={24} /></div><h3>{fa ? "زمینهٔ بین‌المللی" : "International applicant context"}</h3><p>{fa ? "قواعد متغیر کشورها، تفاوت مدارک، هزینه‌ها، زبان و اولویت‌های شخصی در یک مدل ثابت جا نمی‌شوند. منبع، تاریخ بازبینی و نیاز به تأیید باید برای هر توصیه قابل مشاهده باشد." : "Country-specific rules, document conventions, costs, language, and personal priorities do not fit one fixed model. Source, review date, and verification need should stay visible for every recommendation."}</p><strong>{fa ? "هدف محصول: تصمیم قابل پیگیری در چند کشور" : "Product intent: traceable decisions across countries"}</strong></article>
            </div>
          </div>
        </section>

        <section className="section responsible-section">
          <div className="shell">
            <SectionIntro eyebrow={fa ? "هوش مصنوعی مسئولانه" : "Responsible AI"} title={fa ? "متقاضی کنترل را از دست نمی‌دهد" : "The applicant never disappears from the decision"} body={c.trust} />
            <div className="commitments">
              {[
                [SimulatedIcon, fa ? "مرز نسخهٔ نمایشی" : "Demo boundary", fa ? "دادهٔ نمونه و نبود اتصال زنده مشخص است." : "Illustrative data and no live connection are explicit."],
                [RiskIcon, fa ? "بدون تضمین" : "No guarantee", fa ? "پذیرش یا احتمال عددی ساخته نمی‌شود." : "No admission guarantee or numeric probability is invented."],
                [ProvenanceIcon, fa ? "شواهد قابل مشاهده" : "Visible evidence", fa ? "منبع، قاعده و تاریخ بررسی پنهان نمی‌ماند." : "Sources, rules, and review dates remain inspectable."],
                [ApplicantProfileIcon, fa ? "کنترل متقاضی" : "Applicant control", fa ? "تصمیم و تأیید نهایی با متقاضی است." : "Decisions and final approval stay with the applicant."],
                [NarrativeIcon, fa ? "اصالت نویسندگی" : "Authorship integrity", fa ? "مالکیت متن و نقش هوش مصنوعی روشن می‌ماند." : "Text ownership and AI involvement remain explicit."],
              ].map(([Icon, title, body]) => (
                <article key={String(title)}><span><Icon size={20} /></span><h3>{title as string}</h3><p>{body as string}</p></article>
              ))}
            </div>
          </div>
        </section>

        <section className="section faq-section">
          <div className="shell faq-shell">
            <SectionIntro eyebrow={fa ? "پرسش‌های روشن" : "Clear answers"} title={fa ? "پیش از ورود به نسخهٔ نمایشی" : "Before you enter the demo"} />
            <div className="faq-list">
              {faqs.map(([question, answer], index) => (
                <details key={question} open={index === 0}>
                  <summary><span>{String(index + 1).padStart(2, "0")}</span>{question}</summary>
                  <p>{answer}</p>
                </details>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />
        </section>

        <section className="section final-cta-section">
          <div className="shell final-cta-inner">
            <h2>{fa ? "مسیر کامل اپلای را در یک فضای کار ببینید." : "See the whole application journey in one workspace."}</h2>
            <p>{fa ? "با پروفایل نمونهٔ سارا شروع کنید و شواهد، ابهام و اقدام بعدی را در کنار هم ببینید." : "Start with Sara’s illustrative profile and inspect the evidence, uncertainty, and next action together."}</p>
            <Link className="btn primary" href={`/${locale}/demo`} prefetch={false}>{c.hero.primary}<ChevronInlineEndIcon size={16} /></Link>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
