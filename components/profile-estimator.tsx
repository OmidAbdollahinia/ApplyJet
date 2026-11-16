"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import type { ApplicantProfile, EstimateResult, Institution, Program } from "@/lib/catalog/types";
import type { Locale } from "@/lib/i18n";
import { estimatePrograms } from "@/lib/estimator/score";
import { extractResumeSuggestions, type ResumeSuggestion } from "@/lib/profile/resume-prefill";
import { normalizeApplicantProfile } from "@/lib/profile/validation";
import { SampleDisclosure } from "./catalog-system";
import styles from "./catalog-system.module.css";

const profileStorageKey = "apply-jet:catalog-profile:v1";
const estimatesStorageKey = "apply-jet:estimate-history:v1";

const levels = ["short_cycle", "bachelor", "master", "doctorate"] as const;
const levelCopy = {
  short_cycle: ["Short-cycle", "دورهٔ کوتاه آموزش عالی"],
  bachelor: ["Bachelor’s", "کارشناسی"],
  master: ["Master’s", "کارشناسی ارشد"],
  doctorate: ["Doctorate", "دکتری"],
} as const;

const bandCopy: Record<EstimateResult["fitBand"], [string, string]> = {
  strong_fit: ["Strong fit", "تناسب قوی"],
  competitive: ["Competitive", "رقابتی"],
  reach: ["Reach", "بلندپروازانه"],
  ineligible: ["Ineligible on known rule", "طبق شرط شناخته‌شده واجد شرایط نیست"],
  insufficient_data: ["Insufficient data", "دادهٔ ناکافی"],
};

const confidenceCopy: Record<EstimateResult["confidence"], [string, string]> = {
  high: ["High confidence", "اطمینان بالا"],
  medium: ["Medium confidence", "اطمینان متوسط"],
  low: ["Low confidence", "اطمینان پایین"],
};

function parseList(value: string) {
  return value.split(",").map((item) => item.trim()).filter(Boolean);
}

function ProfileSummary({ locale, profile }: { locale: Locale; profile: ApplicantProfile }) {
  const fa = locale === "fa";
  const education = profile.education[0];
  return (
    <dl className={styles.profileSummary}>
      <div><dt>{fa ? "هدف" : "Target"}</dt><dd>{profile.targetLevels.map((level) => levelCopy[level][fa ? 1 : 0]).join(" · ")}</dd></div>
      <div><dt>{fa ? "رشته" : "Field"}</dt><dd>{profile.targetFields.join(", ") || (fa ? "ناموجود" : "Not available")}</dd></div>
      <div><dt>{fa ? "تحصیلات" : "Education"}</dt><dd>{education ? `${education.field} · ${education.gradeValue ?? "—"}/${education.gradeScale ?? "—"}` : (fa ? "ناموجود" : "Not available")}</dd></div>
      <div><dt>{fa ? "زبان" : "Language"}</dt><dd>{profile.tests.find((test) => test.kind === "IELTS")?.score ? `IELTS ${profile.tests.find((test) => test.kind === "IELTS")?.score}` : (fa ? "ناموجود" : "Not available")}</dd></div>
    </dl>
  );
}

