"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { CatalogCoverage, CatalogDataMode, CursorPage, Institution, Program, StudyLevel } from "@/lib/catalog/types";
import type { Locale } from "@/lib/i18n";
import { normalizeCatalogText } from "@/lib/catalog/repository";
import styles from "./catalog-system.module.css";

const levelLabel: Record<StudyLevel, [string, string]> = {
  short_cycle: ["Short-cycle", "دورهٔ کوتاه آموزش عالی"],
  bachelor: ["Bachelor’s", "کارشناسی"],
  master: ["Master’s", "کارشناسی ارشد"],
  doctorate: ["Doctorate", "دکتری"],
};

const confidenceLabel = (value: number, fa: boolean) => value >= 0.8
  ? (fa ? "اطمینان بالا" : "High confidence")
  : value >= 0.6
    ? (fa ? "اطلاعات جزئی" : "Partial information")
    : (fa ? "نیازمند بررسی" : "Needs verification");

const formatTuition = (value: number | undefined, fa: boolean) => {
  if (value === undefined) return fa ? "ناموجود" : "Not available";
  if (value === 0) return fa ? "بدون شهریهٔ ثبت‌شده" : "No tuition recorded";
  return new Intl.NumberFormat(fa ? "fa-IR" : "en", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
};

const unavailable = (fa: boolean) => fa ? "ناموجود" : "Not available";

const formatEvidenceDate = (value: string | undefined, fa: boolean) => {
  if (!value) return unavailable(fa);
  return new Intl.DateTimeFormat(fa ? "fa-IR" : "en", { dateStyle: "medium" }).format(new Date(value));
};

export function SampleDisclosure({ locale, dataMode = "illustrative-demo" }: { locale: Locale; dataMode?: CatalogDataMode }) {
  const fa = locale === "fa";
  const sourceBacked = dataMode === "source-backed-catalog";
  const userProvided = dataMode === "user-provided";
  return (
    <aside className={styles.disclosure} data-data-mode={dataMode}>
      <span>{sourceBacked ? (fa ? "فهرست مبتنی بر منبع" : "Source-backed catalog") : userProvided ? (fa ? "دادهٔ متقاضی" : "Applicant-provided data") : (fa ? "دادهٔ نمونه" : "Illustrative data")}</span>
      <p>{sourceBacked
        ? (fa ? "نام دانشگاه‌ها و دوره‌ها از منابع باز ثبت‌شده آمده‌اند. جزئیات ناقص پنهان نمی‌شوند و پیش از اقدام باید در صفحهٔ رسمی بررسی شوند." : "University and program names come from registered open sources. Missing details remain visible and must be verified on the official page before acting.")
        : userProvided
          ? (fa ? "فرم تأییدشده منبع حقیقت برآورد است. پیشنهادهای رزومه تا زمانی که شما آن‌ها را بررسی نکنید تأییدشده محسوب نمی‌شوند." : "The confirmed form is the estimator’s source of truth. Resume suggestions remain unconfirmed until you review them.")
          : (fa ? "نام دانشگاه‌ها، دوره‌ها، شرایط و برآوردها ساختگی‌اند. این سطح محصول و قراردادهای داده را نشان می‌دهد، نه اطلاعات جاری پذیرش." : "University, program, requirement, and estimate records are fictional. This demonstrates the product and data contracts—not current admissions information.")}</p>
    </aside>
  );
}

function CatalogHero({ locale, institutions, programs, coverage }: { locale: Locale; institutions: Institution[]; programs: Program[]; coverage?: CatalogCoverage }) {
  const fa = locale === "fa";
  const countries = coverage?.countries ?? new Set(institutions.map((institution) => institution.countryCode)).size;
  const levels = new Set(programs.map((program) => program.studyLevel)).size;
  return (
    <header className={styles.hero}>
      <div>
        <span className={styles.eyebrow}>{fa ? "لایهٔ اطلاعات · فهرست قابل رهگیری" : "Intelligence layer · Traceable catalog"}</span>
        <h1>{fa ? "دانشگاه را پیدا کنید. دوره‌هایش را ببینید. منبع را گم نکنید." : "Find a university. See its programs. Keep the source in view."}</h1>
        <p>{fa ? "جست‌وجوی پایه با نام دانشگاه و دوره شروع می‌شود. جزئیات ناقص پنهان نمی‌شوند؛ به‌عنوان دادهٔ جزئی علامت می‌خورند تا بعداً کامل شوند." : "The catalog starts with university and program names. Incomplete details stay visible as partial records that can be improved later."}</p>
        <div className={styles.heroActions}>
          <Link className={styles.primaryAction} href={`/${locale}/estimator`}>{fa ? "اجرای برآورد شفاف" : "Run transparent estimate"}</Link>
          <Link className={styles.secondaryAction} href={`/${locale}/profile`}>{fa ? "تکمیل پروفایل" : "Complete profile"}</Link>
        </div>
      </div>
      <dl className={styles.metrics} aria-label={fa ? "پوشش فهرست" : "Catalog coverage"}>
        <div><dt>{fa ? "دانشگاه" : "Universities"}</dt><dd>{(coverage?.institutions ?? institutions.length).toLocaleString(fa ? "fa-IR" : "en")}</dd></div>
        <div><dt>{fa ? "دوره" : "Programs"}</dt><dd>{(coverage?.programs ?? programs.length).toLocaleString(fa ? "fa-IR" : "en")}</dd></div>
        <div><dt>{fa ? "کشور" : "Countries"}</dt><dd>{countries.toLocaleString(fa ? "fa-IR" : "en")}</dd></div>
        <div><dt>{fa ? "سطح تحصیل" : "Study levels"}</dt><dd>{levels.toLocaleString(fa ? "fa-IR" : "en")}</dd></div>
      </dl>
    </header>
  );
}

export function CatalogExplorer({ locale, institutions, programs, coverage }: { locale: Locale; institutions: Institution[]; programs: Program[]; coverage?: CatalogCoverage }) {
  const fa = locale === "fa";
  const live = coverage?.dataMode === "source-backed-catalog";
  const [mode, setMode] = useState<"universities" | "programs">("universities");
  const [query, setQuery] = useState("");
  const [country, setCountry] = useState("");
  const [level, setLevel] = useState<StudyLevel | "">("");
  const [institutionPage, setInstitutionPage] = useState<CursorPage<Institution>>({ items: institutions, total: coverage?.institutions ?? institutions.length, nextCursor: null, dataMode: coverage?.dataMode ?? "illustrative-demo" });
  const [programPage, setProgramPage] = useState<CursorPage<Program>>({ items: programs, total: coverage?.programs ?? programs.length, nextCursor: null, dataMode: coverage?.dataMode ?? "illustrative-demo" });
  const [loading, setLoading] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const countries = useMemo(() => coverage
    ? coverage.byCountry.map((item) => [item.countryCode, item.country] as const)
    : [...new Map(institutions.map((item) => [item.countryCode, item.country])).entries()], [coverage, institutions]);
  const visibleInstitutions = live ? institutionPage.items : institutions;
  const visiblePrograms = live ? programPage.items : programs;
  const programCount = useMemo(() => new Map(institutions.map((institution) => [institution.id, programs.filter((program) => program.institutionId === institution.id).length])), [institutions, programs]);
  const institutionMap = useMemo(() => new Map(visibleInstitutions.map((institution) => [institution.id, institution])), [visibleInstitutions]);
  const normalizedQuery = normalizeCatalogText(query);

  useEffect(() => {
    if (!live) return;
    const controller = new AbortController();
    const timer = window.setTimeout(async () => {
      setLoading(true);
      setLoadError(false);
      const params = new URLSearchParams({ limit: "20" });
      if (query.trim()) params.set("query", query.trim());
      if (country) params.set("country", country);
      if (mode === "programs" && level) params.set("level", level);
      try {
        const response = await fetch(`/api/v1/${mode}?${params}`, { signal: controller.signal });
        if (!response.ok) throw new Error(`Catalog request failed with ${response.status}`);
        const page = await response.json() as CursorPage<Institution> | CursorPage<Program>;
        if (mode === "universities") setInstitutionPage(page as CursorPage<Institution>);
        else setProgramPage(page as CursorPage<Program>);
      } catch (error) {
        if (!(error instanceof DOMException && error.name === "AbortError")) setLoadError(true);
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }, 220);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [country, level, live, mode, query]);

  const loadMore = async () => {
    const current = mode === "universities" ? institutionPage : programPage;
    if (!current.nextCursor) return;
    setLoading(true);
    setLoadError(false);
    const params = new URLSearchParams({ limit: "20", cursor: current.nextCursor });
    if (query.trim()) params.set("query", query.trim());
    if (country) params.set("country", country);
    if (mode === "programs" && level) params.set("level", level);
    try {
      const response = await fetch(`/api/v1/${mode}?${params}`);
      if (!response.ok) throw new Error(`Catalog request failed with ${response.status}`);
      if (mode === "universities") {
        const next = await response.json() as CursorPage<Institution>;
        setInstitutionPage({ ...next, items: [...institutionPage.items, ...next.items] });
      } else {
        const next = await response.json() as CursorPage<Program>;
        setProgramPage({ ...next, items: [...programPage.items, ...next.items] });
      }
    } catch {
      setLoadError(true);
    } finally {
      setLoading(false);
    }
  };

  const shownInstitutions = visibleInstitutions.filter((institution) => {
    if (live) return true;
    const haystack = normalizeCatalogText([institution.canonicalName, ...institution.aliases, institution.city, institution.country.en].join(" "));
    return (!normalizedQuery || haystack.includes(normalizedQuery)) && (!country || institution.countryCode === country);
  });
  const shownPrograms = visiblePrograms.filter((program) => {
    if (live) return true;
    const institution = institutionMap.get(program.institutionId);
    const haystack = normalizeCatalogText([program.canonicalTitle, program.field.en, program.field.fa, institution?.canonicalName ?? "", program.city].join(" "));
    return (!normalizedQuery || haystack.includes(normalizedQuery))
      && (!country || institution?.countryCode === country)
      && (!level || program.studyLevel === level);
  });

  return (
    <div className={styles.catalogRoot}>
      <CatalogHero locale={locale} institutions={institutions} programs={programs} coverage={coverage} />
      <SampleDisclosure locale={locale} dataMode={coverage?.dataMode} />
      <section className={styles.workspace} aria-labelledby="catalog-results-heading">
        <div className={styles.modeTabs} role="tablist" aria-label={fa ? "نوع فهرست" : "Catalog type"}>
          <button role="tab" aria-selected={mode === "universities"} onClick={() => setMode("universities")}>{fa ? "دانشگاه‌ها" : "Universities"}<span>{coverage?.institutions ?? institutions.length}</span></button>
          <button role="tab" aria-selected={mode === "programs"} onClick={() => setMode("programs")}>{fa ? "دوره‌ها" : "Programs"}<span>{coverage?.programs ?? programs.length}</span></button>
        </div>
        <div className={styles.filters}>
          <label className={styles.searchField}>
            <span>{fa ? "جست‌وجو" : "Search"}</span>
            <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder={mode === "universities" ? (fa ? "نام دانشگاه، شهر یا کشور" : "University, city, or country") : (fa ? "نام دوره، دانشگاه یا رشته" : "Program, university, or field")} />
          </label>
          <label><span>{fa ? "کشور" : "Country"}</span><select value={country} onChange={(event) => setCountry(event.target.value)}><option value="">{fa ? "همهٔ کشورها" : "All countries"}</option>{countries.map(([code, name]) => <option value={code} key={code}>{name[fa ? "fa" : "en"]}</option>)}</select></label>
          {mode === "programs" ? <label><span>{fa ? "سطح" : "Level"}</span><select value={level} onChange={(event) => setLevel(event.target.value as StudyLevel | "")}><option value="">{fa ? "همهٔ سطوح" : "All levels"}</option>{(Object.keys(levelLabel) as StudyLevel[]).map((value) => <option value={value} key={value}>{levelLabel[value][fa ? 1 : 0]}</option>)}</select></label> : null}
        </div>
        <div className={styles.resultsHeading}>
          <div><span className={styles.eyebrow}>{loading ? (fa ? "در حال جست‌وجو" : "Searching") : (fa ? "نتایج قابل جست‌وجو" : "Searchable results")}</span><h2 id="catalog-results-heading">{mode === "universities" ? (fa ? `${institutionPage.total} دانشگاه` : `${institutionPage.total.toLocaleString()} universities`) : (fa ? `${programPage.total} دوره` : `${programPage.total.toLocaleString()} programs`)}</h2></div>
          <button type="button" onClick={() => { setQuery(""); setCountry(""); setLevel(""); }}>{fa ? "پاک‌کردن فیلترها" : "Clear filters"}</button>
        </div>
        {mode === "universities" ? (
          <div className={styles.cardGrid}>
            {shownInstitutions.map((institution) => (
              <article className={styles.catalogCard} key={institution.id}>
                <div className={styles.cardTop}><span className={styles.recordType}>{fa ? "دانشگاه" : "University"}</span><span className={styles.quality} data-tone={institution.identityConfidence >= 0.8 ? "verified" : "partial"}>{confidenceLabel(institution.identityConfidence, fa)}</span></div>
                <h3><bdi dir="auto">{institution.canonicalName}</bdi></h3>
                <p>{institution.city} · {institution.country[fa ? "fa" : "en"]}</p>
                <dl className={styles.cardFacts}><div><dt>{fa ? "دوره‌های ثبت‌شده" : "Cataloged programs"}</dt><dd>{institution.programCount ?? programCount.get(institution.id) ?? 0}</dd></div><div><dt>{fa ? "کامل‌بودن رکورد" : "Record completeness"}</dt><dd>{Math.round(institution.completeness * 100)}%</dd></div></dl>
                <div className={styles.sourceLine}><span>{fa ? "منبع" : "Source"}</span><strong>{institution.sources[0]?.sourceName}</strong></div>
                <Link className={styles.cardLink} href={`/${locale}/catalog/universities/${institution.id}`}>{fa ? "دیدن دانشگاه و دوره‌ها" : "View university and programs"}</Link>
              </article>
            ))}
          </div>
        ) : (
          <div className={styles.programList}>
            {shownPrograms.map((program) => {
              const institution = institutionMap.get(program.institutionId);
              return (
                <article className={styles.programCard} key={program.id}>
                  <div className={styles.programIdentity}><span className={styles.recordType}>{levelLabel[program.studyLevel][fa ? 1 : 0]}</span><h3><bdi dir="auto">{program.canonicalTitle}</bdi></h3><p><bdi dir="auto">{institution?.canonicalName ?? program.institutionName}</bdi> · {program.field[fa ? "fa" : "en"]}</p></div>
                  <dl className={styles.programFacts}><div><dt>{fa ? "زبان" : "Language"}</dt><dd>{program.languages.length ? program.languages.join(", ") : (fa ? "ناموجود" : "Not available")}</dd></div><div><dt>{fa ? "مدت" : "Duration"}</dt><dd>{program.durationMonths ? (fa ? `${program.durationMonths} ماه` : `${program.durationMonths} months`) : (fa ? "ناموجود" : "Not available")}</dd></div><div><dt>{fa ? "شهریهٔ سالانه" : "Annual tuition"}</dt><dd>{formatTuition(program.tuitionAnnualEur, fa)}</dd></div></dl>
                  <div className={styles.programActions}><span className={styles.quality} data-tone={program.completeness >= 0.7 ? "verified" : "partial"}>{confidenceLabel(program.completeness, fa)}</span><Link className={styles.cardLink} href={`/${locale}/catalog/programs/${program.id}`}>{fa ? "جزئیات و شرایط" : "Details and requirements"}</Link></div>
                </article>
              );
            })}
          </div>
        )}
        {(mode === "universities" ? shownInstitutions.length : shownPrograms.length) === 0 ? <div className={styles.empty}><h3>{fa ? "نتیجه‌ای پیدا نشد" : "No matching records"}</h3><p>{fa ? "یک فیلتر را حذف کنید. رکورد ناقص از فهرست پنهان نشده است." : "Remove one filter. Partial records have not been hidden from the catalog."}</p></div> : null}
        {loadError ? <div className={styles.empty} role="alert"><h3>{fa ? "جست‌وجو موقتاً در دسترس نیست" : "Search is temporarily unavailable"}</h3><p>{fa ? "اتصال پایگاه داده را بررسی و دوباره تلاش کنید." : "Check the database connection and try again."}</p></div> : null}
        {live && (mode === "universities" ? institutionPage.nextCursor : programPage.nextCursor) ? <button className={styles.loadMore} type="button" disabled={loading} onClick={loadMore}>{loading ? (fa ? "در حال بارگذاری…" : "Loading…") : (fa ? "نمایش نتایج بیشتر" : "Load more results")}</button> : null}
      </section>
    </div>
  );
}

export function UniversityCatalogDetail({ locale, institution, programs }: { locale: Locale; institution: Institution; programs: Program[] }) {
  const fa = locale === "fa";
  const primarySource = institution.sources[0];
  return (
    <div className={styles.detailRoot}>
      <Link className={styles.backLink} href={`/${locale}/catalog`}>{fa ? "بازگشت به فهرست" : "Back to catalog"}</Link>
      <header className={styles.detailHero}><span className={styles.recordType}>{fa ? "رکورد دانشگاه" : "University record"}</span><h1><bdi dir="auto">{institution.canonicalName}</bdi></h1><p>{institution.city || unavailable(fa)} · {institution.country[fa ? "fa" : "en"]}</p><div className={styles.detailBadges}><span>{confidenceLabel(institution.identityConfidence, fa)}</span><span>{fa ? `${programs.length} دوره` : `${programs.length} programs`}</span><span>{institution.externalIds.national ?? unavailable(fa)}</span></div></header>
      <SampleDisclosure locale={locale} dataMode={institution.dataMode} />
      <div className={styles.detailGrid}>
        <section><div className={styles.sectionHeading}><span className={styles.eyebrow}>{fa ? "دوره‌های مرتبط" : "Linked programs"}</span><h2>{fa ? "دوره‌های این دانشگاه" : "Programs at this university"}</h2></div><div className={styles.programList}>{programs.map((program) => <article className={styles.programCard} key={program.id}><div className={styles.programIdentity}><span className={styles.recordType}>{levelLabel[program.studyLevel][fa ? 1 : 0]}</span><h3>{program.canonicalTitle}</h3><p>{program.field[fa ? "fa" : "en"]} · {program.credential}</p></div><Link className={styles.cardLink} href={`/${locale}/catalog/programs/${program.id}`}>{fa ? "دیدن شرایط" : "View requirements"}</Link></article>)}</div></section>
        <aside className={styles.evidencePanel}><span className={styles.eyebrow}>{fa ? "هویت و منبع" : "Identity and source"}</span><h2>{fa ? "آنچه اکنون می‌دانیم" : "What this record currently knows"}</h2><dl><div><dt>{fa ? "دامنه" : "Domain"}</dt><dd>{institution.domains[0] ?? unavailable(fa)}</dd></div><div><dt>{fa ? "نوع" : "Type"}</dt><dd>{institution.institutionType.replaceAll("_", " ")}</dd></div><div><dt>{fa ? "کامل‌بودن" : "Completeness"}</dt><dd>{Math.round(institution.completeness * 100)}%</dd></div><div><dt>{fa ? "منبع" : "Source"}</dt><dd>{primarySource?.sourceUrl ? <a href={primarySource.sourceUrl} rel="noreferrer" target="_blank">{primarySource.sourceName}</a> : primarySource?.sourceName ?? unavailable(fa)}</dd></div><div><dt>{fa ? "آخرین بررسی" : "Last verified"}</dt><dd>{formatEvidenceDate(primarySource?.lastVerifiedAt ?? primarySource?.retrievedAt, fa)}</dd></div><div><dt>{fa ? "وب‌سایت رسمی" : "Official website"}</dt><dd>{institution.website ? <a href={institution.website} rel="noreferrer" target="_blank">{fa ? "بازکردن وب‌سایت" : "Open website"}</a> : unavailable(fa)}</dd></div></dl><p>{fa ? "نیاز به بررسی: پیش از استفادهٔ واقعی، شناسه و وضعیت فعالیت باید با یک رجیستری رسمی تأیید شود." : "Verification need: confirm the identifier and operating status against an official registry before real use."}</p></aside>
      </div>
    </div>
  );
}

export function ProgramCatalogDetail({ locale, program, institution }: { locale: Locale; program: Program; institution: Institution }) {
  const fa = locale === "fa";
  const sourceBacked = program.dataMode === "source-backed-catalog";
  const primarySource = program.sources[0];
  return (
    <div className={styles.detailRoot}>
      <Link className={styles.backLink} href={`/${locale}/catalog`}>{fa ? "بازگشت به فهرست" : "Back to catalog"}</Link>
      <header className={styles.detailHero}><span className={styles.recordType}>{levelLabel[program.studyLevel][fa ? 1 : 0]}</span><h1><bdi dir="auto">{program.canonicalTitle}</bdi></h1><p><Link href={`/${locale}/catalog/universities/${institution.id}`}><bdi dir="auto">{institution.canonicalName}</bdi></Link> · {program.city || unavailable(fa)}</p><div className={styles.detailBadges}><span>{program.credential || unavailable(fa)}</span><span>{program.languages.length ? program.languages.join(", ") : unavailable(fa)}</span><span>{confidenceLabel(program.completeness, fa)}</span></div></header>
      <SampleDisclosure locale={locale} dataMode={program.dataMode} />
      <div className={styles.detailGrid}>
        <section><div className={styles.sectionHeading}><span className={styles.eyebrow}>{fa ? "قواعد قابل بررسی" : "Reviewable rules"}</span><h2>{fa ? "شرایط ثبت‌شده" : "Recorded requirements"}</h2><p>{fa ? "ناموجود بودن شرط به معنی برآورده‌شدن آن نیست. هر شرط ثبت‌شده منبع، قدرت شواهد و نیاز به بررسی دارد." : "An absent requirement is not a passed requirement. Every recorded rule carries its source, evidence strength, and verification need."}</p></div><div className={styles.requirements}>{program.requirements.length ? program.requirements.map((requirement) => <article key={requirement.id}><div><span className={styles.recordType}>{requirement.hard ? (sourceBacked ? (fa ? "شرط قطعی ثبت‌شده" : "Recorded hard requirement") : (fa ? "شرط قطعی نمونه" : "Illustrative hard rule")) : (fa ? "عامل تطبیق" : "Fit factor")}</span><h3>{requirement.label[fa ? "fa" : "en"]}</h3></div><dl><div><dt>{fa ? "منبع/قاعده" : "Source / rule"}</dt><dd>{requirement.source.sourceName}</dd></div><div><dt>{fa ? "قدرت شواهد" : "Evidence strength"}</dt><dd>{Math.round(requirement.evidenceStrength * 100)}%</dd></div><div><dt>{fa ? "ابهام" : "Uncertainty"}</dt><dd>{sourceBacked ? (fa ? "پیش از اقدام با صفحهٔ رسمی فعلی بررسی شود" : "Verify against the current official page before acting") : (fa ? "دادهٔ ساختگی؛ نیازمند جایگزینی رسمی" : "Fictional data; official replacement required")}</dd></div></dl></article>) : <div className={styles.empty}><h3>{fa ? "شرط ساختاریافته‌ای ثبت نشده است" : "No structured requirements recorded"}</h3><p>{fa ? "این خلأ به معنی واجد شرایط بودن نیست؛ موتور برآورد آن را نامشخص حساب می‌کند." : "This gap does not mean eligible; the estimator treats it as unknown."}</p></div>}</div></section>
        <aside className={styles.evidencePanel}><span className={styles.eyebrow}>{fa ? "خلاصهٔ دوره" : "Program summary"}</span><h2>{fa ? "برای تصمیم چه چیزهایی باز است؟" : "What remains open before a decision?"}</h2><dl><div><dt>{fa ? "رشته" : "Field"}</dt><dd>{program.field[fa ? "fa" : "en"]}</dd></div><div><dt>{fa ? "کد رشته" : "Field code"}</dt><dd>{program.fieldCode ?? unavailable(fa)}</dd></div><div><dt>{fa ? "مدت" : "Duration"}</dt><dd>{program.durationMonths ? `${program.durationMonths} ${fa ? "ماه" : "months"}` : unavailable(fa)}</dd></div><div><dt>{fa ? "شهریه" : "Tuition"}</dt><dd>{formatTuition(program.tuitionAnnualEur, fa)}</dd></div><div><dt>{fa ? "کامل‌بودن" : "Completeness"}</dt><dd>{Math.round(program.completeness * 100)}%</dd></div><div><dt>{fa ? "منبع" : "Source"}</dt><dd>{primarySource?.sourceUrl ? <a href={primarySource.sourceUrl} rel="noreferrer" target="_blank">{primarySource.sourceName}</a> : primarySource?.sourceName ?? unavailable(fa)}</dd></div><div><dt>{fa ? "آخرین بررسی" : "Last verified"}</dt><dd>{formatEvidenceDate(primarySource?.lastVerifiedAt ?? primarySource?.retrievedAt, fa)}</dd></div><div><dt>{fa ? "صفحهٔ رسمی دوره" : "Official program page"}</dt><dd>{program.officialUrl ? <a href={program.officialUrl} rel="noreferrer" target="_blank">{fa ? "بازکردن صفحه" : "Open program page"}</a> : unavailable(fa)}</dd></div></dl><p>{fa ? "اقدام بعدی: صفحهٔ رسمی دوره، مهلت، شهریه و شرایط متقاضی بین‌المللی را بررسی کنید." : "Next action: verify the official program page, deadline, tuition, and international-applicant requirements."}</p><Link className={styles.primaryAction} href={`/${locale}/estimator?program=${program.id}`}>{fa ? "مقایسه با پروفایل" : "Compare with profile"}</Link><Link className={styles.secondaryAction} href={`/${locale}/history?program=${program.id}`}>{fa ? "گزارش نتیجهٔ درخواست" : "Report application outcome"}</Link></aside>
      </div>
    </div>
  );
}
