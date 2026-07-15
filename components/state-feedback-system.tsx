"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import { dataMode } from "@/data/demo";
import {
  dataBearingModules,
  feedbackState,
  feedbackStates,
  type FeedbackIcon,
  type FeedbackStateDefinition,
  type FeedbackStateId,
} from "@/lib/state-feedback";
import {
  AmbiguousIcon,
  ApplicantProfileIcon,
  ApplicationStatusIcon,
  BookmarkIcon,
  DeadlineIcon,
  DecisionSupportIcon,
  EvidenceIcon,
  FinalAuditIcon,
  FundingIcon,
  MissingEvidenceIcon,
  ProgramDiscoveryIcon,
  ReapplicationIcon,
  SimulatedIcon,
  VerifiedIcon,
} from "./icons";
import { Button, LoadingSkeleton, Toast } from "./ui-library";

const stateIcons = {
  profile: ApplicantProfileIcon,
  loading: ApplicationStatusIcon,
  evidence: EvidenceIcon,
  search: ProgramDiscoveryIcon,
  saved: BookmarkIcon,
  deadline: DeadlineIcon,
  audit: FinalAuditIcon,
  funding: FundingIcon,
  offer: DecisionSupportIcon,
  reapplication: ReapplicationIcon,
  offline: AmbiguousIcon,
  error: MissingEvidenceIcon,
} satisfies Record<FeedbackIcon, typeof ApplicantProfileIcon>;

const localeIndex = (locale: Locale) => locale === "fa" ? 1 : 0;

export function FeedbackStatePanel({ state, locale, onPrimary, onSecondary }: { state: FeedbackStateDefinition; locale: Locale; onPrimary?: () => void; onSecondary?: () => void }) {
  const index = localeIndex(locale);
  const fa = locale === "fa";
  const Icon = stateIcons[state.icon];
  const isError = state.id === "offline-local-error" || state.id === "unrecoverable-local-error";
  const isEmpty = ["first-visit", "no-results", "empty-collection", "missing-evidence"].includes(state.id);
  return (
    <section className={`feedback-state-panel ${state.tone} ${isEmpty ? "empty" : ""} ${state.id === "completed-audit" ? "audit-complete" : ""}`} role={isError ? "alert" : "status"} aria-labelledby={`feedback-${state.id}-title`} data-state={state.id} data-data-mode={dataMode}>
      <span className="feedback-state-icon"><Icon size={48} /></span>
      <span className="feedback-demo-label"><SimulatedIcon size={14} />{state.demoLabel[index]}</span>
      <h3 id={`feedback-${state.id}-title`}>{state.title[index]}</h3>
      <p>{state.body[index]}</p>
      {state.preservesApplicantData ? <span className="feedback-preservation"><VerifiedIcon size={14} />{fa ? "اطلاعات متقاضی حفظ شده است" : "Applicant data is preserved"}</span> : null}
      {state.id === "loading" ? <LoadingSkeleton geometry="list" label={state.title[index]} /> : (
        <div className="feedback-state-actions">
          <button className="btn primary" type="button" onClick={onPrimary}>{state.primaryAction[index]}</button>
          {state.secondaryAction && !state.technicalDetail ? <button className="btn ghost" type="button" onClick={onSecondary}>{state.secondaryAction[index]}</button> : null}
        </div>
      )}
      {state.technicalDetail ? <details className="feedback-technical"><summary>{state.secondaryAction?.[index] ?? (fa ? "جزئیات فنی" : "Technical details")}</summary><code>{state.technicalDetail}</code></details> : null}
    </section>
  );
}

function InventoryItem({ state, locale }: { state: FeedbackStateDefinition; locale: Locale }) {
  const index = localeIndex(locale);
  const Icon = stateIcons[state.icon];
  return <article className={`feedback-inventory-item ${state.tone}`} data-state={state.id}><Icon size={32} /><span><code>{state.id}</code><strong>{state.title[index]}</strong><small>{state.primaryAction[index]}</small></span></article>;
}

