"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  scholarships,
  type FundingStatus,
  type Scholarship,
} from "@/data/demo";
import {
  emptyFundingFilters,
  filterScholarships,
  fundingStackSummary,
  type FundingFilterKey,
  type FundingFilters,
} from "@/lib/funding";
import type { Locale } from "@/lib/i18n";
import {
  BookmarkIcon,
  ChevronInlineEndIcon,
  CloseIcon,
  DeadlineIcon,
  EvidenceIcon,
  FilterIcon,
  FundingIcon,
  GridViewIcon,
  ListViewIcon,
  ProvenanceIcon,
  SortIcon,
  WarningIcon,
} from "./icons";

type FundingView = "grid" | "list";

const countryFa: Record<string, string> = {
  Italy: "ایتالیا",
  Germany: "آلمان",
  Sweden: "سوئد",
  Netherlands: "هلند",
  Norway: "نروژ",
};

const statusFa: Record<FundingStatus, string> = {
  "Potential match": "تطبیق احتمالی",
  "Verify rule": "نیازمند بررسی قاعده",
  "Not matched": "تطبیق ندارد",
};

const scholarshipNameFa: Record<string, string> = {
  "Regional Study Grant": "کمک‌هزینهٔ منطقه‌ای تحصیل",
  "Global Excellence Award": "جایزهٔ برتری جهانی",
  "Research Pathway Waiver": "معافیت مسیر پژوهشی",
  "International Talent Stipend": "کمک‌هزینهٔ استعداد بین‌المللی",
  "Academic Merit Grant": "کمک‌هزینهٔ شایستگی علمی",
};

const toFaDigits = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
const money = (value: number, fa: boolean) =>
  `€${fa ? toFaDigits(value.toLocaleString()) : value.toLocaleString()}`;
const localCountry = (value: string, fa: boolean) =>
  fa ? (countryFa[value] ?? value) : value;
const localName = (value: string, fa: boolean) =>
  fa ? (scholarshipNameFa[value] ?? value) : value;
const localStatus = (value: FundingStatus, fa: boolean) =>
  fa ? statusFa[value] : value;
const localDeadline = (record: Scholarship, fa: boolean) =>
  fa
    ? `نمونه · ${toFaDigits(8 + Number(record.id.split("-")[1]) - 1)} دسامبر ۲۰۲۶`
    : record.deadline;
const localReviewed = (record: Scholarship, fa: boolean) =>
  fa
    ? `بازبینی نمونه در ${toFaDigits(4 + ((Number(record.id.split("-")[1]) - 1) % 8))} ژوئیهٔ ۲۰۲۶`
    : record.evidenceReviewed;
const localDegree = (record: Scholarship, fa: boolean) =>
  fa
    ? record.degree === "Master's"
      ? "کارشناسی ارشد"
      : "کارشناسی"
    : record.degree;
const localRelationship = (record: Scholarship, fa: boolean) =>
  fa
    ? record.relationship === "Separate application"
      ? "درخواست جداگانه"
      : "بررسی خودکار"
    : record.relationship;
const localCoverage = (record: Scholarship, fa: boolean) => {
  if (!fa) return record.tuitionCoverage;
  return record.tuitionCoverage === "Full"
    ? "کامل"
    : record.tuitionCoverage === "Partial"
      ? "جزئی"
      : "بدون پوشش";
};
const localBenefit = (record: Scholarship, fa: boolean) => {
  if (!fa) return record.benefitSummary;
  if (record.tuitionCoverage === "Full")
    return "پوشش نمونهٔ کامل شهریه با بخش مشروط هزینهٔ زندگی.";
  if (record.tuitionCoverage === "Partial")
    return "کاهش نمونهٔ شهریه؛ هزینهٔ زندگی بر عهدهٔ متقاضی می‌ماند.";
  return "کمک‌هزینهٔ ماهانهٔ نمونه بدون معافیت اعلام‌شدهٔ شهریه.";
};
const localUncertainty = (record: Scholarship, fa: boolean) => {
  if (!fa) return record.uncertainty;
  if (record.status === "Potential match")
    return "سال درآمد و قاعدهٔ ترکیب هنوز به بررسی منبع رسمی نیاز دارد.";
  if (record.status === "Verify rule")
    return "متن ملیت یا وابستگی به پذیرش هنوز حل نشده است.";
  return "قاعدهٔ نمونهٔ فعلی ملیت با پروفایل سارا تطبیق ندارد.";
};

const focusableSelector =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),[tabindex]:not([tabindex="-1"])';

