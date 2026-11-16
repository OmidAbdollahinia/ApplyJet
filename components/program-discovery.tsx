"use client";

import Link from "next/link";
import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { applicant, programs, type Program, type ProgramStatus } from "@/data/demo";
import type { Locale } from "@/lib/i18n";
import {
  BookmarkIcon,
  ChevronInlineEndIcon,
  CloseIcon,
  CompareIcon,
  DeadlineIcon,
  DocumentVaultIcon,
  EvidenceIcon,
  FilterIcon,
  FundingIcon,
  GridViewIcon,
  ListViewIcon,
  MapViewIcon,
  MissingEvidenceIcon,
  ProgramDiscoveryIcon,
  ProvenanceIcon,
  SearchIcon,
  SortIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";

type FilterKey =
  | "country"
  | "degree"
  | "discipline"
  | "eligibility"
  | "funding"
  | "tuition"
  | "deadline"
  | "language"
  | "prerequisites"
  | "tests"
  | "duration"
  | "intake"
  | "orientation";

type FilterState = Record<FilterKey, string[]>;
type ViewMode = "list" | "grid" | "map";

const emptyFilters: FilterState = {
  country: [],
  degree: [],
  discipline: [],
  eligibility: [],
  funding: [],
  tuition: [],
  deadline: [],
  language: [],
  prerequisites: [],
  tests: [],
  duration: [],
  intake: [],
  orientation: [],
};

const statusFa: Record<ProgramStatus, string> = {
  Eligible: "واجد شرایط",
  "Likely eligible": "احتمالاً واجد شرایط",
  Conditional: "مشروط",
  "Missing evidence": "مدرک ناقص",
  Ambiguous: "مبهم",
  "Not eligible": "فاقد شرایط",
};

const countryFa: Record<string, string> = {
  Italy: "ایتالیا",
  Germany: "آلمان",
  Netherlands: "هلند",
  Norway: "نروژ",
  Sweden: "سوئد",
};

const fundingFa: Record<Program["funding"], string> = {
  Strong: "قوی",
  Possible: "ممکن",
  Limited: "محدود",
};

const disciplineFa: Record<string, string> = {
  "Data Science": "علم داده",
  "Artificial Intelligence": "هوش مصنوعی",
  "Computer Science": "علوم کامپیوتر",
  "Business Analytics": "تحلیل کسب‌وکار",
  Economics: "اقتصاد",
  Engineering: "مهندسی",
  Finance: "مالی",
  "Public Policy": "سیاست‌گذاری عمومی",
};

const localStatus = (status: ProgramStatus, fa: boolean) =>
  fa ? statusFa[status] : status;
const localCountry = (country: string, fa: boolean) =>
  fa ? (countryFa[country] ?? country) : country;
const localFunding = (funding: Program["funding"], fa: boolean) =>
  fa ? fundingFa[funding] : funding;
const localDiscipline = (discipline: string, fa: boolean) =>
  fa ? (disciplineFa[discipline] ?? discipline) : discipline;
const localDegree = (degree: Program["degree"], fa: boolean) =>
  fa ? (degree === "Master's" ? "کارشناسی ارشد" : "کارشناسی") : degree;
const toFaDigits = (value: string | number) =>
  String(value).replace(/\d/g, (digit) => "۰۱۲۳۴۵۶۷۸۹"[Number(digit)]);
const programIndex = (program: Program) => Number(program.id.split("-")[1]) - 101;
const localDeadline = (program: Program, fa: boolean) =>
  fa
    ? `نمونه · ${toFaDigits(15 + programIndex(program))} ژانویهٔ ۲۰۲۷`
    : program.deadline;
const localTuition = (program: Program, fa: boolean) => {
  if (program.tuition === 0) return fa ? "بدون شهریه" : "No tuition";
  const formatted = program.tuition.toLocaleString();
  return `€${fa ? toFaDigits(formatted) : formatted}`;
};
const localReviewed = (program: Program, fa: boolean) =>
  fa
    ? `بازبینی نمونه در ${toFaDigits(12 + (programIndex(program) % 8))} ژوئن ۲۰۲۶`
    : program.evidenceReviewed;
const localEvidenceConfidence = (program: Program, fa: boolean) => {
  if (!fa) return program.evidenceConfidence;
  return program.evidenceConfidence === "High"
    ? "بالا"
    : program.evidenceConfidence === "Medium"
      ? "متوسط"
      : "نیازمند بررسی";
};
const localDuration = (program: Program, fa: boolean) =>
  fa
    ? program.duration === "18 months"
      ? "۱۸ ماه"
      : "۲۴ ماه"
    : program.duration;
const localPrerequisite = (program: Program, fa: boolean) => {
  if (!fa) return program.prerequisites;
  return program.prerequisites === "Course mapping"
    ? "تطبیق درس"
    : program.prerequisites === "Portfolio review"
      ? "بررسی نمونه‌کار"
      : "تطبیق مدرک";
};
const localFitSummary = (program: Program, fa: boolean) =>
  fa
    ? programIndex(program) % 2
      ? "برنامهٔ درسی با پروژه‌های دانشگاهی سارا هم‌راستایی خوبی دارد."
      : "الگوی پیش‌نیازها با درس‌های تأییدشدهٔ سارا هم‌راستاست."
    : program.fitSummary;
const localUncertainty = (program: Program, fa: boolean) => {
  if (!fa) return program.uncertainty;
  return program.status === "Eligible" || program.status === "Likely eligible"
    ? "شهریهٔ نهایی و تقویم تأمین مالی هنوز به بررسی منبع رسمی نیاز دارد."
    : "یک پیش‌نیاز رسمی یا تفسیر منبع هنوز حل نشده است.";
};

const tuitionBand = (program: Program) => {
  if (program.tuition === 0) return "No tuition";
  if (program.tuition < 5000) return "Under €5k";
  if (program.tuition <= 15000) return "€5k–€15k";
  return "Over €15k";
};

const filterValue = (program: Program, key: FilterKey) => {
  const values: Record<FilterKey, string> = {
    country: program.country,
    degree: program.degree,
    discipline: program.discipline,
    eligibility: program.status,
    funding: program.funding,
    tuition: tuitionBand(program),
    deadline: "Jan 2027",
    language: program.language,
    prerequisites: program.prerequisites,
    tests: program.test,
    duration: program.duration,
    intake: program.intake,
    orientation: program.orientation,
  };
  return values[key];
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
    const focusable = Array.from(
      containerRef.current?.querySelectorAll<HTMLElement>(focusableSelector) ?? [],
    );
    focusable[0]?.focus();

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
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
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

function StatusPill({ program, fa }: { program: Program; fa: boolean }) {
  const tone =
    program.status === "Eligible" || program.status === "Likely eligible"
      ? "positive"
      : program.status === "Not eligible" ||
          program.status === "Missing evidence"
        ? "critical"
        : "caution";
  return (
    <span className={`program-status ${tone}`}>
      {localStatus(program.status, fa)}
    </span>
  );
}

function ResultSignals({
  program,
  fa,
  openEvidence,
}: {
  program: Program;
  fa: boolean;
  openEvidence: (program: Program, trigger: HTMLButtonElement) => void;
}) {
  return (
    <div className="program-result-signals">
      <StatusPill program={program} fa={fa} />
      <span>
        <FundingIcon size={15} />
        {fa ? "تأمین مالی" : "Funding"}: {localFunding(program.funding, fa)}
      </span>
      <button
        type="button"
        onClick={(event) => openEvidence(program, event.currentTarget)}
      >
        <EvidenceIcon size={15} />
        {fa ? "اطمینان شواهد" : "Evidence confidence"}: {localEvidenceConfidence(program, fa)}
      </button>
    </div>
  );
}

function ResultActions({
  program,
  locale,
  fa,
  saved,
  compared,
  comparisonFull,
  toggleSaved,
  toggleCompared,
}: {
  program: Program;
  locale: Locale;
  fa: boolean;
  saved: boolean;
  compared: boolean;
  comparisonFull: boolean;
  toggleSaved: (id: string) => void;
  toggleCompared: (id: string) => void;
}) {
  return (
    <div className="program-result-actions">
      <button
        className={`program-save-action ${saved ? "saved" : ""}`}
        type="button"
        aria-pressed={saved}
        onClick={() => toggleSaved(program.id)}
      >
        <BookmarkIcon size={17} />
        {saved ? (fa ? "ذخیره شد" : "Saved") : fa ? "ذخیره" : "Save"}
      </button>
      <label className="program-compare-check">
        <input
          type="checkbox"
          checked={compared}
          disabled={!compared && comparisonFull}
          onChange={() => toggleCompared(program.id)}
        />
        <span>{fa ? "مقایسه" : "Compare"}</span>
      </label>
      <Link className="btn secondary" href={`/${locale}/demo/program-detail`}>
        {fa ? "جزئیات" : "View details"}
        <ChevronInlineEndIcon size={15} />
      </Link>
    </div>
  );
}

export function ProgramDiscovery({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<FilterState>(emptyFilters);
  const [expandedFilters, setExpandedFilters] = useState<FilterKey[]>([
    "country",
    "degree",
    "discipline",
    "eligibility",
    "funding",
  ]);
  const [sort, setSort] = useState("evidence");
  const [view, setView] = useState<ViewMode>("list");
  const [saved, setSaved] = useState<string[]>([]);
  const [compared, setCompared] = useState<string[]>([]);
  const [evidence, setEvidence] = useState<Program | null>(null);
  const [evidenceClosing, setEvidenceClosing] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [refreshing, setRefreshing] = useState(false);
  const [hydrated, setHydrated] = useState(false);
  const refreshTimer = useRef<number | undefined>(undefined);
  const evidenceCloseTimer = useRef<number | undefined>(undefined);
  const filterRailRef = useRef<HTMLElement>(null);
  const evidenceDrawerRef = useRef<HTMLElement>(null);
  const comparisonRef = useRef<HTMLElement>(null);
  const lastFilterTriggerRef = useRef<HTMLElement>(null);
  const lastEvidenceTriggerRef = useRef<HTMLElement>(null);
  const lastComparisonTriggerRef = useRef<HTMLElement>(null);

  const closeFilters = useCallback(() => {
    setFiltersOpen(false);
    window.requestAnimationFrame(() => lastFilterTriggerRef.current?.focus());
  }, []);
  const closeEvidence = useCallback(() => {
    if (evidenceCloseTimer.current) return;
    const finish = () => {
      setEvidence(null);
      setEvidenceClosing(false);
      evidenceCloseTimer.current = undefined;
      window.requestAnimationFrame(() => lastEvidenceTriggerRef.current?.focus());
    };
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      finish();
      return;
    }
    setEvidenceClosing(true);
    evidenceCloseTimer.current = window.setTimeout(finish, 240);
  }, []);
  const closeComparison = useCallback(() => {
    setComparisonOpen(false);
    window.requestAnimationFrame(() =>
      lastComparisonTriggerRef.current?.focus(),
    );
  }, []);

  useModalKeyboard({
    open: filtersOpen,
    containerRef: filterRailRef,
    restoreRef: lastFilterTriggerRef,
    close: closeFilters,
  });
  useModalKeyboard({
    open: Boolean(evidence),
    containerRef: evidenceDrawerRef,
    restoreRef: lastEvidenceTriggerRef,
    close: closeEvidence,
  });
  useModalKeyboard({
    open: comparisonOpen,
    containerRef: comparisonRef,
    restoreRef: lastComparisonTriggerRef,
    close: closeComparison,
  });

  useEffect(() => {
    let savedValue: unknown = [];
    let comparedValue: unknown = [];
    let storedView: string | null = null;
    try {
      savedValue = JSON.parse(
        localStorage.getItem("apply-jet:programs:saved") ?? "[]",
      );
      comparedValue = JSON.parse(
        localStorage.getItem("apply-jet:programs:compare") ?? "[]",
      );
      storedView = localStorage.getItem("apply-jet:programs:view");
    } catch {
      localStorage.removeItem("apply-jet:programs:saved");
      localStorage.removeItem("apply-jet:programs:compare");
    }
    const frame = window.requestAnimationFrame(() => {
      if (Array.isArray(savedValue)) setSaved(savedValue.slice(0, programs.length));
      if (Array.isArray(comparedValue)) setCompared(comparedValue.slice(0, 4));
      if (storedView === "list" || storedView === "grid" || storedView === "map") {
        setView(storedView);
      }
      setHydrated(true);
    });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("apply-jet:programs:saved", JSON.stringify(saved));
  }, [hydrated, saved]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem(
      "apply-jet:programs:compare",
      JSON.stringify(compared),
    );
  }, [compared, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    localStorage.setItem("apply-jet:programs:view", view);
  }, [hydrated, view]);

  useEffect(
    () => () => {
      if (refreshTimer.current) window.clearTimeout(refreshTimer.current);
      if (evidenceCloseTimer.current) window.clearTimeout(evidenceCloseTimer.current);
    },
    [],
  );

  const updateResults = useCallback((update: () => void) => {
    update();
    setRefreshing(true);
    if (refreshTimer.current) window.clearTimeout(refreshTimer.current);
    refreshTimer.current = window.setTimeout(() => setRefreshing(false), 120);
  }, []);

  const filterGroups = useMemo(
    () => [
      { key: "country" as const, title: fa ? "کشور" : "Country", options: ["Italy", "Germany", "Netherlands", "Norway", "Sweden"] },
      { key: "degree" as const, title: fa ? "مقطع" : "Degree", options: ["Master's", "Bachelor's"] },
      { key: "discipline" as const, title: fa ? "رشته" : "Discipline", options: Array.from(new Set(programs.map((program) => program.discipline))) },
      { key: "eligibility" as const, title: fa ? "وضعیت شرایط" : "Eligibility", options: ["Eligible", "Likely eligible", "Conditional", "Missing evidence", "Ambiguous", "Not eligible"] },
      { key: "funding" as const, title: fa ? "تأمین مالی" : "Funding", options: ["Strong", "Possible", "Limited"] },
      { key: "tuition" as const, title: fa ? "شهریه" : "Tuition", options: ["No tuition", "Under €5k", "€5k–€15k", "Over €15k"] },
      { key: "deadline" as const, title: fa ? "مهلت" : "Deadline", options: ["Jan 2027"] },
      { key: "language" as const, title: fa ? "زبان" : "Language", options: ["English"] },
      { key: "prerequisites" as const, title: fa ? "پیش‌نیازها" : "Prerequisites", options: ["Course mapping", "Portfolio review", "Degree match"] },
      { key: "tests" as const, title: fa ? "آزمون‌ها" : "Tests", options: ["IELTS 6.5", "IELTS 7.0"] },
      { key: "duration" as const, title: fa ? "مدت" : "Duration", options: ["18 months", "24 months"] },
      { key: "intake" as const, title: fa ? "ورودی" : "Intake", options: ["Autumn 2027", "Spring 2027"] },
      { key: "orientation" as const, title: fa ? "شیوهٔ برگزاری" : "Orientation", options: ["On campus", "Hybrid"] },
    ],
    [fa],
  );

  const localOption = useCallback((key: FilterKey, option: string) => {
    if (!fa) return option;
    if (key === "country") return localCountry(option, true);
    if (key === "degree")
      return option === "Master's" ? "کارشناسی ارشد" : "کارشناسی";
    if (key === "eligibility") return statusFa[option as ProgramStatus];
    if (key === "funding") return fundingFa[option as Program["funding"]];
    if (key === "discipline") return disciplineFa[option] ?? option;
    const translations: Record<string, string> = {
      English: "انگلیسی",
      "No tuition": "بدون شهریه",
      "Under €5k": "کمتر از ۵ هزار یورو",
      "€5k–€15k": "۵ تا ۱۵ هزار یورو",
      "Over €15k": "بیش از ۱۵ هزار یورو",
      "Jan 2027": "ژانویهٔ ۲۰۲۷",
      "Course mapping": "تطبیق درس",
      "Portfolio review": "بررسی نمونه‌کار",
      "Degree match": "تطبیق مدرک",
      "18 months": "۱۸ ماه",
      "24 months": "۲۴ ماه",
      "Autumn 2027": "پاییز ۲۰۲۷",
      "Spring 2027": "بهار ۲۰۲۷",
      "On campus": "حضوری",
      Hybrid: "ترکیبی",
    };
    return translations[option] ?? option;
  }, [fa]);

  const activeEntries = useMemo(
    () =>
      filterGroups.flatMap((group) =>
        filters[group.key].map((value) => ({
          key: group.key,
          value,
          label: localOption(group.key, value),
        })),
      ),
    [filterGroups, filters, localOption],
  );

  const shown = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    const filtered = programs.filter((program) => {
      const searchable = [
        program.name,
        program.university,
        program.country,
        program.discipline,
        program.id,
      ]
        .join(" ")
        .toLowerCase();
      if (normalizedQuery && !searchable.includes(normalizedQuery)) return false;
      return filterGroups.every((group) => {
        const selected = filters[group.key];
        return (
          selected.length === 0 ||
          selected.includes(filterValue(program, group.key))
        );
      });
    });
    return [...filtered].sort((a, b) => {
      if (sort === "tuition") return a.tuition - b.tuition;
      if (sort === "deadline") return a.deadline.localeCompare(b.deadline);
      const rank = { High: 0, Medium: 1, "Needs review": 2 };
      return rank[a.evidenceConfidence] - rank[b.evidenceConfidence];
    });
  }, [filterGroups, filters, query, sort]);

  const selectedPrograms = compared
    .map((id) => programs.find((program) => program.id === id))
    .filter((program): program is Program => Boolean(program));

  const toggleFilter = (key: FilterKey, value: string) =>
    updateResults(() =>
      setFilters((current) => ({
        ...current,
        [key]: current[key].includes(value)
          ? current[key].filter((item) => item !== value)
          : [...current[key], value],
      })),
    );

  const clearAll = () =>
    updateResults(() => {
      setFilters(emptyFilters);
      setQuery("");
    });

  const toggleSaved = (id: string) =>
    setSaved((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );

  const toggleCompared = (id: string) =>
    setCompared((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return current.length < 4 ? [...current, id] : current;
    });

  const openEvidence = (program: Program, trigger: HTMLButtonElement) => {
    if (evidenceCloseTimer.current) window.clearTimeout(evidenceCloseTimer.current);
    evidenceCloseTimer.current = undefined;
    setEvidenceClosing(false);
    lastEvidenceTriggerRef.current = trigger;
    setEvidence(program);
  };

  const openFilters = (trigger: HTMLElement) => {
    lastFilterTriggerRef.current = trigger;
    setFiltersOpen(true);
  };

  const openComparison = (trigger: HTMLElement) => {
    if (compared.length < 2) return;
    lastComparisonTriggerRef.current = trigger;
    setComparisonOpen(true);
  };

  const filterRail = (
    <aside
      className={`program-filter-rail ${filtersOpen ? "open" : ""}`}
      aria-label={fa ? "فیلترهای دوره" : "Program filters"}
      aria-modal={filtersOpen ? true : undefined}
      role={filtersOpen ? "dialog" : undefined}
      ref={filterRailRef}
    >
      <header>
        <div>
          <span className="metadata">{fa ? "پالایش فوری" : "Immediate filtering"}</span>
          <h2>{fa ? "فیلترها" : "Filters"}</h2>
        </div>
        <button
          className="btn ghost icon-btn program-filter-close"
          type="button"
          aria-label={fa ? "بستن فیلترها" : "Close filters"}
          onClick={closeFilters}
        >
          <CloseIcon size={18} />
        </button>
      </header>
      {activeEntries.length ? (
        <button className="program-clear-filters" type="button" onClick={clearAll}>
          {fa ? "پاک‌کردن همه" : "Clear all"} · {activeEntries.length}
        </button>
      ) : null}
      <div className="program-filter-groups">
        {filterGroups.map((group) => (
          <details
            open={expandedFilters.includes(group.key)}
            onToggle={(event) => {
              const open = event.currentTarget.open;
              setExpandedFilters((current) =>
                open
                  ? current.includes(group.key)
                    ? current
                    : [...current, group.key]
                  : current.filter((key) => key !== group.key),
              );
            }}
            key={group.key}
          >
            <summary>
              <span>{group.title}</span>
              <b>{filters[group.key].length}</b>
            </summary>
            <div>
              {group.options.map((option) => (
                <label key={option}>
                  <input
                    type="checkbox"
                    checked={filters[group.key].includes(option)}
                    onChange={() => toggleFilter(group.key, option)}
                  />
                  <span>{localOption(group.key, option)}</span>
                </label>
              ))}
            </div>
          </details>
        ))}
      </div>
      <button
        className="btn primary program-filter-results"
        type="button"
        onClick={closeFilters}
      >
        {fa ? `نمایش ${shown.length} نتیجه` : `View ${shown.length} results`}
      </button>
    </aside>
  );

  return (
    <div className="program-discovery-page">
      <header className="program-discovery-header">
        <div>
          <span className="status">{fa ? "دادهٔ نمونه" : "Illustrative data"}</span>
          <h1>{fa ? "جست‌وجوی دوره" : "Program discovery"}</h1>
          <p>
            {fa
              ? "تناسب، شرایط رسمی، هزینه و شواهد را بدون تبدیل تصمیم به یک امتیاز مبهم مقایسه کنید."
              : "Compare fit, formal eligibility, cost, and evidence without collapsing the decision into a mysterious score."}
          </p>
        </div>
        <div className="program-header-actions">
          <span aria-live="polite">
            <BookmarkIcon size={16} />
            {fa ? `${saved.length} ذخیره‌شده` : `${saved.length} saved`}
          </span>
          <button
            className="btn secondary"
            type="button"
            disabled={compared.length < 2}
            title={
              compared.length < 2
                ? fa
                  ? "برای مقایسه حداقل دو دوره انتخاب کنید"
                  : "Select at least two programs to compare"
                : undefined
            }
            onClick={(event) => openComparison(event.currentTarget)}
          >
            <CompareIcon size={17} />
            {fa ? `مقایسه (${compared.length})` : `Compare (${compared.length})`}
          </button>
        </div>
      </header>

      <label className="program-search-control">
        <SearchIcon size={20} />
        <input
          type="search"
          value={query}
          placeholder={fa ? "جست‌وجوی دوره، دانشگاه، کشور یا رشته" : "Search program, university, country, or discipline"}
          onChange={(event) => {
            const nextValue = event.target.value;
            updateResults(() => setQuery(nextValue));
          }}
        />
        <kbd>/</kbd>
      </label>

      <div className="program-discovery-workspace">
        {filterRail}
        <section className="program-results-area" aria-labelledby="program-results-title">
          <div className="program-results-toolbar">
            <div>
              <strong id="program-results-title">
                {fa ? `${shown.length} دوره` : `${shown.length} programs`}
              </strong>
              <button
                className="btn secondary program-open-filters"
                type="button"
                onClick={(event) => openFilters(event.currentTarget)}
              >
                <FilterIcon size={16} />
                {fa ? "فیلترها" : "Filters"}
                {activeEntries.length ? <b>{activeEntries.length}</b> : null}
              </button>
            </div>
            <div className="program-toolbar-controls">
              <div className="program-view-switcher" role="group" aria-label={fa ? "نمای نتایج" : "Results view"}>
                {([
                  ["list", ListViewIcon, fa ? "فهرست" : "List"],
                  ["grid", GridViewIcon, fa ? "شبکه" : "Grid"],
                  ["map", MapViewIcon, fa ? "توزیع" : "Distribution"],
                ] as const).map(([mode, Icon, label]) => (
                  <button
                    type="button"
                    aria-label={label}
                    aria-pressed={view === mode}
                    onClick={() => setView(mode)}
                    key={mode}
                  >
                    <Icon size={17} />
                  </button>
                ))}
              </div>
              <label className="program-sort-control">
                <SortIcon size={16} />
                <span className="sr-only">{fa ? "مرتب‌سازی" : "Sort"}</span>
                <select value={sort} onChange={(event) => setSort(event.target.value)}>
                  <option value="evidence">{fa ? "کیفیت شواهد" : "Evidence quality"}</option>
                  <option value="deadline">{fa ? "نزدیک‌ترین مهلت" : "Nearest deadline"}</option>
                  <option value="tuition">{fa ? "کمترین شهریه" : "Lowest tuition"}</option>
                </select>
              </label>
            </div>
          </div>

          {activeEntries.length ? (
            <div className="program-active-filters" aria-label={fa ? "فیلترهای فعال" : "Active filters"}>
              {activeEntries.map((entry) => (
                <button
                  type="button"
                  onClick={() => toggleFilter(entry.key, entry.value)}
                  key={`${entry.key}-${entry.value}`}
                >
                  {entry.label}
                  <CloseIcon size={13} />
                </button>
              ))}
            </div>
          ) : null}

          {refreshing ? (
            <div className="program-results-skeleton" role="status" aria-live="polite">
              <span className="sr-only">{fa ? "در حال به‌روزرسانی نتایج نمونه" : "Updating illustrative results"}</span>
              {[1, 2, 3].map((item) => <div key={item}><i /><i /><i /></div>)}
            </div>
          ) : shown.length === 0 ? (
            <div className="program-no-results">
              <ProgramDiscoveryIcon size={32} />
              <h2>{fa ? "دوره‌ای با این ترکیب پیدا نشد" : "No programs match this combination"}</h2>
              <p>{fa ? "یک فیلتر را بردارید یا عبارت جست‌وجو را ساده‌تر کنید." : "Remove one filter or simplify the search query."}</p>
              <button className="btn secondary" type="button" onClick={clearAll}>
                {fa ? "بازنشانی جست‌وجو" : "Reset search"}
              </button>
            </div>
          ) : view === "map" ? (
            <div className="program-distribution-view">
              <div className="program-distribution-surface" aria-hidden="true">
                <span className="metadata">{fa ? "توزیع انتزاعی کشورها" : "Abstract country distribution"}</span>
                {Array.from(new Set(shown.map((program) => program.country))).map((country, index) => {
                  const count = shown.filter((program) => program.country === country).length;
                  return (
                    <i className={`country-node node-${index + 1}`} style={{ "--node-size": `${68 + count * 14}px` } as React.CSSProperties} key={country}>
                      <b>{count}</b>
                      <small>{localCountry(country, fa)}</small>
                    </i>
                  );
                })}
                <p>{fa ? "این سطح تمرکز سبد را نشان می‌دهد، نه موقعیت جغرافیایی دقیق." : "This surface shows portfolio concentration, not geographic precision."}</p>
              </div>
              <div className="program-distribution-list">
                <h2>{fa ? "فهرست در دسترس دوره‌ها" : "Accessible program list"}</h2>
                <ul>
                  {shown.map((program) => (
                    <li key={program.id}>
                      <span><strong><bdi dir="auto">{program.name}</bdi></strong><small><bdi dir="auto">{program.university}</bdi> · {localCountry(program.country, fa)}</small></span>
                      <StatusPill program={program} fa={fa} />
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className={`program-results program-results-${view}`}>
              {shown.map((program) => (
                <article className="program-result" key={program.id}>
                  <div className="program-result-identity">
                    <span className="metadata">{program.id} · {localCountry(program.country, fa)} · {localDegree(program.degree, fa)}</span>
                    <h2><bdi dir="auto">{program.name}</bdi></h2>
                    <p><bdi dir="auto">{program.university}</bdi> · {localDiscipline(program.discipline, fa)}</p>
                    <strong>{localFitSummary(program, fa)}</strong>
                    <small><WarningIcon size={14} />{localUncertainty(program, fa)}</small>
                  </div>
                  <dl className="program-result-facts">
                    <div><dt>{fa ? "شهریهٔ نمونه" : "Illustrative tuition"}</dt><dd>{localTuition(program, fa)}</dd></div>
                    <div><dt>{fa ? "مدت" : "Duration"}</dt><dd>{localDuration(program, fa)}</dd></div>
                    <div><dt>{fa ? "زبان" : "Language"}</dt><dd>{fa ? "انگلیسی" : program.language}</dd></div>
                    <div><dt>{fa ? "مهلت" : "Deadline"}</dt><dd>{localDeadline(program, fa)}</dd></div>
                  </dl>
                  <ResultSignals program={program} fa={fa} openEvidence={openEvidence} />
                  <ResultActions
                    program={program}
                    locale={locale}
                    fa={fa}
                    saved={saved.includes(program.id)}
                    compared={compared.includes(program.id)}
                    comparisonFull={compared.length >= 4}
                    toggleSaved={toggleSaved}
                    toggleCompared={toggleCompared}
                  />
                </article>
              ))}
            </div>
          )}
        </section>
      </div>

      <div className="program-mobile-actions">
        <button type="button" onClick={(event) => openFilters(event.currentTarget)}>
          <FilterIcon size={17} />
          {fa ? "فیلتر" : "Filter"}
          {activeEntries.length ? <b>{activeEntries.length}</b> : null}
        </button>
        <label>
          <SortIcon size={17} />
          <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label={fa ? "مرتب‌سازی" : "Sort results"}>
            <option value="evidence">{fa ? "شواهد" : "Evidence"}</option>
            <option value="deadline">{fa ? "مهلت" : "Deadline"}</option>
            <option value="tuition">{fa ? "شهریه" : "Tuition"}</option>
          </select>
        </label>
      </div>

      {compared.length ? (
        <aside className="program-compare-tray" aria-label={fa ? "دوره‌های انتخاب‌شده برای مقایسه" : "Programs selected for comparison"}>
          <div>
            <CompareIcon size={19} />
            <span><strong>{fa ? `${compared.length} دوره انتخاب شد` : `${compared.length} selected`}</strong><small>{compared.length < 2 ? (fa ? "یک دورهٔ دیگر برای مقایسه انتخاب کنید." : "Select one more program to compare.") : fa ? "آمادهٔ مقایسهٔ بده‌بستان‌ها" : "Ready to compare trade-offs"}</small></span>
          </div>
          <div className="compare-tray-titles">
            {selectedPrograms.map((program) => <span key={program.id}><bdi dir="auto">{program.name}</bdi><button type="button" aria-label={fa ? `حذف ${program.name}` : `Remove ${program.name}`} onClick={() => toggleCompared(program.id)}><CloseIcon size={12} /></button></span>)}
          </div>
          <button
            className="btn primary"
            type="button"
            disabled={compared.length < 2}
            onClick={(event) => openComparison(event.currentTarget)}
          >
            {fa ? "مقایسهٔ بده‌بستان‌ها" : "Compare trade-offs"}
          </button>
        </aside>
      ) : null}

      {filtersOpen ? <button className="program-filter-backdrop" type="button" aria-label={fa ? "بستن فیلترها" : "Close filters"} onClick={closeFilters} /> : null}

      {evidence ? (
        <div className={`evidence-drawer-backdrop ${evidenceClosing ? "closing" : ""}`} role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeEvidence(); }}>
          <aside className="evidence-drawer" role="dialog" aria-modal="true" aria-labelledby="evidence-drawer-title" ref={evidenceDrawerRef}>
            <header>
              <div><StatusPill program={evidence} fa={fa} /><span>{evidence.university}</span><h2 id="evidence-drawer-title">{evidence.name}</h2></div>
              <button className="btn ghost icon-btn" type="button" aria-label={fa ? "بستن شواهد" : "Close evidence"} onClick={closeEvidence}><CloseIcon /></button>
            </header>
            <div className="evidence-drawer-body">
              <section><span>01</span><div><h3>{fa ? "توصیه" : "Recommendation"}</h3><p>{fa ? "این دوره را برای بررسی بیشتر نگه دارید؛ تناسب درسی قوی است اما نتیجه به یک بررسی رسمی وابسته می‌ماند." : "Keep this program for deeper review: the academic fit is strong, while the result still depends on one formal verification."}</p></div></section>
              <section><span>02</span><div><h3>{fa ? "ورودی‌های متقاضی" : "Applicant inputs"}</h3><dl><div><dt>{fa ? "مدرک" : "Degree"}</dt><dd>{fa ? "کارشناسی مهندسی کامپیوتر" : applicant.degree}</dd></div><div><dt>{fa ? "معدل" : "GPA"}</dt><dd>{fa ? "۱۶٫۸ از ۲۰" : applicant.gpa}</dd></div><div><dt>{fa ? "زبان" : "Language"}</dt><dd>{fa ? "آیلتس ۷٫۰" : applicant.test}</dd></div></dl></div></section>
              <section><span>03</span><div><h3>{fa ? "منبع / قاعده" : "Source / rule"}</h3><p>{fa ? "قاعدهٔ نمونه AJ-RULE-DS-04 · صفحهٔ رسمی شرایط دوره" : "Illustrative rule AJ-RULE-DS-04 · official program requirements page"}</p><small><ProvenanceIcon size={14} />{localReviewed(evidence, fa)}</small></div></section>
              <section><span>04</span><div><h3>{fa ? "تفسیر" : "Interpretation"}</h3><p>{localFitSummary(evidence, fa)}</p><b>{fa ? "اطمینان به شواهد" : "Confidence in evidence"}: {localEvidenceConfidence(evidence, fa)}</b></div></section>
              <section><span>05</span><div><h3>{fa ? "ابهام" : "Uncertainty"}</h3><p>{localUncertainty(evidence, fa)}</p></div></section>
              <section><span>06</span><div><h3>{fa ? "نیازمند بررسی" : "Verify"}</h3><p>{fa ? "شرح رسمی درس الگوریتم‌ها را با متن پیش‌نیاز و روش ارزیابی دوره تطبیق دهید." : "Compare the official Algorithms course description with the prerequisite wording and assessment method."}</p></div></section>
              <section><span>07</span><div><h3>{fa ? "اقدام بعدی" : "Next action"}</h3><p>{fa ? "فایل رسمی را به پروفایل مرجع وصل و نتیجه را دوباره ارزیابی کنید." : "Link the official file to the canonical profile, then rerun the interpretation."}</p></div></section>
            </div>
            <footer>
              <button className="btn primary" type="button" onClick={closeEvidence}>{fa ? "افزودن مدرک درس" : "Add course evidence"}</button>
              <Link className="btn ghost" href={`/${locale}/demo/program-detail`}>{fa ? "بازکردن جزئیات کامل منبع" : "Open full source details"}</Link>
            </footer>
          </aside>
        </div>
      ) : null}

      {comparisonOpen ? (
        <div className="program-compare-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) closeComparison(); }}>
          <section className="program-compare-dialog" role="dialog" aria-modal="true" aria-labelledby="program-compare-title" ref={comparisonRef}>
            <header><div><span className="metadata">{fa ? "۲ تا ۴ دوره" : "2–4 programs"}</span><h2 id="program-compare-title">{fa ? "مقایسهٔ بده‌بستان‌های سبد" : "Portfolio trade-off comparison"}</h2><p>{fa ? "شواهد و تلاش را مقایسه کنید؛ این جدول بهترین گزینه را به‌جای شما انتخاب نمی‌کند." : "Compare evidence and effort; this table does not choose a best option for you."}</p></div><button className="btn ghost icon-btn" type="button" aria-label={fa ? "بستن مقایسه" : "Close comparison"} onClick={closeComparison}><CloseIcon /></button></header>
            <div className="program-compare-table" role="table">
              <div className="compare-row compare-head" role="row"><strong>{fa ? "بده‌بستان" : "Trade-off"}</strong>{selectedPrograms.map((program) => <strong key={program.id}><bdi dir="auto">{program.name}</bdi></strong>)}</div>
              {[
                [fa ? "شرایط" : "Eligibility", (program: Program) => localStatus(program.status, fa)],
                [fa ? "تأمین مالی" : "Funding", (program: Program) => localFunding(program.funding, fa)],
                [fa ? "تلاش" : "Effort", (program: Program) => localPrerequisite(program, fa)],
                [fa ? "هم‌پوشانی مدارک" : "Document overlap", (program: Program) => program.discipline.includes("Data") ? (fa ? "زیاد" : "High") : fa ? "متوسط" : "Medium"],
                [fa ? "تمرکز مهلت" : "Deadline concentration", (program: Program) => localDeadline(program, fa)],
                [fa ? "ریسک مالی" : "Financial exposure", (program: Program) => localTuition(program, fa)],
              ].map(([label, value]) => (
                <div className="compare-row" role="row" key={label as string}><b>{label as string}</b>{selectedPrograms.map((program) => <span key={program.id}>{(value as (program: Program) => string)(program)}</span>)}</div>
              ))}
            </div>
            <footer><button className="btn primary" type="button" onClick={closeComparison}>{fa ? "بازگشت به نتایج" : "Return to results"}</button></footer>
          </section>
        </div>
      ) : null}
    </div>
  );
}

const detailTabs = [
  "Overview",
  "Eligibility",
  "Curriculum",
  "Costs",
  "Funding",
  "Documents",
  "Deadlines",
  "Evidence",
  "Notes",
  "Application plan",
] as const;

const detailTabFa: Record<(typeof detailTabs)[number], string> = {
  Overview: "نمای کلی",
  Eligibility: "شرایط",
  Curriculum: "برنامهٔ درسی",
  Costs: "هزینه‌ها",
  Funding: "تأمین مالی",
  Documents: "مدارک",
  Deadlines: "مهلت‌ها",
  Evidence: "شواهد",
  Notes: "یادداشت‌ها",
  "Application plan": "برنامهٔ درخواست",
};

function EligibilityMatrix({ fa }: { fa: boolean }) {
  const rows = fa
    ? [
        ["مدرک مرتبط", "کارشناسی رشتهٔ مرتبط", "کارشناسی مهندسی کامپیوتر", "واجد شرایط", "عنوان مدرک با دامنهٔ اعلام‌شده هم‌راستاست.", "بالا", "بدون اقدام"],
        ["الگوریتم‌ها", "حداقل ۶ واحد محتوای الگوریتم", "ریز‌نمرات + شرح درس ناقص", "مدرک ناقص", "واحد ثبت شده اما محتوای رسمی هنوز متصل نیست.", "نیازمند بررسی", "افزودن شرح درس"],
        ["آمار", "یک درس آمار دانشگاهی", "آمار و احتمال · ۳ واحد", "احتمالاً واجد شرایط", "عنوان و واحد مناسب است؛ محتوای رسمی باید تأیید شود.", "متوسط", "بررسی سرفصل"],
        ["زبان", "IELTS 6.5، هیچ مهارتی کمتر از ۶", "IELTS 7.0 · جزئیات مهارت‌ها متصل", "واجد شرایط", "مدرک نمونه شرط اعلام‌شده را پوشش می‌دهد.", "بالا", "تأیید تاریخ اعتبار"],
      ]
    : [
        ["Relevant degree", "Bachelor’s in a related field", "BSc Computer Engineering", "Eligible", "The degree title aligns with the stated subject range.", "High", "No action"],
        ["Algorithms", "At least 6 ECTS of algorithms content", "Transcript + missing course description", "Missing evidence", "Credits are present, but official content is not linked.", "Needs review", "Add course description"],
        ["Statistics", "One university-level statistics course", "Probability and Statistics · 3 credits", "Likely eligible", "The title and credits align; official content still needs confirmation.", "Medium", "Verify syllabus"],
        ["English", "IELTS 6.5, no band below 6.0", "IELTS 7.0 · component evidence linked", "Eligible", "The illustrative certificate covers the stated rule.", "High", "Verify expiry date"],
      ];
  const headers = fa
    ? ["شرط", "قاعدهٔ رسمی نمونه", "مدرک متقاضی", "نتیجه", "توضیح", "اطمینان شواهد", "اقدام"]
    : ["Requirement", "Official illustrative rule", "Applicant evidence", "Result", "Explanation", "Evidence confidence", "Action"];

  return (
    <div className="eligibility-matrix" role="table" aria-label={fa ? "ماتریس شرایط" : "Eligibility matrix"}>
      <div className="eligibility-matrix-head" role="row">{headers.map((header) => <strong role="columnheader" key={header}>{header}</strong>)}</div>
      {rows.map((row) => (
        <div className="eligibility-matrix-row" role="row" key={row[0]}>
          {row.map((cell, index) => <span className={index === 3 ? "matrix-result" : ""} role="cell" key={`${row[0]}-${index}`}>{cell}</span>)}
        </div>
      ))}
    </div>
  );
}

export function ProgramDetail({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const program = programs[0];
  const [activeTab, setActiveTab] = useState<(typeof detailTabs)[number]>("Overview");
  const [saved, setSaved] = useState(false);
  const [mobileSummaryOpen, setMobileSummaryOpen] = useState(true);

  useEffect(() => {
    let nextSaved = false;
    try {
      const stored = JSON.parse(localStorage.getItem("apply-jet:programs:saved") ?? "[]");
      nextSaved = Array.isArray(stored) && stored.includes(program.id);
    } catch {
      nextSaved = false;
    }
    const frame = window.requestAnimationFrame(() => setSaved(nextSaved));
    return () => window.cancelAnimationFrame(frame);
  }, [program.id]);

  const toggleSaved = () => {
    setSaved((current) => {
      const next = !current;
      try {
        const stored = JSON.parse(localStorage.getItem("apply-jet:programs:saved") ?? "[]");
        const ids = Array.isArray(stored) ? stored.filter((id) => id !== program.id) : [];
        if (next) ids.push(program.id);
        localStorage.setItem("apply-jet:programs:saved", JSON.stringify(ids));
      } catch {
        localStorage.setItem("apply-jet:programs:saved", JSON.stringify(next ? [program.id] : []));
      }
      return next;
    });
  };

  const summary = (
    <div className="program-summary-content">
      <div><small>{fa ? "شرایط" : "Eligibility"}</small><StatusPill program={program} fa={fa} /></div>
      <div><small>{fa ? "تأمین مالی" : "Funding"}</small><strong>{localFunding(program.funding, fa)}</strong></div>
      <div><small>{fa ? "شهریهٔ نمونه" : "Illustrative tuition"}</small><strong>{localTuition(program, fa)}</strong></div>
      <div><small>{fa ? "مهلت نزدیک" : "Nearest deadline"}</small><strong>{localDeadline(program, fa)}</strong></div>
      <div><small>{fa ? "تازگی شواهد" : "Evidence freshness"}</small><strong>{localReviewed(program, fa)}</strong></div>
      <div className="program-summary-next"><small>{fa ? "اقدام بعدی" : "Next action"}</small><strong>{fa ? "افزودن شرح رسمی درس الگوریتم‌ها" : "Add the official Algorithms course description"}</strong><Link className="btn primary" href={`/${locale}/demo/evidence-vault`}>{fa ? "افزودن مدرک" : "Add evidence"}</Link></div>
    </div>
  );

  return (
    <div className="program-detail-page">
      <header className="program-detail-header">
        <div><span className="metadata">{localCountry(program.country, fa)} · {localDegree(program.degree, fa)} · {program.id}</span><h1><bdi dir="auto">{program.name}</bdi></h1><p><bdi dir="auto">{program.university}</bdi></p><div><span className="status">{fa ? "دادهٔ نمونه" : "Illustrative data"}</span><span><DeadlineIcon size={15} />{fa ? "نزدیک‌ترین مهلت" : "Nearest deadline"}: {localDeadline(program, fa)}</span></div></div>
        <button className={`btn secondary ${saved ? "saved" : ""}`} type="button" aria-pressed={saved} onClick={toggleSaved}><BookmarkIcon size={17} />{saved ? (fa ? "ذخیره شد" : "Saved") : fa ? "ذخیره" : "Save program"}</button>
      </header>

      <details
        className="program-summary-rail mobile-summary"
        open={mobileSummaryOpen}
        onToggle={(event) => setMobileSummaryOpen(event.currentTarget.open)}
      >
        <summary><span><ProgramDiscoveryIcon size={18} />{fa ? "خلاصهٔ تصمیم" : "Decision summary"}</span><ChevronInlineEndIcon size={16} /></summary>
        {summary}
      </details>

      <div className="program-detail-tabs" role="tablist" aria-label={fa ? "بخش‌های دوره" : "Program sections"}>
        {detailTabs.map((tab) => <button type="button" role="tab" aria-selected={activeTab === tab} onClick={() => setActiveTab(tab)} key={tab}>{fa ? detailTabFa[tab] : tab}</button>)}
      </div>
      <label className="program-detail-section-switcher"><span>{fa ? "بخش" : "Section"}</span><select value={activeTab} onChange={(event) => setActiveTab(event.target.value as (typeof detailTabs)[number])}>{detailTabs.map((tab) => <option value={tab} key={tab}>{fa ? detailTabFa[tab] : tab}</option>)}</select></label>

      <div className="program-detail-layout">
        <section className="program-detail-content">
          {activeTab === "Overview" || activeTab === "Eligibility" ? (
            <>
              <section className="program-detail-intro">
                <span className="metadata">{fa ? "واقعیت، تفسیر، ابهام، اقدام" : "Fact, interpretation, uncertainty, action"}</span>
                <h2>{activeTab === "Overview" ? (fa ? "نمای کلی مستند" : "Evidence-led overview") : fa ? "بررسی تک‌به‌تک شرایط" : "Requirement-by-requirement eligibility"}</h2>
                <p>{fa ? "اطلاعات دوره در این نسخه نمونه است. نتیجهٔ شرایط از دادهٔ متقاضی و قاعدهٔ نمونه جدا نمایش داده می‌شود و احتمال پذیرش نیست." : "Program information is illustrative. Eligibility results keep applicant evidence separate from the illustrative rule and never represent admission probability."}</p>
                <div className="program-fact-separation"><article><VerifiedIcon size={18} /><strong>{fa ? "واقعیت نمونه" : "Illustrative fact"}</strong><p>{fa ? "شهریه، مهلت و متن قواعد باید از منبع رسمی تأیید شوند." : "Tuition, deadlines, and rule wording require official-source verification."}</p></article><article><EvidenceIcon size={18} /><strong>{fa ? "تفسیر متقاضی" : "Applicant interpretation"}</strong><p>{localFitSummary(program, fa)}</p></article><article><WarningIcon size={18} /><strong>{fa ? "ابهام" : "Uncertainty"}</strong><p>{localUncertainty(program, fa)}</p></article><article><DocumentVaultIcon size={18} /><strong>{fa ? "اقدام لازم" : "Required action"}</strong><p>{fa ? "شرح درس را اضافه و نتیجه را دوباره بررسی کنید." : "Add the course description and review the result again."}</p></article></div>
              </section>
              <section className="program-matrix-section"><header><div><span className="metadata">{fa ? "اطمینان = کیفیت منبع" : "Confidence = source quality"}</span><h2>{fa ? "ماتریس شرایط" : "Eligibility matrix"}</h2></div><span className="status">{fa ? "نه احتمال پذیرش" : "Not admission probability"}</span></header><EligibilityMatrix fa={fa} /></section>
            </>
          ) : (
            <section className="program-detail-placeholder">
              <span className="metadata">{fa ? "بخش نمونه" : "Illustrative section"}</span>
              <h2>{fa ? detailTabFa[activeTab] : activeTab}</h2>
              <p>{fa ? "این بخش، واقعیت‌های نمونه، ورودی‌های متقاضی، ابهام‌های باز و اقدام بعدی را با همان قرارداد شواهد نمایش می‌دهد." : "This section follows the same evidence contract: illustrative facts, applicant inputs, open uncertainty, and a concrete next action."}</p>
              <div><ProvenanceIcon size={18} /><span><strong>{fa ? "منبع نمونه" : "Illustrative source"}</strong><small>{localReviewed(program, fa)}</small></span></div>
            </section>
          )}
        </section>
        <details className="program-summary-rail desktop-summary" open>
          <summary>{fa ? "خلاصهٔ تصمیم" : "Decision summary"}</summary>
          {summary}
        </details>
      </div>
    </div>
  );
}
