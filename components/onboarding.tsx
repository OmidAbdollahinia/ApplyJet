"use client";

import { useEffect, useRef, useState } from "react";
import { applicant, dataMode } from "@/data/demo";
import type { Locale } from "@/lib/i18n";
import {
  CheckboxCards,
  DateField,
  ErrorSummary,
  FormActionRow,
  RadioCards,
  SegmentedControl,
  SelectField,
  SliderField,
  SwitchField,
  TextAreaField,
  TextField,
  UploadLikeField,
} from "./form-system";
import {
  ApplicantProfileIcon,
  ChevronInlineEndIcon,
  HelpIcon,
  SimulatedIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";
import { Overview } from "./demo-pages";

export const onboardingStorageKey = "applyjet-demo-onboarding-v1";
export const applyJetDemoKeyPrefix = "applyjet-demo-";

export type DegreeLevel = "Master’s" | "Bachelor’s" | "PhD";
export type OnboardingStep = "goal" | "academics" | "experience" | "tests" | "countries" | "funding" | "review";

export type OnboardingData = {
  name: string;
  degreeLevel: DegreeLevel;
  subject: string;
  intake: string;
  currentDegree: string;
  institution: string;
  gpa: string;
  gpaScale: string;
  graduationDate: string;
  experienceYears: string;
  experienceSummary: string;
  projects: string;
  researchExperience: boolean;
  testType: string;
  testScore: string;
  testDate: string;
  supportingFile: string;
  primaryCountry: string;
  countries: string[];
  priorities: string[];
  fundingNeed: string;
  annualBudget: string;
  currency: string;
  fundingFlexibility: number;
  scholarshipPriority: boolean;
};

export type OnboardingSnapshot = {
  version: 1;
  step: number;
  data: OnboardingData;
  modifiedFields: string[];
  completed: boolean;
};

export const initialOnboardingData: OnboardingData = {
  name: applicant.name,
  degreeLevel: "Master’s",
  subject: "Data Science and AI",
  intake: "Autumn 2027",
  currentDegree: applicant.degree,
  institution: "Sharif University of Technology",
  gpa: "16.8",
  gpaScale: "20",
  graduationDate: "20 / 06 / 2026",
  experienceYears: "1",
  experienceSummary: "One data internship and two academic machine-learning projects.",
  projects: "2",
  researchExperience: false,
  testType: "IELTS",
  testScore: "7.0",
  testDate: "15 / 09 / 2026",
  supportingFile: "",
  primaryCountry: "Italy",
  countries: ["Italy", "Germany"],
  priorities: ["Funding", "Course fit"],
  fundingNeed: "High",
  annualBudget: "12000",
  currency: "EUR",
  fundingFlexibility: 2,
  scholarshipPriority: true,
};

export const onboardingSteps: { key: OnboardingStep; en: string; fa: string }[] = [
  { key: "goal", en: "Goal", fa: "هدف" },
  { key: "academics", en: "Academic profile", fa: "پروفایل تحصیلی" },
  { key: "experience", en: "Experience", fa: "تجربه" },
  { key: "tests", en: "Tests", fa: "آزمون‌ها" },
  { key: "countries", en: "Countries", fa: "کشورها" },
  { key: "funding", en: "Funding", fa: "تأمین مالی" },
  { key: "review", en: "Review", fa: "بازبینی" },
];

const datePattern = /^(0?[1-9]|[12]\d|3[01])\s*[/.-]\s*(0?[1-9]|1[0-2])\s*[/.-]\s*(19|20)\d{2}$/;

export function validateOnboardingStep(step: OnboardingStep, data: OnboardingData, fa = false) {
  const errors: Record<string, string> = {};
  const message = (en: string, persian: string) => fa ? persian : en;
  if (step === "goal") {
    if (!data.name.trim()) errors.name = message("Enter the applicant’s full name.", "نام کامل متقاضی را وارد کنید.");
    if (!data.degreeLevel) errors.degreeLevel = message("Choose one target degree.", "یک مقطع هدف انتخاب کنید.");
    if (!data.subject) errors.subject = message("Choose the primary subject you want to study.", "حوزهٔ اصلی موردنظر برای تحصیل را انتخاب کنید.");
    if (!data.intake) errors.intake = message("Choose a target intake so the sample timeline has an anchor.", "یک ورودی تحصیلی انتخاب کنید تا زمان‌بندی نمونه مبنا داشته باشد.");
  }
  if (step === "academics") {
    if (!data.currentDegree.trim()) errors.currentDegree = message("Enter the current or most recent degree.", "آخرین مدرک یا مدرک فعلی را وارد کنید.");
    if (!data.institution.trim()) errors.institution = message("Enter the institution that awarded this degree.", "نام مؤسسه‌ای را که این مدرک را صادر کرده وارد کنید.");
    const gpa = Number(data.gpa);
    const scale = Number(data.gpaScale);
    if (!data.gpa.trim() || !Number.isFinite(gpa) || gpa < 0 || !Number.isFinite(scale) || gpa > scale) errors.gpa = message("Enter a numeric GPA between 0 and the selected grading scale.", "معدل را به‌صورت عددی بین صفر و سقف نظام نمره‌دهی انتخاب‌شده وارد کنید.");
    if (!data.gpaScale) errors.gpaScale = message("Choose the grading scale used by the institution.", "نظام نمره‌دهی مؤسسه را انتخاب کنید.");
    if (!datePattern.test(data.graduationDate.trim())) errors.graduationDate = message("Enter the graduation date as day / month / year, for example 20 / 06 / 2026.", "تاریخ فارغ‌التحصیلی را به‌شکل روز / ماه / سال وارد کنید؛ برای نمونه ۲۰ / ۰۶ / ۲۰۲۶.");
  }
  if (step === "experience") {
    if (data.degreeLevel !== "Bachelor’s") {
      const years = Number(data.experienceYears);
      if (!data.experienceYears.trim() || !Number.isFinite(years) || years < 0 || years > 50) errors.experienceYears = message("Enter relevant experience years as a number from 0 to 50.", "سال‌های تجربهٔ مرتبط را به‌صورت عددی بین صفر تا ۵۰ وارد کنید.");
    }
    if (!data.experienceSummary.trim()) errors.experienceSummary = message(
      data.degreeLevel === "PhD" ? "Describe the research direction that this plan should support." : "Describe at least one relevant activity, project, or role.",
      data.degreeLevel === "PhD" ? "جهت پژوهشی موردنظر برای این برنامه را توضیح دهید." : "دست‌کم یک فعالیت، پروژه یا نقش مرتبط را توضیح دهید.",
    );
    if (data.projects && (!Number.isFinite(Number(data.projects)) || Number(data.projects) < 0)) errors.projects = message("Enter zero or a positive whole number.", "عدد صفر یا یک عدد صحیح مثبت وارد کنید.");
  }
  if (step === "tests") {
    if (!data.testType) errors.testType = message("Choose a test type or select Planned / not taken.", "نوع آزمون را انتخاب کنید یا «برنامه‌ریزی‌شده / نداده‌ام» را بزنید.");
    if (data.testType !== "Planned / not taken") {
      const score = Number(data.testScore);
      const maximum = data.testType === "TOEFL iBT" ? 120 : 9;
      if (!data.testScore.trim() || !Number.isFinite(score) || score < 0 || score > maximum) errors.testScore = message(`Enter a ${data.testType} score between 0 and ${maximum}.`, `نمرهٔ ${data.testType} را بین صفر تا ${maximum} وارد کنید.`);
    }
    if (data.testDate && !datePattern.test(data.testDate.trim())) errors.testDate = message("Enter the test date as day / month / year.", "تاریخ آزمون را به‌شکل روز / ماه / سال وارد کنید.");
  }
  if (step === "countries") {
    if (!data.primaryCountry) errors.primaryCountry = message("Choose one primary country for the first comparison.", "یک کشور اصلی برای نخستین مقایسه انتخاب کنید.");
    if (!data.countries.length) errors.countries = message("Select at least one target country.", "دست‌کم یک کشور هدف انتخاب کنید.");
    if (!data.priorities.length) errors.priorities = message("Select at least one comparison priority.", "دست‌کم یک اولویت مقایسه انتخاب کنید.");
  }
  if (step === "funding") {
    if (!data.fundingNeed) errors.fundingNeed = message("Choose how strongly the plan depends on funding.", "میزان وابستگی برنامه به تأمین مالی را انتخاب کنید.");
    const budget = Number(data.annualBudget);
    if (!data.annualBudget.trim() || !Number.isFinite(budget) || budget < 0) errors.annualBudget = message("Enter an annual budget of zero or more using numbers only.", "بودجهٔ سالانه را با عددی بزرگ‌تر یا مساوی صفر وارد کنید.");
    if (!data.currency) errors.currency = message("Choose the currency used for this budget.", "واحد پول این بودجه را انتخاب کنید.");
  }
  return errors;
}

export function loadOnboardingState(storage: Pick<Storage, "getItem">): OnboardingSnapshot | null {
  try {
    const raw = storage.getItem(onboardingStorageKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<OnboardingSnapshot>;
    if (parsed.version !== 1 || !parsed.data || typeof parsed.step !== "number") return null;
    return {
      version: 1,
      step: Math.min(Math.max(parsed.step, 0), onboardingSteps.length - 1),
      data: { ...initialOnboardingData, ...parsed.data },
      modifiedFields: Array.isArray(parsed.modifiedFields) ? parsed.modifiedFields : [],
      completed: Boolean(parsed.completed),
    };
  } catch {
    return null;
  }
}

export function saveOnboardingState(storage: Pick<Storage, "setItem">, snapshot: OnboardingSnapshot) {
  storage.setItem(onboardingStorageKey, JSON.stringify(snapshot));
}

export function clearApplyJetDemoKeys(storage: Storage) {
  const keys = Array.from({ length: storage.length }, (_, index) => storage.key(index)).filter((key): key is string => Boolean(key));
  keys.filter((key) => key.startsWith(applyJetDemoKeyPrefix)).forEach((key) => storage.removeItem(key));
}

const stepFields = (step: OnboardingStep, degree: DegreeLevel) => {
  const map: Record<OnboardingStep, string[]> = {
    goal: ["name", "degreeLevel", "subject", "intake"],
    academics: ["currentDegree", "institution", "gpa", "gpaScale", "graduationDate"],
    experience: degree === "Bachelor’s" ? ["experienceSummary", "projects"] : ["experienceYears", "experienceSummary", "projects", "researchExperience"],
    tests: ["testType", "testScore", "testDate", "supportingFile"],
    countries: ["primaryCountry", "countries", "priorities"],
    funding: ["fundingNeed", "annualBudget", "currency", "fundingFlexibility", "scholarshipPriority"],
    review: [],
  };
  return map[step];
};

const localNumber = (value: number, fa: boolean) => fa ? new Intl.NumberFormat("fa-IR", { useGrouping: false }).format(value) : String(value);

export function Onboarding({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [step, setStep] = useState(0);
  const [data, setData] = useState(initialOnboardingData);
  const [modifiedFields, setModifiedFields] = useState<string[]>([]);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [showErrorSummary, setShowErrorSummary] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const [completed, setCompleted] = useState(false);
  const [confirmRestart, setConfirmRestart] = useState(false);
  const errorSummaryRef = useRef<HTMLDivElement>(null);
  const focusErrorSummary = useRef(false);
  const restartConfirmRef = useRef<HTMLButtonElement>(null);
  const current = onboardingSteps[step];

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const saved = loadOnboardingState(window.localStorage);
      if (saved) {
        setStep(saved.step);
        setData(saved.data);
        setModifiedFields(saved.modifiedFields);
        setCompleted(saved.completed);
      }
      setConfirmRestart(new URLSearchParams(window.location.search).get("restart") === "true");
      setHydrated(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveOnboardingState(window.localStorage, { version: 1, step, data, modifiedFields, completed });
  }, [completed, data, hydrated, modifiedFields, step]);

  useEffect(() => {
    if (confirmRestart) window.setTimeout(() => restartConfirmRef.current?.focus(), 0);
  }, [confirmRestart]);

  useEffect(() => {
    if (!focusErrorSummary.current || !showErrorSummary || !Object.keys(errors).length) return;
    errorSummaryRef.current?.focus();
    focusErrorSummary.current = false;
  }, [errors, showErrorSummary]);

  const update = <K extends keyof OnboardingData>(field: K, value: OnboardingData[K]) => {
    const next = { ...data, [field]: value };
    setData(next);
    setModifiedFields((fields) => fields.includes(field) ? fields : [...fields, field]);
    if (touched[field]) setErrors(validateOnboardingStep(current.key, next, fa));
  };

  const updatePrimaryCountry = (value: string) => {
    const countries = value && !data.countries.includes(value) ? [...data.countries, value] : data.countries;
    const next = { ...data, primaryCountry: value, countries };
    setData(next);
    setModifiedFields((fields) => Array.from(new Set([...fields, "primaryCountry", "countries"])));
    if (touched.primaryCountry || touched.countries) setErrors(validateOnboardingStep(current.key, next, fa));
  };

  const blur = (field: keyof OnboardingData) => {
    setTouched((fields) => ({ ...fields, [field]: true }));
    setErrors(validateOnboardingStep(current.key, data, fa));
  };

  const visibleError = (field: keyof OnboardingData) => touched[field] ? errors[field] : undefined;
  const goBack = () => {
    setErrors({});
    setShowErrorSummary(false);
    setTouched({});
    setStep((value) => Math.max(0, value - 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const editStep = (target: number) => {
    setErrors({});
    setShowErrorSummary(false);
    setTouched({});
    setStep(target);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const focusField = (field: string) => {
    const target = document.getElementById(field) ?? document.querySelector<HTMLElement>(`[name="${field}"]`);
    target?.focus();
  };
  const continueFlow = () => {
    if (current.key === "review") {
      setCompleted(true);
      saveOnboardingState(window.localStorage, { version: 1, step, data, modifiedFields, completed: true });
      return;
    }
    const nextErrors = validateOnboardingStep(current.key, data, fa);
    const fields = stepFields(current.key, data.degreeLevel);
    setTouched(Object.fromEntries(fields.map((field) => [field, true])));
    focusErrorSummary.current = true;
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) {
      setShowErrorSummary(true);
      return;
    }
    focusErrorSummary.current = false;
    setShowErrorSummary(false);
    setTouched({});
    setErrors({});
    setStep((value) => Math.min(onboardingSteps.length - 1, value + 1));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const cleanUrl = () => window.history.replaceState({}, "", window.location.pathname);
  const restart = () => {
    clearApplyJetDemoKeys(window.localStorage);
    setData(initialOnboardingData);
    setStep(0);
    setModifiedFields([]);
    setTouched({});
    setErrors({});
    setShowErrorSummary(false);
    setCompleted(false);
    setConfirmRestart(false);
    cleanUrl();
  };
  const cancelRestart = () => {
    setConfirmRestart(false);
    cleanUrl();
  };

  const restartDialog = confirmRestart ? (
    <div className="restart-dialog-backdrop">
      <section className="restart-dialog" role="alertdialog" aria-modal="true" aria-labelledby="restart-title" aria-describedby="restart-description">
        <WarningIcon size={24} />
        <div><span className="metadata">{fa ? "اقدام برگشت‌پذیر" : "Reversible demo action"}</span><h2 id="restart-title">{fa ? "نسخهٔ نمایشی از نو شروع شود؟" : "Restart the demo?"}</h2><p id="restart-description">{fa ? "فقط داده‌های محلی نسخهٔ نمایشی اپلای جت پاک می‌شوند. سایر داده‌های این مرورگر دست‌نخورده می‌مانند." : "Only locally stored Apply Jet demo data will be cleared. Other browser data remains untouched."}</p><div><button type="button" className="btn secondary" onClick={cancelRestart}>{fa ? "انصراف" : "Cancel"}</button><button ref={restartConfirmRef} type="button" className="btn danger" onClick={restart}>{fa ? "پاک‌کردن و شروع دوباره" : "Clear and restart"}</button></div></div>
      </section>
    </div>
  ) : null;

  if (completed) return <><Overview locale={locale} applicantName={data.name || "Sara"} />{restartDialog}</>;

  const common = (field: keyof OnboardingData) => ({ fa, error: visibleError(field), onBlur: () => blur(field) });
  const sourceLabel = (field: keyof OnboardingData) => modifiedFields.includes(field) ? (fa ? "واردشده توسط متقاضی" : "Applicant-entered") : (fa ? "پیش‌فرض نمونه" : "Illustrative default");
  const display = (value: string | string[] | boolean | number) => Array.isArray(value) ? value.join(fa ? "، " : ", ") : typeof value === "boolean" ? (value ? (fa ? "بله" : "Yes") : (fa ? "خیر" : "No")) : String(value || "—");
  const reviewGroups: { title: string; step: number; editLabel: string; secondaryStep?: number; secondaryLabel?: string; items: [string, keyof OnboardingData][] }[] = [
    { title: fa ? "هدف" : "Goal", step: 0, editLabel: fa ? "ویرایش" : "Edit", items: [[fa ? "نام" : "Applicant", "name"], [fa ? "مقطع" : "Degree", "degreeLevel"], [fa ? "حوزه" : "Subject", "subject"], [fa ? "ورودی" : "Intake", "intake"]] },
    { title: fa ? "سوابق تحصیلی" : "Academics", step: 1, editLabel: fa ? "ویرایش" : "Edit", items: [[fa ? "مدرک فعلی" : "Current degree", "currentDegree"], [fa ? "مؤسسه" : "Institution", "institution"], [fa ? "معدل" : "GPA", "gpa"], [fa ? "نظام نمره‌دهی" : "Scale", "gpaScale"]] },
    { title: fa ? "محدودیت‌ها" : "Constraints", step: 4, editLabel: fa ? "ویرایش کشورها" : "Edit countries", secondaryStep: 5, secondaryLabel: fa ? "ویرایش مالی" : "Edit funding", items: [[fa ? "کشور اصلی" : "Primary country", "primaryCountry"], [fa ? "کشورهای هدف" : "Target countries", "countries"], [fa ? "نیاز مالی" : "Funding need", "fundingNeed"], [fa ? "بودجهٔ سالانه" : "Annual budget", "annualBudget"]] },
    { title: fa ? "شواهد" : "Evidence", step: 2, editLabel: fa ? "ویرایش تجربه" : "Edit experience", secondaryStep: 3, secondaryLabel: fa ? "ویرایش آزمون‌ها" : "Edit tests", items: [[fa ? "تجربه" : "Experience", "experienceSummary"], [fa ? "آزمون" : "Test", "testType"], [fa ? "نمره" : "Score", "testScore"], [fa ? "فایل محلی" : "Local file", "supportingFile"]] },
  ];

  return (
    <section className="onboarding-system" data-data-mode={dataMode} data-hydrated={hydrated}>
      <header className="onboarding-progress-header">
        <div><span className="metadata">{fa ? "راه‌اندازی محلی برنامه" : "Local plan setup"}</span><strong>{fa ? `گام ${localNumber(step + 1, true)} از ${localNumber(onboardingSteps.length, true)}` : `Step ${step + 1} of ${onboardingSteps.length}`}</strong><h1>{fa ? current.fa : current.en}</h1></div>
        <ol aria-label={fa ? "پیشرفت راه‌اندازی" : "Onboarding progress"}>{onboardingSteps.map((item, index) => <li className={index < step ? "complete" : index === step ? "current" : ""} aria-current={index === step ? "step" : undefined} key={item.key}><i>{index < step ? <VerifiedIcon size={13} /> : localNumber(index + 1, fa)}</i><span>{fa ? item.fa : item.en}</span></li>)}</ol>
      </header>

      <div className="onboarding-layout">
        <form className="onboarding-form" onSubmit={(event) => { event.preventDefault(); continueFlow(); }} noValidate>
          <section className="onboarding-step-card">
            <header>
              <div><h2>{step === 0 ? (fa ? "برنامه‌ای که می‌خواهید بسازید" : "The plan you want to build") : step === 1 ? (fa ? "مبنای تحصیلی برنامه" : "The academic baseline") : step === 2 ? (fa ? "تجربه‌ای که باید دیده شود" : "Experience the plan should recognize") : step === 3 ? (fa ? "شواهد آزمون زبان" : "Language-test evidence") : step === 4 ? (fa ? "دامنهٔ جست‌وجوی کشورها" : "Your country search space") : step === 5 ? (fa ? "محدودیت مالی واقعی" : "Your real funding constraint") : (fa ? "پیش از ساخت برنامه بررسی کنید" : "Review before generating")}</h2><p>{step === 0 ? (fa ? "هدف را مشخص کنید؛ بعداً همهٔ جزئیات قابل ویرایش‌اند." : "Set the direction now; every detail remains editable later.") : step === 1 ? (fa ? "معدل همیشه همراه با نظام نمره‌دهی خوانده می‌شود." : "GPA is always interpreted with its grading scale.") : step === 2 ? (fa ? "فقط تجربه‌ای را وارد کنید که بتوانید بعداً با شواهد پشتیبانی کنید." : "Include only experience you could support with evidence later.") : step === 3 ? (fa ? "نداشتن نمره مانع ادامه نیست؛ وضعیت برنامه‌ریزی‌شده را انتخاب کنید." : "No score yet is not a blocker; choose the planned option.") : step === 4 ? (fa ? "کشورها و اولویت‌ها برای مقایسه‌اند، نه برای وعدهٔ نتیجه." : "Countries and priorities shape comparison—not an outcome promise.") : step === 5 ? (fa ? "توان مالی را واقع‌بینانه ثبت کنید؛ تطبیق‌های بعدی نمونه و نیازمند بررسی‌اند." : "Record a realistic constraint; later matches remain illustrative and require verification.") : (fa ? "منبع هر مقدار مشخص است: ورودی شما یا پیش‌فرض نمونه." : "Every value shows its source: your input or an illustrative default.")}</p></div>
              <span className="onboarding-sample-disclosure"><SimulatedIcon size={16} />{fa ? "داده‌های نمونه · فقط در این مرورگر" : "Illustrative data · this browser only"}</span>
            </header>

            <ErrorSummary ref={errorSummaryRef} title={fa ? "برای ادامه این موارد را اصلاح کنید" : "Fix these items to continue"} errors={showErrorSummary ? errors : {}} onSelect={focusField} />

            <div className="onboarding-fields">
              {step === 0 ? <>
                <TextField id="name" label={fa ? "نام کامل متقاضی" : "Applicant full name"} value={data.name} onChange={(value) => update("name", value)} autoComplete="name" required help={fa ? "این نام در فضای کار نمونه نمایش داده می‌شود." : "This name appears in the sample workspace."} {...common("name")} />
                <SegmentedControl id="degreeLevel" label={fa ? "مقطع هدف" : "Target degree"} value={data.degreeLevel} onChange={(value) => update("degreeLevel", value as DegreeLevel)} options={[{ value: "Master’s", label: fa ? "کارشناسی ارشد" : "Master’s" }, { value: "Bachelor’s", label: fa ? "کارشناسی" : "Bachelor’s" }, { value: "PhD", label: fa ? "دکتری" : "PhD" }]} required help={fa ? "فیلدهای مراحل بعد با این انتخاب سازگار می‌شوند." : "Later fields adapt to this selection."} error={visibleError("degreeLevel")} fa={fa} />
                <SelectField id="subject" label={fa ? "حوزهٔ اصلی تحصیل" : "Primary subject"} value={data.subject} onChange={(value) => update("subject", value)} onBlur={() => blur("subject")} options={["Data Science and AI", "Computer Science", "Engineering", "Business Analytics", "Public Policy"].map((value) => ({ value, label: value }))} placeholder={fa ? "انتخاب حوزه" : "Choose a subject"} required error={visibleError("subject")} fa={fa} />
                <SelectField id="intake" label={fa ? "ورودی هدف" : "Target intake"} value={data.intake} onChange={(value) => update("intake", value)} onBlur={() => blur("intake")} options={["Spring 2027", "Autumn 2027", "Spring 2028", "Still exploring"].map((value) => ({ value, label: value }))} placeholder={fa ? "انتخاب ورودی" : "Choose an intake"} required error={visibleError("intake")} fa={fa} />
              </> : null}

              {step === 1 ? <>
                <TextField id="currentDegree" label={fa ? "مدرک فعلی یا آخرین مدرک" : "Current or most recent degree"} value={data.currentDegree} onChange={(value) => update("currentDegree", value)} required {...common("currentDegree")} />
                <TextField id="institution" label={fa ? "دانشگاه یا مؤسسه" : "Institution"} value={data.institution} onChange={(value) => update("institution", value)} required {...common("institution")} />
                <div className="form-inline-grid">
                  <TextField id="gpa" label={fa ? "معدل" : "GPA"} value={data.gpa} onChange={(value) => update("gpa", value)} type="number" inputMode="decimal" min={0} step={0.01} required help={fa ? "اعداد برای خوانایی چپ‌به‌راست نمایش داده می‌شوند." : "Use the numeric value only."} {...common("gpa")} />
                  <SelectField id="gpaScale" label={fa ? "نظام نمره‌دهی" : "Grading scale"} value={data.gpaScale} onChange={(value) => update("gpaScale", value)} onBlur={() => blur("gpaScale")} options={["4", "10", "20", "100"].map((value) => ({ value, label: fa ? `از ${value}` : `Out of ${value}` }))} required error={visibleError("gpaScale")} fa={fa} />
                </div>
                <DateField id="graduationDate" label={fa ? "تاریخ فارغ‌التحصیلی" : "Graduation date"} value={data.graduationDate} onChange={(value) => update("graduationDate", value)} required {...common("graduationDate")} />
              </> : null}

              {step === 2 ? <>
                {data.degreeLevel !== "Bachelor’s" ? <TextField id="experienceYears" label={data.degreeLevel === "PhD" ? (fa ? "سال‌های تجربهٔ پژوهشی" : "Years of research experience") : (fa ? "سال‌های تجربهٔ مرتبط" : "Years of relevant experience")} value={data.experienceYears} onChange={(value) => update("experienceYears", value)} type="number" inputMode="numeric" min={0} max={50} required {...common("experienceYears")} /> : null}
                <TextAreaField id="experienceSummary" label={data.degreeLevel === "PhD" ? (fa ? "جهت و تجربهٔ پژوهشی" : "Research direction and experience") : data.degreeLevel === "Bachelor’s" ? (fa ? "فعالیت‌ها و پروژه‌های مدرسه" : "School activities and projects") : (fa ? "خلاصهٔ تجربهٔ مرتبط" : "Relevant experience summary")} value={data.experienceSummary} onChange={(value) => update("experienceSummary", value)} placeholder={fa ? "نقش، خروجی و چیزی که آموختید…" : "Role, output, and what you learned…"} required {...common("experienceSummary")} />
                <TextField id="projects" label={data.degreeLevel === "PhD" ? (fa ? "مقاله‌ها یا آثار در دست نگارش" : "Publications or working papers") : (fa ? "تعداد پروژه‌های مرتبط" : "Relevant project count")} value={data.projects} onChange={(value) => update("projects", value)} type="number" inputMode="numeric" min={0} step={1} optional {...common("projects")} />
                {data.degreeLevel !== "Bachelor’s" ? <SwitchField id="researchExperience" label={data.degreeLevel === "PhD" ? (fa ? "برای جست‌وجوی استاد آماده‌ام" : "I am ready for supervisor exploration") : (fa ? "تجربهٔ پژوهشی رسمی دارم" : "I have formal research experience")} checked={data.researchExperience} onChange={(value) => update("researchExperience", value)} help={fa ? "این گزینه فقط مسیر نمونه را شخصی‌سازی می‌کند." : "This only adapts the illustrative workflow."} fa={fa} optional /> : null}
              </> : null}

              {step === 3 ? <>
                <SelectField id="testType" label={fa ? "نوع آزمون زبان" : "Language test"} value={data.testType} onChange={(value) => update("testType", value)} onBlur={() => blur("testType")} options={["IELTS", "TOEFL iBT", "Planned / not taken"].map((value) => ({ value, label: value }))} required error={visibleError("testType")} fa={fa} />
                {data.testType !== "Planned / not taken" ? <TextField id="testScore" label={fa ? "نمرهٔ آزمون" : "Test score"} value={data.testScore} onChange={(value) => update("testScore", value)} type="number" inputMode="decimal" min={0} max={data.testType === "TOEFL iBT" ? 120 : 9} step={data.testType === "TOEFL iBT" ? 1 : 0.5} required {...common("testScore")} /> : null}
                <DateField id="testDate" label={fa ? "تاریخ آزمون یا تاریخ برنامه‌ریزی‌شده" : "Test or planned date"} value={data.testDate} onChange={(value) => update("testDate", value)} optional {...common("testDate")} />
                <UploadLikeField id="supportingFile" label={fa ? "مدرک آزمون نمونه" : "Sample test evidence"} selected={data.supportingFile} onChange={(value) => update("supportingFile", value)} fa={fa} />
              </> : null}

              {step === 4 ? <>
                <SelectField id="primaryCountry" label={fa ? "کشور اصلی برای نخستین مقایسه" : "Primary country for the first comparison"} value={data.primaryCountry} onChange={updatePrimaryCountry} onBlur={() => blur("primaryCountry")} options={["Italy", "Germany", "Netherlands", "Sweden", "Norway"].map((value) => ({ value, label: value }))} required error={visibleError("primaryCountry")} fa={fa} />
                <CheckboxCards id="countries" label={fa ? "کشورهای هدف" : "Target countries"} values={data.countries} onChange={(values) => update("countries", values)} options={["Italy", "Germany", "Netherlands", "Sweden", "Norway"].map((value) => ({ value, label: value }))} required help={fa ? "یک یا چند کشور را برای مقایسه انتخاب کنید." : "Choose one or more countries to compare."} error={visibleError("countries")} fa={fa} />
                <CheckboxCards id="priorities" label={fa ? "اولویت‌های مقایسه" : "Comparison priorities"} values={data.priorities} onChange={(values) => update("priorities", values)} options={[{ value: "Funding", label: fa ? "تأمین مالی" : "Funding" }, { value: "Course fit", label: fa ? "تناسب درسی" : "Course fit" }, { value: "Career", label: fa ? "مسیر شغلی" : "Career path" }, { value: "City", label: fa ? "تناسب شهر" : "City fit" }]} required error={visibleError("priorities")} fa={fa} />
              </> : null}

              {step === 5 ? <>
                <RadioCards id="fundingNeed" label={fa ? "وابستگی برنامه به تأمین مالی" : "How much the plan depends on funding"} value={data.fundingNeed} onChange={(value) => update("fundingNeed", value)} options={[{ value: "High", label: fa ? "زیاد" : "High", description: fa ? "بدون حمایت مالی برنامه عملی نیست" : "The plan is not feasible without support" }, { value: "Medium", label: fa ? "متوسط" : "Medium", description: fa ? "حمایت مالی دامنهٔ انتخاب را بیشتر می‌کند" : "Support expands the viable options" }, { value: "Low", label: fa ? "کم" : "Low", description: fa ? "بودجهٔ شخصی بیشتر هزینه‌ها را پوشش می‌دهد" : "Personal funds cover most costs" }]} required error={visibleError("fundingNeed")} fa={fa} />
                <div className="form-inline-grid">
                  <TextField id="annualBudget" label={fa ? "بودجهٔ سالانه" : "Annual budget"} value={data.annualBudget} onChange={(value) => update("annualBudget", value)} type="number" inputMode="decimal" min={0} step={100} required {...common("annualBudget")} />
                  <SelectField id="currency" label={fa ? "واحد پول" : "Currency"} value={data.currency} onChange={(value) => update("currency", value)} onBlur={() => blur("currency")} options={["EUR", "USD", "GBP"].map((value) => ({ value, label: value }))} required error={visibleError("currency")} fa={fa} />
                </div>
                <SliderField id="fundingFlexibility" label={fa ? "انعطاف‌پذیری در برابر هزینهٔ بیشتر" : "Flexibility for higher cost"} value={data.fundingFlexibility} min={0} max={5} minLabel={fa ? "بدون انعطاف" : "Fixed"} maxLabel={fa ? "انعطاف بیشتر" : "More flexible"} onChange={(value) => update("fundingFlexibility", value)} help={fa ? "این ترجیح شفاف است و احتمال پذیرش تولید نمی‌کند." : "This visible preference never produces an admission probability."} fa={fa} />
                <SwitchField id="scholarshipPriority" label={fa ? "فرصت‌های بورسیه در اولویت جست‌وجو باشند" : "Prioritize scholarship opportunities"} checked={data.scholarshipPriority} onChange={(value) => update("scholarshipPriority", value)} help={fa ? "نتایج بعدی نمونه‌اند و باید با منبع رسمی بررسی شوند." : "Later results are illustrative and require official verification."} fa={fa} />
              </> : null}

              {step === 6 ? <div className="onboarding-review-groups">{reviewGroups.map((group) => <section key={group.title}><header><h3>{group.title}</h3><div><button type="button" onClick={() => editStep(group.step)}>{group.editLabel}<ChevronInlineEndIcon size={14} /></button>{group.secondaryStep !== undefined ? <button type="button" onClick={() => editStep(group.secondaryStep!)}>{group.secondaryLabel}<ChevronInlineEndIcon size={14} /></button> : null}</div></header><dl>{group.items.map(([label, field]) => <div key={field}><dt>{label}<small className={modifiedFields.includes(field) ? "applicant-source" : "sample-source"}>{sourceLabel(field)}</small></dt><dd><bdi dir={typeof data[field] === "number" || field === "gpa" || field === "annualBudget" ? "ltr" : undefined}>{display(data[field])}</bdi></dd></div>)}</dl></section>)}</div> : null}
            </div>

            {step === 6 ? <div className="review-result-note"><SimulatedIcon size={18} /><span><strong>{fa ? "خروجی شبیه‌سازی‌شده و محلی" : "Simulated, local result"}</strong><p>{fa ? "«ساخت برنامهٔ نمونه» یک فضای کار نمایشی از همین ورودی‌ها می‌سازد. چیزی ارسال نمی‌شود و نتیجه توصیهٔ قطعی نیست." : "Generate sample plan creates a demo workspace from these inputs. Nothing is submitted, and the result is not a definitive recommendation."}</p></span></div> : null}

            <FormActionRow backLabel={fa ? "بازگشت" : "Back"} continueLabel={step === 6 ? (fa ? "ساخت برنامهٔ نمونه" : "Generate sample plan") : (fa ? "ادامه" : "Continue")} savedLabel={fa ? "پیش‌نویس در این مرورگر ذخیره شد" : "Draft saved in this browser"} backDisabled={step === 0} onBack={goBack} onContinue={continueFlow} primaryIcon submit />
          </section>
        </form>

        <aside className="onboarding-context-rail">
          <section><ApplicantProfileIcon size={20} /><span className="metadata">{fa ? "خلاصهٔ محلی" : "Local summary"}</span><h2>{data.name || (fa ? "متقاضی نمونه" : "Sample applicant")}</h2><dl><div><dt>{fa ? "مقطع" : "Degree"}</dt><dd>{data.degreeLevel}</dd></div><div><dt>{fa ? "حوزه" : "Subject"}</dt><dd>{data.subject}</dd></div><div><dt>{fa ? "کشور اصلی" : "Primary country"}</dt><dd>{data.primaryCountry}</dd></div></dl></section>
          <section className="onboarding-help-card"><HelpIcon size={18} /><div><strong>{fa ? "چرا این اطلاعات؟" : "Why these details?"}</strong><p>{fa ? "برای شکل‌دادن یک برنامهٔ نمونه و آشکارکردن محدودیت‌ها؛ نه برای پیش‌بینی پذیرش." : "To shape an illustrative plan and expose constraints—not to predict admission."}</p></div></section>
          <button type="button" className="onboarding-restart" onClick={() => setConfirmRestart(true)}>{fa ? "شروع دوبارهٔ نسخهٔ نمایشی" : "Restart demo"}</button>
        </aside>
      </div>
      {restartDialog}
    </section>
  );
}