function useModalKeyboard({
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
    const items = Array.from(
      containerRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
    );
    items[0]?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        restoreRef.current?.focus();
        return;
      }
      if (event.key !== "Tab") return;
      const focusable = Array.from(
        containerRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
      );
      const first = focusable[0];
      const last = focusable.at(-1);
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

function FundingStatusBadge({
  record,
  fa,
}: {
  record: Scholarship;
  fa: boolean;
}) {
  const tone =
    record.status === "Potential match"
      ? "positive"
      : record.status === "Not matched"
        ? "critical"
        : "caution";
  return (
    <span className={`funding-status ${tone}`}>
      {localStatus(record.status, fa)}
    </span>
  );
}

export function FundingExplorer({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [filters, setFilters] = useState<FundingFilters>(emptyFundingFilters);
  const [expanded, setExpanded] = useState<FundingFilterKey[]>([
    "nationality",
    "country",
    "degree",
    "discipline",
    "fundingType",
  ]);
  const [sort, setSort] = useState("deadline");
  const [view, setView] = useState<FundingView>("grid");
  const [saved, setSaved] = useState<string[]>([]);
  const [stack, setStack] = useState<string[]>([]);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [stackOpen, setStackOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const filterRef = useRef<HTMLElement>(null);
  const stackRef = useRef<HTMLElement>(null);
  const filterTriggerRef = useRef<HTMLElement>(null);
  const stackTriggerRef = useRef<HTMLElement>(null);

  const closeFilters = useCallback(() => {
    setFiltersOpen(false);
    window.requestAnimationFrame(() => filterTriggerRef.current?.focus());
  }, []);
  const closeStack = useCallback(() => {
    setStackOpen(false);
    window.requestAnimationFrame(() => stackTriggerRef.current?.focus());
  }, []);

  useModalKeyboard({
    open: filtersOpen,
    containerRef: filterRef,
    restoreRef: filterTriggerRef,
    close: closeFilters,
  });
  useModalKeyboard({
    open: stackOpen,
    containerRef: stackRef,
    restoreRef: stackTriggerRef,
    close: closeStack,
  });

  useEffect(() => {
    let storedSaved: unknown = [];
    let storedStack: unknown = [];
    try {
      storedSaved = JSON.parse(
        localStorage.getItem("apply-jet:funding:saved") ?? "[]",
      );
      storedStack = JSON.parse(
        localStorage.getItem("apply-jet:funding:stack") ?? "[]",
      );
    } catch {
      localStorage.removeItem("apply-jet:funding:saved");
      localStorage.removeItem("apply-jet:funding:stack");
    }
    const frame = window.requestAnimationFrame(() => {
      if (Array.isArray(storedSaved)) setSaved(storedSaved.slice(0, scholarships.length));
      if (Array.isArray(storedStack)) setStack(storedStack.slice(0, 4));
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("apply-jet:funding:saved", JSON.stringify(saved));
  }, [hydrated, saved]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("apply-jet:funding:stack", JSON.stringify(stack));
  }, [hydrated, stack]);

  const groups = useMemo(
    () => [
      { key: "nationality" as const, label: fa ? "ملیت" : "Nationality", options: ["Iranian applicants", "International", "Non-EU"] },
      { key: "country" as const, label: fa ? "کشور مقصد" : "Target country", options: ["Italy", "Germany", "Sweden", "Netherlands", "Norway"] },
      { key: "degree" as const, label: fa ? "مقطع" : "Degree", options: ["Master's", "Bachelor's"] },
      { key: "discipline" as const, label: fa ? "رشته" : "Discipline", options: ["All disciplines", "STEM", "Data and AI"] },
      { key: "fundingType" as const, label: fa ? "نوع تأمین مالی" : "Funding type", options: ["Regional grant", "Merit award", "Research waiver"] },
      { key: "tuition" as const, label: fa ? "پوشش شهریه" : "Tuition coverage", options: ["Full", "Partial", "None"] },
      { key: "stipend" as const, label: fa ? "کمک‌هزینهٔ ماهانه" : "Stipend", options: ["No stipend", "Under €800/month", "€800+/month"] },
      { key: "deadline" as const, label: fa ? "مهلت نمونه" : "Illustrative deadline", options: ["Dec 2026"] },
      { key: "relationship" as const, label: fa ? "روش درخواست" : "Application route", options: ["Automatic consideration", "Separate application"] },
      { key: "returnObligation" as const, label: fa ? "تعهد بازگشت" : "Return-home obligation", options: ["Required", "None stated"] },
      { key: "admissionDependency" as const, label: fa ? "وابستگی به پذیرش" : "Admission dependency", options: ["Dependent", "Independent"] },
    ],
    [fa],
  );

  const localOption = useCallback(
    (key: FundingFilterKey, value: string) => {
      if (!fa) return value;
      if (key === "country") return countryFa[value] ?? value;
      const labels: Record<string, string> = {
        "Iranian applicants": "متقاضیان ایرانی",
        International: "بین‌المللی",
        "Non-EU": "خارج از اتحادیهٔ اروپا",
        "Master's": "کارشناسی ارشد",
        "Bachelor's": "کارشناسی",
        "All disciplines": "همهٔ رشته‌ها",
        STEM: "علوم و مهندسی",
        "Data and AI": "داده و هوش مصنوعی",
        "Regional grant": "کمک‌هزینهٔ منطقه‌ای",
        "Merit award": "جایزهٔ شایستگی",
        "Research waiver": "معافیت پژوهشی",
        Full: "کامل",
        Partial: "جزئی",
        None: "بدون پوشش",
        "No stipend": "بدون کمک‌هزینهٔ ماهانه",
        "Under €800/month": "کمتر از ۸۰۰ یورو در ماه",
        "€800+/month": "۸۰۰ یورو یا بیشتر در ماه",
        "Dec 2026": "دسامبر ۲۰۲۶",
        "Automatic consideration": "بررسی خودکار",
        "Separate application": "درخواست جداگانه",
        Required: "الزامی",
        "None stated": "اعلام نشده",
        Dependent: "وابسته",
        Independent: "مستقل",
      };
      return labels[value] ?? value;
    },
    [fa],
  );

  const activeFilters = useMemo(
    () =>
      groups.flatMap((group) =>
        filters[group.key].map((value) => ({
          key: group.key,
          value,
          label: localOption(group.key, value),
        })),
      ),
    [filters, groups, localOption],
  );

  const results = useMemo(() => {
    const filtered = filterScholarships(scholarships, filters);
    return [...filtered].sort((first, second) => {
      if (sort === "coverage")
        return second.tuitionValue - first.tuitionValue;
      if (sort === "stipend")
        return second.stipendMonthly - first.stipendMonthly;
      return (
        Date.parse(first.deadline.replace("Illustrative · ", "")) -
        Date.parse(second.deadline.replace("Illustrative · ", ""))
      );
    });
  }, [filters, sort]);

  const selectedSources = stack
    .map((id) => scholarships.find((record) => record.id === id))
    .filter((record): record is Scholarship => Boolean(record));
  const stackSummary = fundingStackSummary(selectedSources);

  const toggleFilter = (key: FundingFilterKey, value: string) =>
    setFilters((current) => ({
      ...current,
      [key]: current[key].includes(value)
        ? current[key].filter((item) => item !== value)
        : [...current[key], value],
    }));
  const clearAll = () => setFilters(emptyFundingFilters);
  const toggleSaved = (id: string) =>
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  const toggleStack = (id: string) =>
    setStack((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return current.length < 4 ? [...current, id] : current;
    });
  const openFilters = (trigger: HTMLElement) => {
    filterTriggerRef.current = trigger;
    setFiltersOpen(true);
  };
  const openStack = (trigger: HTMLElement) => {
    stackTriggerRef.current = trigger;
    setStackOpen(true);
  };

  const filterRail = (
    <aside
      className={`funding-filter-rail ${filtersOpen ? "open" : ""}`}
      aria-label={fa ? "فیلترهای تأمین مالی" : "Funding filters"}
      aria-modal={filtersOpen ? true : undefined}
      role={filtersOpen ? "dialog" : undefined}
      ref={filterRef}
    >
      <header><div><span className="metadata">{fa ? "پالایش قواعد" : "Rule filtering"}</span><h2>{fa ? "فیلترها" : "Filters"}</h2></div><button className="btn ghost icon-btn funding-filter-close" type="button" aria-label={fa ? "بستن فیلترها" : "Close filters"} onClick={closeFilters}><CloseIcon size={18} /></button></header>
      {activeFilters.length ? <button className="funding-clear-all" type="button" onClick={clearAll}>{fa ? "پاک‌کردن همه" : "Clear all"} · {activeFilters.length}</button> : null}
      <div className="funding-filter-groups">
        {groups.map((group, index) => (
          <details open={expanded.includes(group.key)} onToggle={(event) => { const open = event.currentTarget.open; setExpanded((current) => open ? current.includes(group.key) ? current : [...current, group.key] : current.filter((key) => key !== group.key)); }} key={group.key}>
            <summary><span>{group.label}</span><b>{filters[group.key].length}</b></summary>
            <div>{group.options.map((option) => <label key={option}><input type="checkbox" checked={filters[group.key].includes(option)} onChange={() => toggleFilter(group.key, option)} /><span>{localOption(group.key, option)}</span></label>)}</div>
          </details>
        ))}
      </div>
      <button className="btn primary funding-filter-results" type="button" onClick={closeFilters}>{fa ? `نمایش ${results.length} نتیجه` : `View ${results.length} results`}</button>
    </aside>
  );

  return (
    <div className="funding-explorer-page" data-data-mode="illustrative-demo">
      <header className="funding-page-header">
        <div><span className="status">{fa ? "دادهٔ نمونه" : "Illustrative data"}</span><h1>{fa ? "جست‌وجوی تأمین مالی" : "Funding explorer"}</h1><p>{fa ? "پوشش، تعهد، وابستگی و تداخل مهلت‌ها را پیش از ساخت ترکیب مالی بررسی کنید." : "Inspect coverage, obligations, dependencies, and deadline conflicts before building a funding combination."}</p></div>
        <span aria-live="polite"><BookmarkIcon size={17} />{fa ? `${saved.length} مورد ذخیره‌شده` : `${saved.length} saved`}</span>
      </header>

      {saved.length === 0 ? <div className="funding-empty-saved"><BookmarkIcon size={18} /><span><strong>{fa ? "هنوز منبع مالی ذخیره نشده" : "No funding saved yet"}</strong><small>{fa ? "یک فرصت را پس از بررسی قاعده ذخیره کنید تا برای سبد باقی بماند." : "Save one lead after checking its rule so it remains available for your portfolio."}</small></span><a href="#funding-results">{fa ? "بررسی نتایج" : "Review results"}</a></div> : null}

      <section className="funding-summary-strip" aria-label={fa ? "خلاصهٔ مالی" : "Funding summary"}>
        <div><small>{fa ? "وابستگی مالی" : "Funding dependency"}</small><strong>{fa ? "زیاد" : "High"}</strong><span>{fa ? "شهریه + هزینهٔ زندگی" : "Tuition + living costs"}</span></div>
        <div><small>{fa ? "برآورد مواجهه" : "Estimated exposure"}</small><strong><bdi dir="ltr">{money(18000, fa)}</bdi></strong><span>{fa ? "نمونه · سالانه" : "Illustrative · annual"}</span></div>
        <div><small>{fa ? "فرصت‌های تطبیق‌یافته" : "Matched opportunities"}</small><strong>{scholarships.filter((record) => record.status === "Potential match").length}</strong><span>{fa ? "بدون تضمین" : "No guarantee"}</span></div>
        <div><small>{fa ? "قواعد حل‌نشده" : "Unresolved rule checks"}</small><strong>{scholarships.filter((record) => record.status === "Verify rule").length}</strong><span>{fa ? "نیازمند منبع رسمی" : "Need official sources"}</span></div>
      </section>

      <div className="funding-workspace">
        {filterRail}
        <section className="funding-results-area" id="funding-results" aria-labelledby="funding-results-title">
          <div className="funding-results-toolbar">
            <div><strong id="funding-results-title" aria-live="polite">{fa ? `${results.length} فرصت` : `${results.length} opportunities`}</strong><button className="btn secondary funding-open-filters" type="button" onClick={(event) => openFilters(event.currentTarget)}><FilterIcon size={16} />{fa ? "فیلترها" : "Filters"}{activeFilters.length ? <b>{activeFilters.length}</b> : null}</button></div>
            <div><div className="funding-view-switcher" role="group" aria-label={fa ? "نمای نتایج" : "Results view"}><button type="button" aria-label={fa ? "شبکه" : "Grid"} aria-pressed={view === "grid"} onClick={() => setView("grid")}><GridViewIcon size={17} /></button><button type="button" aria-label={fa ? "فهرست" : "List"} aria-pressed={view === "list"} onClick={() => setView("list")}><ListViewIcon size={17} /></button></div><label className="funding-sort"><SortIcon size={16} /><span>{fa ? "مرتب‌سازی" : "Sort"}</span><select value={sort} onChange={(event) => setSort(event.target.value)}><option value="deadline">{fa ? "مهلت" : "Deadline"}</option><option value="coverage">{fa ? "پوشش شهریه" : "Tuition coverage"}</option><option value="stipend">{fa ? "کمک‌هزینه" : "Stipend"}</option></select></label></div>
          </div>

          {activeFilters.length ? <div className="funding-active-filters" aria-label={fa ? "فیلترهای فعال" : "Active filters"}>{activeFilters.map((entry) => <button type="button" onClick={() => toggleFilter(entry.key, entry.value)} key={`${entry.key}-${entry.value}`}>{entry.label}<CloseIcon size={13} /></button>)}</div> : null}

          {results.length === 0 ? (
            <div className="funding-no-results"><FundingIcon size={30} /><h2>{fa ? "این محدودیت‌ها همهٔ نتایج را حذف کردند" : "These constraints eliminated every result"}</h2><p>{fa ? "فیلترها حفظ شده‌اند. یک محدودیت را حذف کنید تا نتیجه‌ها دوباره ظاهر شوند." : "Your filters are preserved. Remove one constraint to bring relevant records back."}</p><div>{activeFilters.map((entry) => <button type="button" onClick={() => toggleFilter(entry.key, entry.value)} key={`${entry.key}-${entry.value}`}>{entry.label}<CloseIcon size={13} /></button>)}</div></div>
          ) : (
            <div className={`funding-results funding-results-${view}`}>
              {results.map((record) => (
                <article className="funding-result" key={record.id}>
                  <div className="funding-card-top"><span className="metadata">{record.id} · {fa ? "منبع نمونه" : "Illustrative source"} · {localOption("fundingType", record.type)}</span><FundingStatusBadge record={record} fa={fa} /></div>
                  <h2>{localName(record.name, fa)}</h2>
                  <p className="funding-scope">{localCountry(record.country, fa)} · {localDegree(record, fa)} · {localOption("discipline", record.discipline)}</p>
                  <strong className="funding-coverage">{localBenefit(record, fa)}</strong>
                  <dl className="funding-benefits">
                    <div><dt>{fa ? "شهریه" : "Tuition"}</dt><dd>{localCoverage(record, fa)} · <bdi dir="ltr">{money(record.tuitionValue, fa)}</bdi></dd></div>
                    <div><dt>{fa ? "کمک‌هزینه" : "Stipend"}</dt><dd>{record.stipendMonthly ? <bdi dir="ltr">{money(record.stipendMonthly, fa)} / {fa ? "ماه" : "month"}</bdi> : fa ? "ندارد" : "None"}</dd></div>
                    <div><dt>{fa ? "مدت" : "Duration"}</dt><dd>{fa ? `${toFaDigits(record.durationMonths)} ماه` : `${record.durationMonths} months`}</dd></div>
                    <div><dt>{fa ? "درخواست" : "Application"}</dt><dd>{localRelationship(record, fa)}</dd></div>
                  </dl>
                  <div className="funding-obligations"><span className={record.returnHomeObligation ? "attention" : ""}><WarningIcon size={15} />{fa ? "تعهد" : "Obligation"}: {record.returnHomeObligation ? (fa ? "بازگشت الزامی" : "Return home required") : fa ? "تعهدی اعلام نشده" : "None stated"}</span><span><EvidenceIcon size={15} />{fa ? "وابستگی" : "Dependency"}: {record.admissionDependency ? (fa ? "وابسته به پذیرش" : "Admission-dependent") : fa ? "مستقل از پذیرش" : "Independent"}</span></div>
                  <p className="funding-uncertainty"><WarningIcon size={14} />{localUncertainty(record, fa)}</p>
                  <div className="funding-deadline"><DeadlineIcon size={16} /><span><small>{fa ? "مهلت" : "Deadline"}</small><strong>{localDeadline(record, fa)}</strong></span></div>
                  <div className="funding-card-actions"><Link className="btn secondary" href={`/${locale}/demo/funding-detail`}>{fa ? "جزئیات" : "View details"}<ChevronInlineEndIcon size={15} /></Link><button className={`btn ghost ${saved.includes(record.id) ? "saved" : ""}`} type="button" aria-pressed={saved.includes(record.id)} onClick={() => toggleSaved(record.id)}><BookmarkIcon size={16} />{saved.includes(record.id) ? (fa ? "ذخیره شد" : "Saved") : fa ? "ذخیره" : "Save"}</button><button className={`btn ghost ${stack.includes(record.id) ? "selected" : ""}`} type="button" aria-pressed={stack.includes(record.id)} disabled={!stack.includes(record.id) && stack.length >= 4} onClick={() => toggleStack(record.id)}><FundingIcon size={16} />{stack.includes(record.id) ? (fa ? "در ترکیب" : "In stack") : fa ? "افزودن به ترکیب" : "Add to stack"}</button></div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="funding-mobile-actions"><button type="button" onClick={(event) => openFilters(event.currentTarget)}><FilterIcon size={17} />{fa ? "فیلتر" : "Filter"}{activeFilters.length ? <b>{activeFilters.length}</b> : null}</button><label><SortIcon size={17} /><select value={sort} onChange={(event) => setSort(event.target.value)} aria-label={fa ? "مرتب‌سازی" : "Sort funding"}><option value="deadline">{fa ? "مهلت" : "Deadline"}</option><option value="coverage">{fa ? "پوشش" : "Coverage"}</option><option value="stipend">{fa ? "کمک‌هزینه" : "Stipend"}</option></select></label></div>

      {stack.length ? <aside className={`funding-stack-tray ${stackSummary.conflicts.length ? "has-conflict" : ""}`} aria-label={fa ? "ترکیب مالی انتخاب‌شده" : "Selected funding stack"}><div><FundingIcon size={20} /><span><strong>{fa ? `${toFaDigits(stack.length)} لایهٔ مالی` : `${stack.length} funding layers`}</strong><small>{stackSummary.conflicts.length ? (fa ? "یک قاعدهٔ ترکیب متعارض است" : "A combination rule conflicts") : fa ? "ترکیب نمونه؛ نه تضمین مالی" : "Illustrative combination; not a guarantee"}</small></span></div><div>{selectedSources.map((record) => <span key={record.id}>{localName(record.name, fa)}<button type="button" aria-label={fa ? `حذف ${localName(record.name, fa)}` : `Remove ${record.name}`} onClick={() => toggleStack(record.id)}><CloseIcon size={12} /></button></span>)}</div><button className="btn primary" type="button" onClick={(event) => openStack(event.currentTarget)}>{fa ? "بررسی ترکیب" : "Review stack"}</button></aside> : null}

      <div className="funding-local-notice"><ProvenanceIcon size={17} /><span><strong>{fa ? "رکوردهای نمونه به‌صورت محلی در دسترس‌اند" : "Illustrative records remain available locally"}</strong><small>{fa ? "در حالت آفلاین، وضعیت زندهٔ منبع و تغییر قواعد قابل به‌روزرسانی نیست." : "When offline, live source availability and rule changes cannot update."}</small></span></div>

      <details className="funding-state-reference"><summary>{fa ? "نمایش حالت‌های خالی و محلی" : "Preview empty and local states"}</summary><div><article><BookmarkIcon size={18} /><strong>{fa ? "بدون مورد ذخیره‌شده" : "No saved funding"}</strong><p>{fa ? "اقدام بعد: یک قاعده را بررسی و فرصت را ذخیره کنید." : "Next: verify one rule and save the lead."}</p></article><article><WarningIcon size={18} /><strong>{fa ? "آفلاین / خطای محلی" : "Offline / local error"}</strong><p>{fa ? "۱۰ رکورد نمونه باقی می‌ماند؛ تازگی منبع به‌روزرسانی نمی‌شود." : "10 illustrative records remain; source freshness will not update."}</p></article></div></details>

      {filtersOpen ? <button className="funding-filter-backdrop" type="button" aria-label={fa ? "بستن فیلترها" : "Close filters"} onClick={closeFilters} /> : null}

      {stackOpen ? <div className="funding-stack-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeStack(); }}><section className="funding-stack-dialog" role="dialog" aria-modal="true" aria-labelledby="funding-stack-title" ref={stackRef}><header><div><span className="status">{fa ? "ترکیب نمونه" : "Illustrative combination"}</span><h2 id="funding-stack-title">{fa ? "لایه‌های تأمین مالی" : "Funding stack layers"}</h2><p>{fa ? "هر منبع جداگانه نمایش داده می‌شود؛ جمع عددی به معنی امکان ترکیب یا تضمین پرداخت نیست." : "Each source remains separate; numeric totals do not imply combinability or guaranteed payment."}</p></div><button className="btn ghost icon-btn" type="button" aria-label={fa ? "بستن ترکیب مالی" : "Close funding stack"} onClick={closeStack}><CloseIcon /></button></header><div className="funding-stack-body"><div className="funding-layer-visual"><span className="metadata">{fa ? "لایه‌ها، نه جمع تضمین‌شده" : "Layers, not a guaranteed total"}</span>{selectedSources.map((record, index) => <article style={{ "--layer-index": index } as React.CSSProperties} key={record.id}><FundingStatusBadge record={record} fa={fa} /><strong>{localName(record.name, fa)}</strong><small>{localCoverage(record, fa)} · {localRelationship(record, fa)}</small>{record.cannotCombineWith.some((id) => stack.includes(id)) ? <b><WarningIcon size={14} />{fa ? "با یک لایهٔ انتخاب‌شده قابل ترکیب نیست" : "May not combine with a selected layer"}</b> : null}</article>)}</div><div className="funding-stack-ledger"><div><small>{fa ? "پوشش شهریه" : "Tuition"}</small><strong><bdi dir="ltr">{money(stackSummary.tuitionValue, fa)}</bdi></strong></div><div><small>{fa ? "کمک‌هزینه" : "Stipend"}</small><strong><bdi dir="ltr">{money(stackSummary.stipendValue, fa)}</bdi></strong></div><div><small>{fa ? "مواجههٔ باقی‌مانده" : "Remaining exposure"}</small><strong><bdi dir="ltr">{money(stackSummary.remainingExposure, fa)}</bdi></strong></div><div className={stackSummary.conflicts.length ? "critical" : ""}><small>{fa ? "ریسک هم‌پوشانی" : "Overlap risk"}</small><strong>{stackSummary.conflicts.length ? (fa ? `${toFaDigits(stackSummary.conflicts.length)} تعارض` : `${stackSummary.conflicts.length} conflict`) : fa ? "تعارض شناخته‌شده ندارد" : "No known conflict"}</strong></div><div className={stackSummary.deadlineConflict ? "attention" : ""}><small>{fa ? "تداخل مهلت" : "Deadline conflict"}</small><strong>{stackSummary.deadlineConflict ? (fa ? "مهلت‌ها سه روز یا کمتر فاصله دارند" : "Deadlines are within three days") : fa ? "فاصلهٔ قابل مدیریت" : "No tight cluster"}</strong></div><div><small>{fa ? "وابستگی" : "Dependency"}</small><strong>{fa ? `${toFaDigits(stackSummary.admissionDependencies)} مورد وابسته به پذیرش` : `${stackSummary.admissionDependencies} admission-dependent`}</strong></div><div className={stackSummary.obligations ? "attention" : ""}><small>{fa ? "تعهد" : "Obligation"}</small><strong>{fa ? `${toFaDigits(stackSummary.obligations)} تعهد بازگشت` : `${stackSummary.obligations} return-home obligations`}</strong></div></div><p className="funding-stack-summary">{stackSummary.conflicts.length ? (fa ? "خلاصهٔ ساده: این منابع را فعلاً با هم جمع نکنید. ابتدا متن رسمی منع ترکیب را بررسی کنید و سپس مواجههٔ مالی را دوباره محاسبه کنید." : "Plain-language summary: do not add these sources together yet. Verify the official non-combination wording, then recalculate exposure.") : fa ? "خلاصهٔ ساده: این ترکیب فقط یک سناریوی نمونه است. پذیرش، قواعد پرداخت، تعهدها و قابلیت ترکیب باید جداگانه تأیید شوند." : "Plain-language summary: this is an illustrative scenario only. Admission, payment rules, obligations, and combinability require separate verification."}</p></div><footer><button className="btn primary" type="button" onClick={closeStack}>{fa ? "بازگشت به فرصت‌ها" : "Return to opportunities"}</button></footer></section></div> : null}
    </div>
  );
}

const fundingTabs = [
  "Overview",
  "Eligibility",
  "Benefits",
  "Obligations",
  "Documents",
  "Dates",
  "Evidence",
] as const;
const fundingTabFa: Record<(typeof fundingTabs)[number], string> = {
  Overview: "نمای کلی",
  Eligibility: "شرایط",
  Benefits: "مزایا",
  Obligations: "تعهدها",
  Documents: "مدارک",
  Dates: "تاریخ‌ها",
  Evidence: "شواهد",
};

export function FundingDetail({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const record = scholarships[0];
  const [activeTab, setActiveTab] = useState<(typeof fundingTabs)[number]>("Overview");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let stored: unknown = [];
    try {
      stored = JSON.parse(
        localStorage.getItem("apply-jet:funding:saved") ?? "[]",
      );
    } catch {
      localStorage.removeItem("apply-jet:funding:saved");
    }
    const frame = window.requestAnimationFrame(() => {
      setSaved(Array.isArray(stored) && stored.includes(record.id));
    });
    return () => window.cancelAnimationFrame(frame);
  }, [record.id]);

  const toggleSaved = () => {
    setSaved((current) => {
      const next = !current;
      try {
        const stored = JSON.parse(localStorage.getItem("apply-jet:funding:saved") ?? "[]");
        const values = Array.isArray(stored) ? stored.filter((id) => id !== record.id) : [];
        if (next) values.push(record.id);
        localStorage.setItem("apply-jet:funding:saved", JSON.stringify(values));
      } catch {
        localStorage.setItem("apply-jet:funding:saved", JSON.stringify(next ? [record.id] : []));
      }
      return next;
    });
  };

  const rules = fa
    ? [
        ["ملیت", "متقاضی خارج از اتحادیهٔ اروپا", "ملیت ایرانی در پروفایل مرجع", "قاعدهٔ نمونه تطبیق دارد.", "تعریف اقامت باید تأیید شود.", "بررسی تعریف اقامت"],
        ["پذیرش", "پذیرش ثبت‌شده پیش از پرداخت", "هنوز پذیرشی ثبت نشده", "فرصت به پذیرش وابسته است.", "تاریخ ثبت پذیرش روشن نیست.", "تأیید توالی پذیرش"],
        ["درآمد خانوار", "مدارک سال درآمد تعیین‌شده", "مدرک درآمد متصل نشده", "مدرک ناقص است.", "سال مالی نمونه ممکن است تغییر کند.", "افزودن مدرک درآمد"],
      ]
    : [
        ["Nationality", "Applicant outside the EU", "Iranian nationality in canonical profile", "The illustrative rule aligns.", "Residence definition needs verification.", "Verify residence definition"],
        ["Admission", "Recorded admission before payment", "No admission recorded yet", "Funding depends on admission.", "The admission-recording date is unclear.", "Verify admission sequence"],
        ["Household income", "Documents for the specified income year", "No income evidence linked", "Evidence is missing.", "The illustrative fiscal year may change.", "Add income evidence"],
      ];

  return (
    <div className="funding-detail-page" data-data-mode="illustrative-demo">
      <header className="funding-detail-header"><div><span className="metadata">{fa ? "کمک‌هزینهٔ منطقه‌ای" : "Regional grant"} · {localCountry(record.country, fa)}</span><h1>{localName(record.name, fa)}</h1><p>{fa ? "قاعده، مدرک متقاضی، تعهد و اقدام بعدی در یک نمای قابل بررسی." : "Rule, applicant evidence, obligation, and next action in one inspectable view."}</p><div><span className="status">{fa ? "وضعیت نمونه · در دسترس بودن زنده نیست" : "Illustrative status · not live availability"}</span><FundingStatusBadge record={record} fa={fa} /></div></div><button className={`btn secondary ${saved ? "saved" : ""}`} type="button" aria-pressed={saved} onClick={toggleSaved}><BookmarkIcon size={17} />{saved ? (fa ? "ذخیره شد" : "Saved") : fa ? "ذخیره" : "Save funding"}</button></header>
      <div className="funding-detail-tabs" role="tablist" aria-label={fa ? "بخش‌های تأمین مالی" : "Funding sections"}>{fundingTabs.map((tab) => <button type="button" role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)} key={tab}>{fa ? fundingTabFa[tab] : tab}</button>)}</div>
      <label className="funding-detail-switcher"><span>{fa ? "بخش" : "Section"}</span><select value={activeTab} onChange={(event) => setActiveTab(event.target.value as (typeof fundingTabs)[number])}>{fundingTabs.map((tab) => <option key={tab} value={tab}>{fa ? fundingTabFa[tab] : tab}</option>)}</select></label>
      <div className="funding-detail-layout">
        <section className="funding-detail-primary">
          {activeTab === "Overview" || activeTab === "Eligibility" ? <>
            <section className="funding-detail-overview"><span className="metadata">{fa ? "مزایا و تعهدها با وزن برابر" : "Benefits and obligations, equally visible"}</span><h2>{fa ? "خلاصهٔ قابل بررسی" : "Inspectable funding summary"}</h2><div><article><FundingIcon size={20} /><strong>{fa ? "مزیت نمونه" : "Illustrative benefit"}</strong><p>{localBenefit(record, fa)}</p></article><article className="obligation"><WarningIcon size={20} /><strong>{fa ? "تعهد" : "Obligation"}</strong><p>{fa ? "پرداخت به ثبت پذیرش و مدارک درآمد وابسته است؛ تعهد بازگشت برای این رکورد اعلام نشده." : "Payment depends on recorded admission and income evidence; no return-home obligation is stated for this record."}</p></article></div></section>
            <section className="funding-rule-list"><header><div><span className="metadata">{fa ? "قاعده در برابر مدرک" : "Rule against evidence"}</span><h2>{fa ? "بررسی شرایط" : "Eligibility rules"}</h2></div><span className="status">{fa ? "احتمال پذیرش نیست" : "Not admission probability"}</span></header>{rules.map((rule, index) => <article className={`funding-rule-row ${index === 2 ? "disqualifier" : index === 1 ? "obligation" : ""}`} key={rule[0]}><div><small>{fa ? "قاعده" : "Rule"}</small><strong>{rule[0]}</strong><p>{rule[1]}</p></div><div><small>{fa ? "مدرک سارا" : "Sara’s evidence"}</small><p>{rule[2]}</p></div><div><small>{fa ? "تفسیر" : "Interpretation"}</small><p>{rule[3]}</p></div><div><small>{fa ? "ابهام" : "Uncertainty"}</small><p>{rule[4]}</p></div><div><small>{fa ? "اقدام بعدی" : "Next action"}</small><strong>{rule[5]}</strong></div></article>)}</section>
          </> : <section className="funding-detail-placeholder"><span className="metadata">{fa ? "بخش نمونه" : "Illustrative section"}</span><h2>{fa ? fundingTabFa[activeTab] : activeTab}</h2><p>{fa ? "این بخش وضعیت منبع، ورودی متقاضی، تفسیر، ابهام و اقدام بعدی را بدون ادعای دسترسی زنده نمایش می‌دهد." : "This section keeps source state, applicant input, interpretation, uncertainty, and next action visible without claiming live availability."}</p></section>}
        </section>
        <aside className="funding-evidence-rail"><header><EvidenceIcon size={19} /><div><small>{fa ? "خلاصهٔ شواهد" : "Evidence summary"}</small><strong>{fa ? "منبع نمونهٔ قابل بررسی" : "Inspectable illustrative source"}</strong></div></header><div><small>{fa ? "وضعیت" : "Status"}</small><FundingStatusBadge record={record} fa={fa} /></div><div><small>{fa ? "پوشش" : "Coverage"}</small><strong>{localCoverage(record, fa)} · <bdi dir="ltr">{money(record.tuitionValue, fa)}</bdi></strong></div><div><small>{fa ? "وابستگی" : "Dependency"}</small><strong>{fa ? "وابسته به پذیرش" : "Admission-dependent"}</strong></div><div className="attention"><small>{fa ? "تعهد / ریسک" : "Obligation / risk"}</small><strong>{fa ? "مدارک درآمد پیش از پرداخت" : "Income evidence before payment"}</strong></div><div><small>{fa ? "تازگی" : "Freshness"}</small><strong>{localReviewed(record, fa)}</strong></div><div><small>{fa ? "اقدام بعدی" : "Next action"}</small><strong>{fa ? "سال درآمد و قاعدهٔ ترکیب را تأیید کنید" : "Verify income year and combination rule"}</strong></div><Link className="btn primary" href={`/${locale}/demo/evidence-vault`}>{fa ? "بازکردن شواهد" : "Open evidence"}</Link></aside>
      </div>
    </div>
  );
}
