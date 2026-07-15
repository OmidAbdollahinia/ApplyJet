import Link from "next/link";
import {
  AmbiguousIcon,
  ApplicantProfileIcon,
  ApplicationManagerIcon,
  ApplicationStudioIcon,
  ChevronInlineEndIcon,
  EvidenceIcon,
  FundingIcon,
  IntelligenceLayerIcon,
  ProvenanceIcon,
  StrategyEngineIcon,
  VerifiedIcon,
} from "./icons";
import { getCopy, type Locale } from "@/lib/i18n";
import { PublicShell } from "./public-shell";

export function Home({ locale }: { locale: Locale }) {
  const c = getCopy(locale);
  const fa = locale === "fa";
  return (
    <PublicShell locale={locale}>
      <main id="main">
        <section className="hero">
          <div className="shell hero-grid">
            <div>
              <div className="eyebrow">{c.hero.eyebrow}</div>
              <h1>{c.hero.title}</h1>
              <p>{c.hero.body}</p>
              <div className="actions">
                <Link href={`/${locale}/demo`} className="btn primary">
                  {c.hero.primary}
                  <ChevronInlineEndIcon size={16} />
                </Link>
                <Link
                  href={`/${locale}/demo?onboarding=true`}
                  className="btn secondary"
                >
                  {c.hero.secondary}
                </Link>
              </div>
              <div className="disclosure">
                {fa
                  ? "این تجربه از تحلیل و داده‌های نمونه استفاده می‌کند؛ به سرویس دانشگاهی متصل نیست."
                  : "This experience uses simulated analysis and sample data. No university service is connected."}
              </div>
            </div>
            <div
              className="product-composition"
              aria-label={
                fa
                  ? "پیش‌نمایش محیط کاربری اپلای جت"
                  : "Apply Jet product interface preview"
              }
            >
              <div className="mock-window glass">
                <div className="mock-top">
                  <strong>
                    {fa ? "برنامهٔ اپلای سارا" : "Sara’s application plan"}
                  </strong>
                  <span className="status">{fa ? "در مسیر" : "On track"}</span>
                </div>
                <div className="mock-grid">
                  <div className="mock-card">
                    <strong>{fa ? "پیشرفت مسیر" : "Journey progress"}</strong>
                    <div className="ring" />
                  </div>
                  <div className="mock-card">
                    <strong>{fa ? "اقدام بعدی" : "Next action"}</strong>
                    <small>
                      {fa
                        ? "شرح درس الگوریتم‌ها را تکمیل کنید"
                        : "Complete Algorithms course evidence"}
                    </small>
                  </div>
                  <div className="mock-card">
                    <strong>
                      {fa ? "۳ پیشنهاد جدید" : "3 new recommendations"}
                    </strong>
                    <small>
                      {fa
                        ? "همراه با شواهد و ابهام‌ها"
                        : "With evidence and uncertainty"}
                    </small>
                  </div>
                  <div className="mock-card">
                    <strong>{fa ? "وضعیت مدارک" : "Document readiness"}</strong>
                    <small>
                      {fa
                        ? "۷ آماده · ۲ نیازمند اقدام"
                        : "7 ready · 2 need action"}
                    </small>
                  </div>
                </div>
              </div>
              <div className="float-card fc1">
                <FundingIcon size={16} />{" "}
                {fa ? "بورسیهٔ نمونه تطبیق یافت" : "Sample funding match"}
              </div>
              <div className="float-card fc2">
                <ProvenanceIcon size={16} />{" "}
                {fa ? "منبع و تاریخ بررسی" : "Source & review date"}
              </div>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="shell">
            <div className="section-head">
              <div>
                <div className="kicker">
                  {fa
                    ? "یک مسیر، نه ده‌ها ابزار"
                    : "One journey, not ten tools"}
                </div>
                <h2>
                  {fa
                    ? "از ابهام تا تصمیم، مرحله‌به‌مرحله"
                    : "From uncertainty to decision, one clear stage at a time"}
                </h2>
              </div>
              <p className="lead">
                {fa
                  ? "در هر مرحله می‌بینید کجا هستید، چه چیزی در خطر است و امروز چه کاری اهمیت دارد."
                  : "At every stage, see where you are, what is at risk, and what matters today."}
              </p>
            </div>
            <div className="journey">
              {c.journey.map((x, i) => (
                <div className="journey-step" key={x}>
                  <div className="dot">{i + 1}</div>
                  {x}
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="shell">
            <div className="section-head">
              <div>
                <div className="kicker">
                  {fa ? "چهار سامانهٔ هماهنگ" : "Four connected systems"}
                </div>
                <h2>
                  {fa
                    ? "یک فضای کار منسجم برای کل مسیر"
                    : "One coherent workspace for the full application journey"}
                </h2>
              </div>
            </div>
            <div className="cards">
              {c.systems.map((x, i) => {
                const Icon = [
                  StrategyEngineIcon,
                  ApplicationStudioIcon,
                  ApplicationManagerIcon,
                  IntelligenceLayerIcon,
                ][i];
                return (
                  <Link
                    href={`/${locale}/${["strategy-engine", "application-studio", "application-manager", "product"][i]}`}
                    className="card"
                    key={x}
                  >
                    <div className="card-icon">
                      <Icon />
                    </div>
                    <h3>{x}</h3>
                    <p>
                      {
                        [
                          fa
                            ? "از شناخت پروفایل تا ساخت سبد دوره‌ها"
                            : "From profile understanding to a balanced program portfolio",
                          fa
                            ? "مدارک و روایت منسجم با کنترل اصالت"
                            : "Documents and narrative with integrity controls",
                          fa
                            ? "مهلت‌ها، وابستگی‌ها و وضعیت درخواست‌ها"
                            : "Deadlines, dependencies, and application status",
                          fa
                            ? "قواعد، منابع، ابهام‌ها و اصلاحات"
                            : "Rules, sources, uncertainty, and corrections",
                        ][i]
                      }
                    </p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
        <section className="section dark">
          <div className="shell proof">
            <div>
              <div className="kicker">
                {fa ? "توصیهٔ توضیح‌پذیر" : "Explainable recommendations"}
              </div>
              <h2>
                {fa
                  ? "تنها «چه کاری» نه؛ «چرا» و «بر اساس چه مدرکی»"
                  : "Not only what to do—why, based on what, and with which uncertainty"}
              </h2>
              <p className="lead">
                {fa
                  ? "هر نتیجهٔ مهم داده‌های مؤثر، قاعدهٔ منبع، ابهام و اقدام بعدی را نشان می‌دهد."
                  : "Every important result can reveal the applicant data, source rule, uncertainty, and next action behind it."}
              </p>
            </div>
            <div className="recommendation">
              <span className="status">
                {fa ? "شرایط اولیه برقرار است" : "Preliminarily eligible"}
              </span>
              <h3>
                {fa
                  ? "MSc علوم داده · Politecnico Aurora"
                  : "MSc Data Science · Politecnico Aurora"}
              </h3>
              <p>
                {fa
                  ? "پیش‌نیازهای ریاضی و برنامه‌نویسی با ریزنمرات سارا هم‌راستا هستند. شرح رسمی یک درس هنوز باید بررسی شود."
                  : "Math and programming prerequisites align with Sara’s transcript. One official course description still requires verification."}
              </p>
              <div className="evidence-row">
                <EvidenceIcon />
                <div>
                  <strong>{fa ? "شواهد متقاضی" : "Applicant evidence"}</strong>
                  <br />
                  <small>
                    {fa
                      ? "۲۴ واحد مرتبط در ریزنمرات"
                      : "24 relevant credits in transcript"}
                  </small>
                </div>
              </div>
              <div className="evidence-row">
                <AmbiguousIcon />
                <div>
                  <strong>{fa ? "ابهام" : "Uncertainty"}</strong>
                  <br />
                  <small>
                    {fa
                      ? "هم‌ارزی درس الگوریتم‌ها نیازمند بررسی است"
                      : "Algorithms equivalency needs review"}
                  </small>
                </div>
              </div>
              <button className="btn secondary">
                {fa ? "نمایش شواهد" : "View evidence"}
              </button>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="shell">
            <div className="section-head">
              <div>
                <div className="kicker">
                  {fa
                    ? "اطلاعاتی که کنار هم معنا پیدا می‌کنند"
                    : "Context that works together"}
                </div>
                <h2>
                  {fa
                    ? "اپلای جت چه چیزهایی را درک می‌کند؟"
                    : "What Apply Jet understands"}
                </h2>
              </div>
            </div>
            <div className="cards">
              {[
                [ApplicantProfileIcon, fa ? "پیشینهٔ تحصیلی" : "Academic background"],
                [FundingIcon, fa ? "محدودیت مالی" : "Funding constraints"],
                [EvidenceIcon, fa ? "مدارک و قواعد" : "Documents and rules"],
                [
                  ApplicationManagerIcon,
                  fa ? "مهلت‌ها و وابستگی‌ها" : "Deadlines and dependencies",
                ],
              ].map(([Icon, label]) => (
                <div className="card" key={String(label)}>
                  <div className="card-icon">
                    <Icon />
                  </div>
                  <h3>{label as string}</h3>
                  <p>
                    {fa
                      ? "در کنار ملیت، هدف، زمان‌بندی و اولویت‌های شخصی شما."
                      : "Alongside nationality, goals, timing, and personal priorities."}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="shell proof">
            <div className="recommendation">
              <span className="status warn">
                {fa
                  ? "قضاوت انسانی پیشنهاد می‌شود"
                  : "Human review recommended"}
              </span>
              <h3>
                {fa
                  ? "تفسیر پیش‌نیاز مبهم"
                  : "Ambiguous prerequisite interpretation"}
              </h3>
              <p>
                {fa
                  ? "یک بررسی‌کننده باید محتوای درس و شیوهٔ ارزیابی را با متن رسمی دوره تطبیق دهد. خروجی مورد انتظار: تفسیر مستند و اقدام پیشنهادی."
                  : "A reviewer should compare course content and assessment with the official requirement. Expected output: a documented interpretation and recommended action."}
              </p>
            </div>
            <div>
              <div className="kicker">
                {fa
                  ? "انسان، جایی که اهمیت دارد"
                  : "People where judgment matters"}
              </div>
              <h2>
                {fa
                  ? "مقیاس هوشمند، بدون پنهان‌کردن قضاوت"
                  : "Intelligent scale without hiding consequential judgment"}
              </h2>
              <p className="lead">
                {fa
                  ? "کارهای تکراری می‌توانند خودکار شوند؛ ابهام، اصالت و تصمیم‌های حساس همچنان به قضاوت مسئولانه نیاز دارند."
                  : "Repeatable work can scale. Ambiguity, authenticity, and sensitive decisions still deserve accountable judgment."}
              </p>
            </div>
          </div>
        </section>
        <section className="section">
          <div className="shell proof">
            <div>
              <div className="kicker">
                {fa ? "اعتماد و اخلاق" : "Trust and ethics"}
              </div>
              <h2>
                {fa
                  ? "کنترل همیشه در دست متقاضی است"
                  : "The applicant stays in control"}
              </h2>
              <p className="lead">{c.trust}</p>
              {[
                fa ? "منابع قابل مشاهده" : "Visible sources",
                fa ? "مرز روشن نسخهٔ نمایشی" : "Clear demo boundaries",
                fa ? "کنترل اصالت نوشته" : "Authorship and integrity controls",
              ].map((x) => (
                <p key={x}>
                  <VerifiedIcon size={16} /> {x}
                </p>
              ))}
            </div>
            <div className="recommendation">
              <ProvenanceIcon size={42} />
              <h3>
                {fa ? "این نسخه چه کاری نمی‌کند" : "What this demo does not do"}
              </h3>
              <p>
                {fa
                  ? "ارسال درخواست، دریافت دادهٔ زنده، مشاورهٔ حقوقی یا محاسبهٔ احتمال پذیرش."
                  : "Submit applications, retrieve live admissions data, provide legal advice, or calculate admission probabilities."}
              </p>
            </div>
          </div>
        </section>
        <section className="section dark">
          <div className="shell" style={{ textAlign: "center" }}>
            <h2>
              {fa
                ? "مسیر اپلای خود را یک‌جا ببینید."
                : "See your whole application journey in one place."}
            </h2>
            <p className="lead" style={{ margin: "0 auto 28px" }}>
              {fa
                ? "با پروفایل نمونهٔ سارا شروع کنید و تجربهٔ کامل محصول را ببینید."
                : "Start with Sara’s sample profile and explore the connected product experience."}
            </p>
            <Link className="btn primary" href={`/${locale}/demo`}>
              {c.hero.primary}
              <ChevronInlineEndIcon size={16} />
            </Link>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
