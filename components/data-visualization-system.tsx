import type { CSSProperties, ReactNode } from "react";
import { dataMode } from "@/data/demo";
import type { Locale } from "@/lib/i18n";
import {
  buildDeadlineHorizon,
  buildDocumentReadiness,
  buildFundingStack,
  deadlineVisualizationData,
  documentVisualizationData,
  journeyVisualizationData,
  normalizeOfferPreferences,
  offerVisualizationData,
  portfolioVisualizationData,
  readinessVisualizationData,
} from "@/lib/visualization-data";
import {
  ApplicationStatusIcon,
  DocumentVaultIcon,
  EvidenceIcon,
  SimulatedIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";

type TableCell = string | number;

function ChartFrame({ id, question, subtitle, summary, headers, rows, tableLabel, children, fa }: { id: string; question: string; subtitle: string; summary: string; headers: string[]; rows: TableCell[][]; tableLabel: string; children: ReactNode; fa: boolean }) {
  return (
    <section className="data-viz-frame" aria-labelledby={`${id}-title`} data-data-mode={dataMode}>
      <header><div><h3 id={`${id}-title`}>{question}</h3><p className="metadata"><SimulatedIcon size={14} />{subtitle}</p></div><span>{fa ? "پرسش → تصویر → خلاصه → داده" : "Question → visual → summary → data"}</span></header>
      <div className="data-viz-plot" role="img" aria-labelledby={`${id}-title`} aria-describedby={`${id}-summary`}>{children}</div>
      <p className="data-viz-summary" id={`${id}-summary`}>{summary}</p>
      <details className="data-viz-table"><summary>{tableLabel}</summary><div><table><caption className="sr-only">{tableLabel}</caption><thead><tr>{headers.map((header) => <th scope="col" key={header}>{header}</th>)}</tr></thead><tbody>{rows.map((row, rowIndex) => <tr key={rowIndex}>{row.map((cell, cellIndex) => cellIndex === 0 ? <th scope="row" key={cellIndex}>{cell}</th> : <td key={cellIndex}><bdi>{cell}</bdi></td>)}</tr>)}</tbody></table></div></details>
    </section>
  );
}

export function VisualizationEmptyState({ question, message, fa = false }: { question: string; message: string; fa?: boolean }) {
  return <section className="data-viz-empty" role="status"><EvidenceIcon size={24} /><div><strong>{question}</strong><p>{message}</p><span><SimulatedIcon size={13} />{fa ? "داده‌ای برای نمایش وجود ندارد" : "No data available to visualize"}</span></div></section>;
}

const toneForPortfolio = (label: string) => ({
  Reach: "future", Target: "current", Safer: "verified", Strong: "verified", Possible: "attention", Limited: "risk",
  High: "risk", Medium: "attention", Low: "verified", Verified: "verified", Conditional: "attention", Ambiguous: "risk",
  Italy: "country-a", Germany: "country-b", Sweden: "country-c",
}[label] ?? "neutral");

export function DataVisualizationSystem({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const t = (en: string, persian: string) => fa ? persian : en;
  const source = t("Illustrative demo dataset · reviewed 15 Jul 2026", "دادهٔ نمونهٔ نمایشی · بازبینی ۲۴ تیر ۱۴۰۵");
  const funding = buildFundingStack(28_000, "EUR / year", [
    { label: "Available personal budget", amount: 12_000, unit: "EUR / year", kind: "personal" },
    { label: "Potential funding", amount: 6_000, unit: "EUR / year", kind: "potential" },
  ]);
  const documents = buildDocumentReadiness(documentVisualizationData);
  const deadlines = buildDeadlineHorizon(deadlineVisualizationData, "2026-12-01");
  const offers = normalizeOfferPreferences(offerVisualizationData);
  const horizons = ["30 days", "60 days", "90 days", "Later"] as const;
  const statusFa: Record<string, string> = { Verified: "تأییدشده", Attention: "نیازمند توجه", "Material gap": "شکاف مهم", Ready: "آماده", Review: "بازبینی", Missing: "ناقص", Expired: "منقضی", "On track": "در مسیر", "Material risk": "ریسک مهم" };
  const offerFieldFa: Record<string, string> = { tuition: "شهریه", stipend: "کمک‌هزینه", exposure: "مواجهه", deadline: "مهلت" };

  return (
    <section className="data-viz-system" id="data-visualization" aria-labelledby="data-viz-system-title">
      <header><span className="kicker">{t("Data visualization language", "زبان مصورسازی داده")}</span><h2 id="data-viz-system-title">{t("Charts that answer decisions—not decorate dashboards", "نمودارهایی برای پاسخ به تصمیم، نه تزئین داشبورد")}</h2><p>{t("Every specimen starts with a user question and ends with an accessible table of the same illustrative values.", "هر نمونه با پرسش کاربر آغاز و با جدول دسترس‌پذیر همان داده‌های نمونه پایان می‌یابد.")}</p></header>

      <div className="data-viz-grid">
        <ChartFrame id="journey-viz" fa={fa} question={t("Where is Sara in the applicant journey?", "سارا در کجای مسیر متقاضی قرار دارد؟")} subtitle={source} summary={t("Readiness is complete; Discovery is the named current stage, with four later stages still ahead.", "آمادگی تکمیل شده و جست‌وجو مرحلهٔ جاری نام‌دار است؛ چهار مرحلهٔ بعدی هنوز پیش روست.")} tableLabel={t("View journey data", "نمایش داده‌های مسیر")} headers={[t("Stage", "مرحله"), t("State", "وضعیت")]} rows={journeyVisualizationData.map((item) => [fa ? item.labelFa : item.label, item.state === "complete" ? t("Completed", "تکمیل‌شده") : item.state === "current" ? t("Current", "جاری") : t("Next", "بعدی")])}>
          <ol className="viz-journey">{journeyVisualizationData.map((item, index) => <li className={item.state} aria-current={item.state === "current" ? "step" : undefined} key={item.id}><i>{item.state === "complete" ? <VerifiedIcon size={14} /> : index + 1}</i><span><strong>{fa ? item.labelFa : item.label}</strong><small>{item.state === "complete" ? t("Completed", "تکمیل‌شده") : item.state === "current" ? t("Current stage", "مرحلهٔ جاری") : t("Next", "بعدی")}</small></span></li>)}</ol>
        </ChartFrame>

        <ChartFrame id="readiness-viz" fa={fa} question={t("Which evidence is ready, and which gaps need lead time?", "کدام شواهد آماده‌اند و کدام شکاف‌ها به زمان نیاز دارند؟")} subtitle={source} summary={t("Transcript and language evidence are verified. Portfolio evidence is the largest material gap and needs 14–21 days.", "ریز‌نمرات و مدرک زبان تأیید شده‌اند. شواهد نمونه‌کار بزرگ‌ترین شکاف مهم است و ۱۴ تا ۲۱ روز زمان می‌خواهد.")} tableLabel={t("View readiness data", "نمایش داده‌های آمادگی")} headers={[t("Evidence item", "مورد شواهد"), t("Completeness", "تکمیل"), t("Evidence state", "وضعیت شواهد"), t("Lead time", "زمان لازم")]} rows={readinessVisualizationData.map((item) => [fa ? item.labelFa : item.label, `${item.value}%`, fa ? item.stateFa : item.state, fa ? item.leadTimeFa : item.leadTime])}>
          <div className="viz-readiness">{readinessVisualizationData.map((item) => <article key={item.id}><div><strong>{fa ? item.labelFa : item.label}</strong><span className={`viz-state-label ${item.state === "Verified" ? "verified" : item.state === "Attention" ? "attention" : "risk"}`}>{item.state === "Verified" ? <VerifiedIcon size={14} /> : <WarningIcon size={14} />}{fa ? item.stateFa : item.state}</span></div><div className="viz-bar-track"><i className={item.state === "Verified" ? "verified" : item.state === "Attention" ? "attention" : "risk"} style={{ inlineSize: `${item.value}%` }} /><b><bdi>{item.value}%</bdi></b></div><small>{t("Lead time", "زمان لازم")}: <bdi>{fa ? item.leadTimeFa : item.leadTime}</bdi></small></article>)}</div>
        </ChartFrame>

        <ChartFrame id="portfolio-viz" fa={fa} question={t("Where is the current portfolio concentrated?", "سبد فعلی در کجا متمرکز است؟")} subtitle={source} summary={t("Three of five programs are targets and three are in Italy. Strategic categories are descriptive planning labels, while eligibility risk remains separate.", "سه دوره از پنج دوره هدف و سه دوره در ایتالیا هستند. دسته‌های راهبردی برچسب برنامه‌ریزی توصیفی‌اند و ریسک شرایط جدا می‌ماند.")} tableLabel={t("View portfolio balance data", "نمایش داده‌های توازن سبد")} headers={[t("Dimension", "بُعد"), t("Segment", "بخش"), t("Programs", "دوره‌ها")]} rows={portfolioVisualizationData.flatMap((row) => row.segments.map((segment) => [fa ? row.dimensionFa : row.dimension, fa ? segment.labelFa : segment.label, segment.value]))}>
          <div className="viz-portfolio-matrix">{portfolioVisualizationData.map((row) => <article key={row.dimension}><strong>{fa ? row.dimensionFa : row.dimension}</strong><div>{row.segments.map((segment) => <span className={toneForPortfolio(segment.label)} style={{ flexGrow: segment.value }} key={segment.label}><b>{fa ? segment.labelFa : segment.label}</b><small>{segment.value} / 5</small></span>)}</div></article>)}</div>
          <ol className="viz-portfolio-mobile">{portfolioVisualizationData.map((row) => <li key={row.dimension}><strong>{fa ? row.dimensionFa : row.dimension}</strong><span>{row.segments.map((segment) => `${fa ? segment.labelFa : segment.label}: ${segment.value}`).join(fa ? " · " : " · ")}</span></li>)}</ol>
          <div className="viz-deadline-concentration"><span>{t("Deadline concentration", "تمرکز مهلت‌ها")}</span>{[[t("Dec", "دسامبر"), 3], [t("Jan", "ژانویه"), 1], [t("Feb", "فوریه"), 1]].map(([month, value]) => <i style={{ "--count": value } as CSSProperties} key={month}><b>{value}</b><small>{month}</small></i>)}</div>
        </ChartFrame>

        <ChartFrame id="funding-viz" fa={fa} question={t("How much illustrative annual exposure remains uncovered?", "چه مقدار از مواجههٔ سالانهٔ نمونه هنوز پوشش ندارد؟")} subtitle={`${source} · ${funding.unit}`} summary={t("€18,000 of €28,000 is represented by personal budget and potential funding; €10,000 remains illustrative exposure. Obligations and dependencies still require separate verification.", "از ۲۸٬۰۰۰ یورو، ۱۸٬۰۰۰ یورو با بودجهٔ شخصی و تأمین مالی احتمالی پوشش داده شده و ۱۰٬۰۰۰ یورو مواجههٔ نمونه باقی می‌ماند. تعهدها و وابستگی‌ها جداگانه نیازمند بررسی‌اند.")} tableLabel={t("View funding stack data", "نمایش داده‌های پشتهٔ مالی")} headers={[t("Coverage source", "منبع پوشش"), t("Amount", "مبلغ"), t("Unit", "واحد"), t("Status", "وضعیت")]} rows={[[t("Available personal budget", "بودجهٔ شخصی در دسترس"), "€12,000", funding.unit, t("Applicant-entered", "واردشده توسط متقاضی")], [t("Potential funding", "تأمین مالی احتمالی"), "€6,000", funding.unit, t("Verify award", "نیازمند تأیید")], [t("Remaining exposure", "مواجههٔ باقی‌مانده"), "€10,000", funding.unit, t("Uncovered", "بدون پوشش")]]}>
          <div className="viz-funding"><div className="viz-funding-total"><span>{t("Illustrative annual cost", "هزینهٔ سالانهٔ نمونه")}</span><strong><bdi>€28,000</bdi></strong></div><div className="viz-funding-stack" aria-hidden="true">{funding.segments.map((segment) => <i className={segment.kind} style={{ inlineSize: `${segment.percentage}%` }} key={segment.label} />)}<i className="remaining" style={{ inlineSize: `${funding.remainingPercentage}%` }} /></div><div className="viz-funding-legend"><span className="personal"><i />{t("Personal budget", "بودجهٔ شخصی")}<bdi>€12,000</bdi></span><span className="potential"><i />{t("Potential funding · verify", "تأمین مالی احتمالی · بررسی")}<bdi>€6,000</bdi></span><span className="remaining"><i />{t("Remaining exposure", "مواجههٔ باقی‌مانده")}<bdi>€10,000</bdi></span></div><div className="viz-funding-conditions"><p><WarningIcon size={15} /><span><strong>{t("Obligation", "تعهد")}</strong>{t("No return-home obligation stated; verify official terms.", "تعهد بازگشت ذکر نشده؛ شرایط رسمی بررسی شود.")}</span></p><p><EvidenceIcon size={15} /><span><strong>{t("Dependency", "وابستگی")}</strong>{t("Potential funding depends on admission and income-year evidence.", "تأمین مالی احتمالی به پذیرش و مدرک سال درآمد وابسته است.")}</span></p></div></div>
        </ChartFrame>

        <ChartFrame id="documents-viz" fa={fa} question={t("Which document issues block the next review?", "کدام مسئلهٔ مدرک، بازبینی بعدی را مسدود می‌کند؟")} subtitle={source} summary={t("Seven documents are ready. The missing Algorithms course description blocks one eligibility review; the internship translation needs review but is not blocking.", "هفت مدرک آماده‌اند. شرح درس الگوریتم‌ها ناقص است و یک بررسی شرایط را مسدود می‌کند؛ ترجمهٔ کارآموزی نیازمند بازبینی است اما مسدودکننده نیست.")} tableLabel={t("View document readiness data", "نمایش داده‌های آمادگی مدارک")} headers={[t("Status or issue", "وضعیت یا مسئله"), t("Count / document", "تعداد / مدرک"), t("Consequence", "پیامد")]} rows={[...documents.counts.map((item) => [fa ? (statusFa[item.status] ?? item.status) : item.status, item.count, t("Grouped count", "تعداد گروهی")]), ...documents.issues.map((item) => [fa ? (statusFa[item.status] ?? item.status) : item.status, fa ? (item.titleFa ?? item.title) : item.title, fa ? (item.consequenceFa ?? item.consequence ?? "—") : (item.consequence ?? "—")])]}>
          <div className="viz-documents"><div className="viz-document-counts">{documents.counts.map((item) => <article className={item.status.toLowerCase()} key={item.status}><DocumentVaultIcon size={18} /><span>{fa ? (statusFa[item.status] ?? item.status) : item.status}</span><strong>{item.count}</strong></article>)}</div><ol>{documents.issues.map((item, index) => <li key={item.id}><b>{index + 1}</b><span><strong>{fa ? (item.titleFa ?? item.title) : item.title}</strong><small>{fa ? (item.consequenceFa ?? item.consequence) : item.consequence}</small></span><em className={item.status.toLowerCase()}>{item.status === "Missing" ? <WarningIcon size={14} /> : <EvidenceIcon size={14} />}{fa ? (statusFa[item.status] ?? item.status) : item.status}</em></li>)}</ol></div>
        </ChartFrame>

        <ChartFrame id="deadlines-viz" fa={fa} question={t("Where do deadlines collide across the next 90 days?", "مهلت‌ها در ۹۰ روز آینده کجا با هم تداخل دارند؟")} subtitle={`${source} · ${t("Applicant timezone Europe/Rome", "منطقهٔ زمانی متقاضی Europe/Rome")}`} summary={t("Two deadlines collide on 18 December inside the first 30-day horizon. One is a material risk because both depend on applicant-controlled evidence.", "دو مهلت در ۱۸ دسامبر و در افق ۳۰روزه تداخل دارند. یکی ریسک مهم است چون هر دو به شواهد تحت کنترل متقاضی وابسته‌اند.")} tableLabel={t("View deadline horizon data", "نمایش داده‌های افق مهلت")} headers={[t("Deadline", "مهلت"), t("Date", "تاریخ"), t("Days away", "روز باقی‌مانده"), t("Horizon", "افق"), t("Risk", "ریسک"), t("Collision", "تداخل")]} rows={deadlines.map((item) => [fa ? (item.titleFa ?? item.title) : item.title, item.date, item.days, fa ? ({ "30 days": "۳۰ روز", "60 days": "۶۰ روز", "90 days": "۹۰ روز", Later: "بعدتر" }[item.bucket]) : item.bucket, fa ? (statusFa[item.risk] ?? item.risk) : item.risk, item.collision ? t("Yes", "بله") : t("No", "خیر")])}>
          <div className="viz-deadline-horizon">{horizons.map((horizon) => <section key={horizon}><header><strong><bdi>{horizon === "Later" ? "90+" : horizon.replace(" days", "")}</bdi></strong><span>{horizon === "Later" ? t("Later", "بعدتر") : t("day horizon", "روز")}</span></header><div>{deadlines.filter((item) => item.bucket === horizon).map((item) => <article className={item.risk === "Material risk" ? "risk" : item.risk === "Attention" ? "attention" : "on-track"} key={item.id}><time><bdi>{item.date.slice(5)}</bdi></time><strong>{fa ? (item.titleFa ?? item.title) : item.title}</strong><span>{item.risk === "On track" ? <VerifiedIcon size={14} /> : <WarningIcon size={14} />}{fa ? (statusFa[item.risk] ?? item.risk) : item.risk}</span>{item.collision ? <em><WarningIcon size={13} />{t("Collision", "تداخل")}</em> : null}</article>)}</div></section>)}</div>
        </ChartFrame>

        <ChartFrame id="offers-viz" fa={fa} question={t("How do raw offer terms compare with current weighted preferences?", "شرایط خام پذیرش‌ها در کنار ترجیح‌های وزن‌دار چگونه مقایسه می‌شوند؟")} subtitle={`${source} · ${t("Four visible applicant weights", "چهار وزن آشکار متقاضی")}`} summary={t("Politecnico Aurora has the highest relative preference under the current visible weights. Raw cost, stipend, exposure, and deadline values remain primary and must be verified.", "Politecnico Aurora با وزن‌های آشکار فعلی بیشترین ترجیح نسبی را دارد. مقادیر خام هزینه، کمک‌هزینه، مواجهه و مهلت همچنان اصلی و نیازمند بررسی‌اند.")} tableLabel={t("View raw offer comparison data", "نمایش داده‌های خام مقایسهٔ پذیرش")} headers={[t("Offer", "پذیرش"), t("Tuition", "شهریه"), t("Stipend", "کمک‌هزینه"), t("Total exposure", "مواجههٔ کل"), t("Deadline", "مهلت"), t("Weighted total", "جمع وزن‌دار"), t("Relative preference", "ترجیح نسبی")]} rows={offers.map((offer) => { const raw = fa ? (offer.rawFa ?? offer.raw) : offer.raw; return [offer.label, raw.tuition, raw.stipend, raw.exposure, raw.deadline, offer.weightedTotal, `${offer.relativePreference}%`]; })}>
          <div className="viz-offer-bars">{offers.map((offer) => <article key={offer.id}><span><strong>{offer.label}</strong><small>{t("Visible weighted total", "جمع وزن‌دار آشکار")}: {offer.weightedTotal}</small></span><div className="viz-bar-track"><i style={{ inlineSize: `${offer.relativePreference}%` }} /><b>{offer.relativePreference}%</b></div></article>)}</div>
          <div className="viz-offer-table"><table><caption className="sr-only">{t("Visible raw offer comparison", "مقایسهٔ آشکار شرایط خام پذیرش‌ها")}</caption><thead><tr><th scope="col">{t("Offer", "پذیرش")}</th><th scope="col">{t("Tuition", "شهریه")}</th><th scope="col">{t("Stipend", "کمک‌هزینه")}</th><th scope="col">{t("Exposure", "مواجهه")}</th><th scope="col">{t("Deadline", "مهلت")}</th></tr></thead><tbody>{offers.map((offer) => { const raw = fa ? (offer.rawFa ?? offer.raw) : offer.raw; return <tr key={offer.id}><th scope="row">{offer.label}</th><td>{raw.tuition}</td><td>{raw.stipend}</td><td>{raw.exposure}</td><td><bdi>{raw.deadline}</bdi></td></tr>; })}</tbody></table></div>
          <div className="viz-offer-mobile">{offers.map((offer) => { const raw = fa ? (offer.rawFa ?? offer.raw) : offer.raw; return <details key={offer.id}><summary>{offer.label}<span>{offer.relativePreference}%</span></summary><dl>{Object.entries(raw).map(([key, value]) => <div key={key}><dt>{fa ? (offerFieldFa[key] ?? key) : key}</dt><dd><bdi>{value}</bdi></dd></div>)}</dl></details>; })}</div>
          <p className="viz-preference-note"><ApplicationStatusIcon size={15} />{t("Relative preference reflects current applicant-set weights; it is not an outcome estimate.", "ترجیح نسبی بازتاب وزن‌های فعلی متقاضی است و برآورد نتیجه نیست.")}</p>
        </ChartFrame>
      </div>

      <VisualizationEmptyState fa={fa} question={t("What happens when a chart has no comparable data?", "وقتی نمودار دادهٔ قابل‌مقایسه ندارد چه می‌شود؟")} message={t("Show the missing input and next action instead of rendering zeroes or decorative placeholders.", "به‌جای صفرها یا جای‌نگهدار تزئینی، ورودی ناقص و اقدام بعدی را نشان دهید.")} />
    </section>
  );
}