export function StateFeedbackSystem({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const index = localeIndex(locale);
  const t = (en: string, persian: string) => fa ? persian : en;
  const [selected, setSelected] = useState<FeedbackStateId>("first-visit");
  const [inlineMessage, setInlineMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState(false);
  const current = feedbackState(selected);

  const confirm = (secondary = false) => {
    setInlineMessage(secondary
      ? t("Quiet action completed locally; no external change was made.", "اقدام آرام به‌صورت محلی انجام شد؛ تغییری بیرون از نسخهٔ نمایشی رخ نداد.")
      : t("Action completed locally beside the changed object.", "اقدام به‌صورت محلی و کنار مورد تغییر‌یافته ثبت شد."));
    if (["completed-audit", "offer-received", "success"].includes(selected)) setToast(true);
  };

  const simulateLoading = () => {
    setLoading(true);
    setInlineMessage(null);
    window.setTimeout(() => {
      setLoading(false);
      setInlineMessage(t("Sample records loaded into the final list geometry.", "رکوردهای نمونه در ساختار نهایی فهرست بارگذاری شدند."));
    }, 650);
  };

  return (
    <section className="state-feedback-system" id="states-feedback" aria-labelledby="states-feedback-title">
      <header><span className="kicker">{t("States, feedback, and microcopy", "وضعیت‌ها، بازخورد و ریزمتن")}</span><h2 id="states-feedback-title">{t("Every state explains what happened and what to do next", "هر وضعیت می‌گوید چه رخ داده و اقدام بعدی چیست")}</h2><p>{t("Seventeen shared contracts prevent blank modules, ambiguous saves, blame-oriented errors, and unsupported certainty across the local product-vision demo.", "هفده قرارداد مشترک از بخش خالی، ذخیرهٔ مبهم، خطای سرزنش‌گر و قطعیت بدون پشتوانه در نسخهٔ نمایشی محلی جلوگیری می‌کنند.")}</p></header>

      <section className="feedback-lab" aria-labelledby="feedback-lab-title">
        <header><div><span className="metadata">01 · {t("Interactive state contract", "قرارداد تعاملی وضعیت")}</span><h3 id="feedback-lab-title">{t("Inspect one state at full anatomy", "یک وضعیت را با ساختار کامل ببینید")}</h3></div><span><SimulatedIcon size={14} />{t("Local interaction only", "فقط تعامل محلی")}</span></header>
        <div className="feedback-controls">
          <label><span>{t("State to inspect", "وضعیت برای بررسی")}</span><select value={selected} onChange={(event) => { setSelected(event.target.value as FeedbackStateId); setInlineMessage(null); }}>{feedbackStates.map((state) => <option value={state.id} key={state.id}>{state.title[index]}</option>)}</select></label>
          <Button variant="secondary" loading={loading} loadingLabel={t("Loading sample records", "در حال بارگذاری رکوردهای نمونه")} leadingIcon={<ApplicationStatusIcon size={16} />} onClick={simulateLoading}>{t("Load sample records", "بارگذاری رکوردهای نمونه")}</Button>
          <Button variant="quiet" leadingIcon={<VerifiedIcon size={16} />} onClick={() => setToast(true)}>{t("Show global confirmation", "نمایش تأیید سراسری")}</Button>
        </div>
        <FeedbackStatePanel state={loading ? feedbackState("loading") : current} locale={locale} onPrimary={() => confirm()} onSecondary={() => confirm(true)} />
        {inlineMessage ? <p className="feedback-inline-confirmation" role="status"><VerifiedIcon size={16} />{inlineMessage}</p> : null}
        {toast ? <div className="feedback-toast-stage"><Toast type="success" title={t("Local demo updated", "نسخهٔ نمایشی محلی به‌روز شد")} message={t("The confirmation remains for at least five seconds and pauses while hovered or focused.", "این تأیید دست‌کم پنج ثانیه می‌ماند و هنگام اشاره یا فوکوس متوقف می‌شود.")} dismissLabel={t("Dismiss confirmation", "بستن تأیید")} onDismiss={() => setToast(false)} /></div> : null}
      </section>

      <section className="feedback-inventory" aria-labelledby="feedback-inventory-title">
        <header><span className="metadata">02 · {t("Complete inventory", "فهرست کامل")}</span><h3 id="feedback-inventory-title">{t("Seventeen named states, one calm language", "هفده وضعیت نام‌دار با یک زبان آرام")}</h3><p>{t("Risk, uncertainty, local persistence, demo boundaries, and next actions use the same terms in every module.", "ریسک، ابهام، ماندگاری محلی، مرزهای نسخهٔ نمایشی و اقدام بعدی در همهٔ بخش‌ها از واژه‌های یکسان استفاده می‌کنند.")}</p></header>
        <div>{feedbackStates.map((state) => <InventoryItem state={state} locale={locale} key={state.id} />)}</div>
      </section>

      <section className="feedback-module-contract" aria-labelledby="feedback-module-title">
        <header><span className="metadata">03 · {t("Module coverage", "پوشش بخش‌ها")}</span><h3 id="feedback-module-title">{t("Every data-bearing family inherits the full contract", "هر خانوادهٔ داده‌محور قرارداد کامل را به ارث می‌برد")}</h3></header>
        <div>{dataBearingModules.map((module) => <article key={module.id}><span>{module.label[index]}</span><strong><bdi>{module.states.length} / {feedbackStates.length}</bdi></strong><small>{t("states handled", "وضعیت پوشش داده شده")}</small></article>)}</div>
      </section>

      <section className="feedback-language-contract" aria-labelledby="feedback-language-title">
        <header><span className="metadata">04 · {t("Language contract", "قرارداد زبانی")}</span><h3 id="feedback-language-title">{t("Canonical risk and action language", "زبان معیار ریسک و اقدام")}</h3></header>
        <dl>
          {[
            [t("Source or rule uncertainty", "ابهام منبع یا قاعده"), t("Requires verification", "نیازمند بررسی")],
            [t("Applicant evidence absent", "نبود شواهد متقاضی"), t("Missing evidence", "شواهد ناقص")],
            [t("Interpretation unresolved", "برداشت حل‌نشده"), t("Possible eligibility concern", "ابهام احتمالی در شرایط")],
            [t("A stated requirement clearly fails", "نقض روشن یک شرط اعلام‌شده"), t("Not eligible in this illustrative assessment", "در این ارزیابی نمونه واجد شرایط نیست")],
          ].map(([term, copy]) => <div key={term}><dt>{term}</dt><dd>{copy}</dd></div>)}
        </dl>
      </section>
    </section>
  );
}