export function ApplicantProfileExperience({ locale, initialProfile, authenticated = false }: { locale: Locale; initialProfile: ApplicantProfile; authenticated?: boolean }) {
  const fa = locale === "fa";
  const [profile, setProfile] = useState(initialProfile);
  const [hydrated, setHydrated] = useState(false);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [resumeText, setResumeText] = useState("");
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [suggestions, setSuggestions] = useState<ResumeSuggestion[]>([]);
  const [parseState, setParseState] = useState<"idle" | "ready" | "binary-unavailable">("idle");

  useEffect(() => {
    let nextProfile = initialProfile;
    try {
      const saved = window.localStorage.getItem(profileStorageKey);
      if (saved) nextProfile = normalizeApplicantProfile(JSON.parse(saved), initialProfile);
    } catch {
      window.localStorage.removeItem(profileStorageKey);
    }
    const frame = window.requestAnimationFrame(() => {
      setProfile(nextProfile);
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, [initialProfile]);

  const education = profile.education[0] ?? initialProfile.education[0];
  const ielts = profile.tests.find((test) => test.kind === "IELTS");

  const updateEducation = (patch: Partial<ApplicantProfile["education"][number]>) => {
    setProfile((current) => ({ ...current, education: [{ ...(current.education[0] ?? initialProfile.education[0]), ...patch }, ...current.education.slice(1)] }));
    setSaveState("idle");
  };

  const save = async () => {
    const normalized = normalizeApplicantProfile({ ...profile, confirmedAt: new Date().toISOString() }, initialProfile);
    setProfile(normalized);
    setSaveState("saving");
    window.localStorage.setItem(profileStorageKey, JSON.stringify(normalized));
    try {
      const response = await fetch("/api/v1/applicant-profile", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify(normalized) });
      if (!response.ok) throw new Error("save_failed");
      const payload = await response.json() as { profile?: ApplicantProfile };
      if (payload.profile) {
        setProfile(payload.profile);
        window.localStorage.setItem(profileStorageKey, JSON.stringify(payload.profile));
      }
      setSaveState("saved");
    } catch {
      setSaveState("error");
    }
  };

  const parseResume = async () => {
    if (resumeText.trim()) {
      setSuggestions(extractResumeSuggestions(resumeText, profile));
      setParseState("ready");
      return;
    }
    if (resumeFile) {
      const form = new FormData();
      form.set("file", resumeFile);
      try {
        const response = await fetch("/api/v1/resumes/parse", { method: "POST", body: form });
        const payload = await response.json() as { suggestions?: ResumeSuggestion[]; parsingStatus?: string };
        setSuggestions(payload.suggestions ?? []);
        setParseState(payload.parsingStatus === "suggestions_ready" ? "ready" : "binary-unavailable");
      } catch {
        setParseState("binary-unavailable");
      }
    }
  };

  const applySuggestion = (suggestion: ResumeSuggestion) => {
    if (suggestion.path === "experienceMonths" && typeof suggestion.value === "number") setProfile((current) => ({ ...current, experienceMonths: suggestion.value as number }));
    else if (suggestion.path === "education.0.field") updateEducation({ field: String(suggestion.value), confirmed: false });
    else if (suggestion.path === "education.0.gradeValue" && typeof suggestion.value === "number") updateEducation({ gradeValue: suggestion.value, confirmed: false });
    else if (suggestion.path === "education.0.gradeScale" && typeof suggestion.value === "number") updateEducation({ gradeScale: suggestion.value, confirmed: false });
    else if (suggestion.path === "tests.IELTS" && typeof suggestion.value === "number") {
      const withoutIelts = profile.tests.filter((test) => test.kind !== "IELTS");
      setProfile((current) => ({ ...current, tests: [...withoutIelts, { id: "resume-ielts", kind: "IELTS", score: suggestion.value as number, confirmed: false }] }));
    }
    setSuggestions((current) => current.filter((item) => item !== suggestion));
    setSaveState("idle");
  };

  return (
    <div className={styles.profileRoot} data-hydrated={hydrated}>
      <header className={styles.profileHero}><span className={styles.eyebrow}>{fa ? "پروفایل مرجع متقاضی" : "Canonical applicant profile"}</span><h1>{fa ? "اطلاعاتی را تأیید کنید که تصمیم‌های بعدی به آن وابسته‌اند." : "Confirm the evidence that later decisions depend on."}</h1><p>{fa ? "فرم ساختاریافته منبع حقیقت است. رزومه فقط فیلد پیشنهاد می‌کند و هیچ پیشنهاد کم‌اطمینانی بدون تأیید شما وارد برآورد نمی‌شود." : "The structured form is the source of truth. A resume only suggests fields; no low-confidence suggestion enters the estimate without confirmation."}</p><div className={styles.heroActions}><Link className={styles.primaryAction} href={`/${locale}/estimator`}>{fa ? "اجرای برآورد" : "Run estimate"}</Link><Link className={styles.secondaryAction} href={`/${locale}/catalog`}>{fa ? "دیدن فهرست" : "Browse catalog"}</Link></div></header>
      <SampleDisclosure locale={locale} dataMode="user-provided" />
      <div className={styles.profileLayout}>
        <form className={styles.profileForm} onSubmit={(event) => { event.preventDefault(); void save(); }}>
          <section><div className={styles.sectionHeading}><span className={styles.eyebrow}>{fa ? "۱ · هدف" : "1 · Target"}</span><h2>{fa ? "کجا و برای چه سطحی؟" : "Where and at what level?"}</h2></div><div className={styles.formGrid}>
            <label><span>{fa ? "نام نمایشی" : "Display name"}</span><input value={profile.displayName} onChange={(event) => setProfile({ ...profile, displayName: event.target.value })} /></label>
            <label><span>{fa ? "کشورهای مقصد، جدا با ویرگول" : "Destination country codes, comma-separated"}</span><input value={profile.destinationCountryCodes.join(", ")} onChange={(event) => setProfile({ ...profile, destinationCountryCodes: parseList(event.target.value).map((item) => item.toUpperCase()) })} placeholder="IT, DE, NL" /></label>
            <label className={styles.fullField}><span>{fa ? "رشته‌های هدف، جدا با ویرگول" : "Target fields, comma-separated"}</span><input value={profile.targetFields.join(", ")} onChange={(event) => setProfile({ ...profile, targetFields: parseList(event.target.value) })} /></label>
          </div><fieldset className={styles.levelChoices}><legend>{fa ? "سطوح هدف" : "Target levels"}</legend>{levels.map((level) => <label key={level}><input type="checkbox" checked={profile.targetLevels.includes(level)} onChange={() => setProfile((current) => ({ ...current, targetLevels: current.targetLevels.includes(level) ? current.targetLevels.filter((item) => item !== level) : [...current.targetLevels, level] }))} />{levelCopy[level][fa ? 1 : 0]}</label>)}</fieldset></section>
          <section><div className={styles.sectionHeading}><span className={styles.eyebrow}>{fa ? "۲ · تحصیلات" : "2 · Education"}</span><h2>{fa ? "نمرهٔ اصلی را نگه دارید" : "Preserve the original grade"}</h2><p>{fa ? "هیچ تبدیل نمره‌ای جای مقدار و مقیاس اصلی را نمی‌گیرد." : "No grade conversion replaces the original value and scale."}</p></div><div className={styles.formGrid}>
            <label><span>{fa ? "دانشگاه" : "Institution"}</span><input value={education.institution} onChange={(event) => updateEducation({ institution: event.target.value })} /></label>
            <label><span>{fa ? "رشته" : "Field"}</span><input value={education.field} onChange={(event) => updateEducation({ field: event.target.value })} /></label>
            <label><span>{fa ? "نمره" : "Grade value"}</span><input type="number" step="0.01" value={education.gradeValue ?? ""} onChange={(event) => updateEducation({ gradeValue: event.target.value ? Number(event.target.value) : undefined })} /></label>
            <label><span>{fa ? "مقیاس نمره" : "Grade scale"}</span><input type="number" step="0.01" value={education.gradeScale ?? ""} onChange={(event) => updateEducation({ gradeScale: event.target.value ? Number(event.target.value) : undefined })} /></label>
            <label className={styles.confirmField}><input type="checkbox" checked={education.confirmed} onChange={(event) => updateEducation({ confirmed: event.target.checked })} />{fa ? "این سابقه را با مدرک خودم تأیید کرده‌ام" : "I confirmed this record against my own evidence"}</label>
          </div></section>
          <section><div className={styles.sectionHeading}><span className={styles.eyebrow}>{fa ? "۳ · شواهد تکمیلی" : "3 · Supporting evidence"}</span><h2>{fa ? "آزمون، تجربه و پژوهش" : "Tests, experience, and research"}</h2></div><div className={styles.formGrid}>
            <label><span>IELTS</span><input type="number" min="0" max="9" step="0.5" value={ielts?.score ?? ""} onChange={(event) => { const others = profile.tests.filter((test) => test.kind !== "IELTS"); setProfile({ ...profile, tests: event.target.value ? [...others, { id: "profile-ielts", kind: "IELTS", score: Number(event.target.value), confirmed: true }] : others }); }} /></label>
            <label><span>{fa ? "سابقهٔ کاری، ماه" : "Work experience, months"}</span><input type="number" min="0" value={profile.experienceMonths} onChange={(event) => setProfile({ ...profile, experienceMonths: Number(event.target.value) })} /></label>
            <label><span>{fa ? "سابقهٔ پژوهش، ماه" : "Research experience, months"}</span><input type="number" min="0" value={profile.researchMonths} onChange={(event) => setProfile({ ...profile, researchMonths: Number(event.target.value) })} /></label>
            <label><span>{fa ? "تعداد پروژه‌ها" : "Projects"}</span><input type="number" min="0" value={profile.projects} onChange={(event) => setProfile({ ...profile, projects: Number(event.target.value) })} /></label>
            <label><span>{fa ? "سبد/نمونه‌کار" : "Portfolio"}</span><select value={profile.hasPortfolio === null ? "unknown" : profile.hasPortfolio ? "yes" : "no"} onChange={(event) => setProfile({ ...profile, hasPortfolio: event.target.value === "unknown" ? null : event.target.value === "yes" })}><option value="unknown">{fa ? "نامشخص" : "Unknown"}</option><option value="yes">{fa ? "دارم" : "Available"}</option><option value="no">{fa ? "ندارم" : "Not available"}</option></select></label>
            <label><span>{fa ? "تناسب استاد برای دکتری" : "Doctoral supervisor alignment"}</span><select value={profile.supervisorAligned === null ? "unknown" : profile.supervisorAligned ? "yes" : "no"} onChange={(event) => setProfile({ ...profile, supervisorAligned: event.target.value === "unknown" ? null : event.target.value === "yes" })}><option value="unknown">{fa ? "هنوز بررسی نشده" : "Not verified"}</option><option value="yes">{fa ? "بررسی شده" : "Verified"}</option><option value="no">{fa ? "احراز نشده" : "Not established"}</option></select></label>
          </div></section>
          <div className={styles.saveBar}><button className={styles.primaryAction} type="submit" disabled={saveState === "saving"}>{saveState === "saving" ? (fa ? "در حال ذخیره…" : "Saving…") : (fa ? "تأیید و ذخیرهٔ پروفایل" : "Confirm and save profile")}</button><span role="status">{saveState === "saved" ? (fa ? "در حساب شما ذخیره شد." : "Saved to your account.") : saveState === "error" ? (fa ? "پیش‌نویس در مرورگر ماند؛ برای ذخیرهٔ پایدار وارد حساب شوید." : "The browser draft remains; sign in for durable saving.") : authenticated ? (fa ? "ذخیرهٔ پایدار در حساب فعال است" : "Durable account saving is active") : <Link href={`/${locale}/account`}>{fa ? "برای ذخیرهٔ پایدار وارد شوید" : "Sign in for durable saving"}</Link>}</span></div>
        </form>
        <aside className={styles.resumePanel}><span className={styles.eyebrow}>{fa ? "پیش‌پرکردن با رزومه" : "Resume prefill"}</span><h2>{fa ? "پیشنهاد، نه جایگزینی" : "Suggestions, not overwrites"}</h2><p>{fa ? "PDF یا DOCX تا ۱۰ مگابایت در سرور استخراج می‌شود. فایل خام پس از استخراج فوراً حذف می‌شود و هر پیشنهاد نیازمند بررسی شماست." : "PDF or DOCX files up to 10 MB are extracted server-side. The raw file is deleted immediately after extraction and every suggestion requires your review."}</p><label><span>{fa ? "فایل اختیاری" : "Optional file"}</span><input type="file" accept=".pdf,.docx,application/pdf,application/vnd.openxmlformats-officedocument.wordprocessingml.document" onChange={(event) => setResumeFile(event.target.files?.[0] ?? null)} /></label><label><span>{fa ? "متن رزومه" : "Resume text"}</span><textarea rows={8} value={resumeText} onChange={(event) => setResumeText(event.target.value)} placeholder={fa ? "مثال: BSc in Computer Engineering… IELTS 7.0…" : "Example: BSc in Computer Engineering… IELTS 7.0…"} /></label><button type="button" className={styles.secondaryAction} disabled={!resumeText.trim() && !resumeFile} onClick={() => void parseResume()}>{fa ? "ساخت پیشنهادها" : "Generate suggestions"}</button>{parseState === "binary-unavailable" ? <p className={styles.warning}>{fa ? "استخراج انجام نشد. وارد حساب شوید و ساختار فایل را بررسی کنید." : "Extraction failed. Sign in and check the file structure."}</p> : null}<div className={styles.suggestions}>{suggestions.map((suggestion) => <article key={`${suggestion.path}-${suggestion.value}`}><div><strong>{String(suggestion.value)}</strong><span>{Math.round(suggestion.confidence * 100)}% · {suggestion.sourceLocation}</span></div><p>{suggestion.explanation[fa ? "fa" : "en"]}</p><button type="button" onClick={() => applySuggestion(suggestion)}>{fa ? "اعمال به‌صورت تأییدنشده" : "Apply as unconfirmed"}</button></article>)}</div></aside>
      </div>
    </div>
  );
}

function ResultCard({ locale, result, program, institution }: { locale: Locale; result: EstimateResult; program: Program; institution?: Institution }) {
  const fa = locale === "fa";
  const copy = (value: { en: string; fa: string }) => value[fa ? "fa" : "en"];
  return (
    <article className={styles.estimateCard} data-band={result.fitBand}>
      <div className={styles.estimateTop}><div><span className={styles.band}>{bandCopy[result.fitBand][fa ? 1 : 0]}</span><h2>{program.canonicalTitle}</h2><p>{institution?.canonicalName} · {program.field[fa ? "fa" : "en"]}</p></div><div className={styles.score}>{result.matchScore === undefined ? "—" : result.matchScore}<small>{fa ? "امتیاز تطبیق، نه احتمال پذیرش" : "Match score, not admission probability"}</small></div></div>
      <div className={styles.confidenceRow}><span>{confidenceCopy[result.confidence][fa ? 1 : 0]}</span><span>{fa ? `پوشش شواهد ${Math.round(result.evidenceCoverage * 100)}٪` : `${Math.round(result.evidenceCoverage * 100)}% evidence coverage`}</span><span>{result.scoringVersion}</span></div>
      <div className={styles.reasonGrid}>
        <section><span>{fa ? "ورودی متقاضی" : "Applicant input"}</span><p>{copy(result.whyConsidered)}</p></section>
        <section><span>{fa ? "منبع/قاعده" : "Source / rule"}</span><p>{result.evidence[0]?.sourceName ?? (fa ? "ناموجود" : "Not available")}</p></section>
        <section><span>{fa ? "ابهام" : "Uncertainty"}</span><p>{result.unknownRequirements[0] ? copy(result.unknownRequirements[0]) : (fa ? "ابهام ساختاریافته‌ای ثبت نشده است." : "No structured unknown is recorded.")}</p></section>
        <section><span>{fa ? "نیاز به بررسی" : "Verification need"}</span><p>{copy(result.verificationNeed)}</p></section>
        <section><span>{fa ? "اقدام بعدی" : "Next action"}</span><p>{copy(result.nextAction)}</p></section>
      </div>
      <details><summary>{fa ? "دیدن نقاط قوت، شکست‌ها و موارد نامشخص" : "View strengths, failures, and unknowns"}</summary><div className={styles.explanationColumns}><div><h3>{fa ? "نقاط قوت" : "Strengths"}</h3><ul>{result.strengths.length ? result.strengths.map((item, index) => <li key={index}>{copy(item)}</li>) : <li>{fa ? "شاهد تأییدشده‌ای ثبت نشده است." : "No confirmed strength is recorded."}</li>}</ul></div><div><h3>{fa ? "برآورده‌نشده" : "Unmet"}</h3><ul>{result.unmetRequirements.length ? result.unmetRequirements.map((item, index) => <li key={index}>{copy(item)}</li>) : <li>{fa ? "شکست شناخته‌شده‌ای ثبت نشده است." : "No known failure is recorded."}</li>}</ul></div><div><h3>{fa ? "نامشخص" : "Unknown"}</h3><ul>{result.unknownRequirements.length ? result.unknownRequirements.map((item, index) => <li key={index}>{copy(item)}</li>) : <li>{fa ? "مورد نامشخص ساختاریافته‌ای ثبت نشده است." : "No structured unknown is recorded."}</li>}</ul></div></div></details>
      <Link className={styles.cardLink} href={`/${locale}/catalog/programs/${program.id}`}>{fa ? "بازکردن رکورد دوره" : "Open program record"}</Link>
    </article>
  );
}

export function EstimatorExperience({ locale, initialProfile, institutions, programs, selectedProgramId, authenticated = false }: { locale: Locale; initialProfile: ApplicantProfile; institutions: Institution[]; programs: Program[]; selectedProgramId?: string; authenticated?: boolean }) {
  const fa = locale === "fa";
  const [profile, setProfile] = useState(initialProfile);
  const [saved, setSaved] = useState<"idle" | "saving" | "saved" | "error">("idle");
  useEffect(() => {
    let nextProfile = initialProfile;
    try {
      const value = window.localStorage.getItem(profileStorageKey);
      if (!authenticated && value) nextProfile = normalizeApplicantProfile(JSON.parse(value), initialProfile);
    } catch {
      window.localStorage.removeItem(profileStorageKey);
    }
    const frame = window.requestAnimationFrame(() => setProfile(nextProfile));
    return () => window.cancelAnimationFrame(frame);
  }, [authenticated, initialProfile]);
  const institutionMap = useMemo(() => new Map(institutions.map((institution) => [institution.id, institution])), [institutions]);
  const candidates = useMemo(() => programs.filter((program) => {
    if (selectedProgramId) return program.id === selectedProgramId;
    const institution = institutionMap.get(program.institutionId);
    return profile.targetLevels.includes(program.studyLevel) && (!profile.destinationCountryCodes.length || Boolean(institution && profile.destinationCountryCodes.includes(institution.countryCode)));
  }), [institutionMap, profile.destinationCountryCodes, profile.targetLevels, programs, selectedProgramId]);
  const results = useMemo(() => estimatePrograms(profile, candidates), [candidates, profile]);
  const programMap = useMemo(() => new Map(programs.map((program) => [program.id, program])), [programs]);

  const saveEstimate = async () => {
    setSaved("saving");
    try {
      const response = await fetch("/api/v1/estimates", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ programIds: candidates.map((program) => program.id) }),
      });
      if (!response.ok) throw new Error("estimate_save_failed");
      const prior = JSON.parse(window.localStorage.getItem(estimatesStorageKey) ?? "[]") as unknown[];
      window.localStorage.setItem(estimatesStorageKey, JSON.stringify([{ createdAt: new Date().toISOString(), profileId: profile.id, results }, ...prior].slice(0, 20)));
      setSaved("saved");
    } catch {
      setSaved("error");
    }
  };

  return (
    <div className={styles.estimatorRoot}>
      <header className={styles.profileHero}><span className={styles.eyebrow}>{fa ? "برآورد شفاف · نسخهٔ قواعد ۱" : "Transparent estimate · Rules v1"}</span><h1>{fa ? "تناسب را رتبه‌بندی کنید؛ عدم‌قطعیت را پنهان نکنید." : "Rank profile alignment without hiding uncertainty."}</h1><p>{fa ? "شرط قطعی شناخته‌شده ابتدا بررسی می‌شود. دادهٔ گمشده شکست محسوب نمی‌شود و اطمینان جدا از امتیاز تطبیق نمایش داده می‌شود." : "Known hard requirements are checked first. Missing data never becomes a failure, and confidence remains separate from match."}</p><div className={styles.heroActions}><Link className={styles.primaryAction} href={`/${locale}/profile`}>{fa ? "ویرایش پروفایل" : "Edit profile"}</Link><Link className={styles.secondaryAction} href={`/${locale}/catalog`}>{fa ? "تغییر دوره‌ها" : "Change programs"}</Link></div></header>
      <SampleDisclosure locale={locale} dataMode={programs[0]?.dataMode ?? "user-provided"} />
      <section className={styles.estimateSummary}><div><span className={styles.eyebrow}>{fa ? "ورودی فعال" : "Active input"}</span><h2>{profile.displayName || (fa ? "پروفایل تکمیل‌نشده" : "Incomplete profile")}</h2></div><ProfileSummary locale={locale} profile={profile} /><button className={styles.secondaryAction} type="button" disabled={saved === "saving" || !authenticated || !results.length} onClick={() => void saveEstimate()}>{saved === "saving" ? (fa ? "در حال ذخیره…" : "Saving…") : saved === "saved" ? (fa ? "در حساب ذخیره شد" : "Saved to account") : saved === "error" ? (fa ? "ذخیره ناموفق" : "Save failed") : authenticated ? (fa ? "ذخیرهٔ اجرای برآورد" : "Save estimate run") : (fa ? "برای ذخیره وارد شوید" : "Sign in to save")}</button></section>
      <section className={styles.estimateResults} aria-labelledby="estimate-results-heading"><div className={styles.resultsHeading}><div><span className={styles.eyebrow}>{fa ? "نتایج توضیح‌پذیر" : "Explainable results"}</span><h2 id="estimate-results-heading">{fa ? `${results.length} دوره بررسی شد` : `${results.length} programs evaluated`}</h2></div><p>{fa ? "هیچ امتیازی احتمال پذیرش نیست." : "No score is an admission probability."}</p></div>{results.length ? results.map((result) => { const program = programMap.get(result.programId); return program ? <ResultCard locale={locale} result={result} program={program} institution={institutionMap.get(program.institutionId)} key={result.programId} /> : null; }) : <div className={styles.empty}><h3>{fa ? "دوره‌ای برای هدف فعلی وجود ندارد" : "No programs match the current target"}</h3><p>{fa ? "سطح یا کشورهای مقصد را در پروفایل تغییر دهید، یا از فهرست یک دوره را مستقیم باز کنید." : "Change target levels or countries in the profile, or open a program directly from the catalog."}</p></div>}</section>
    </div>
  );
}
