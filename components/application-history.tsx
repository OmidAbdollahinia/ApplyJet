"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import type { ApplicationOutcomeStatus } from "@/lib/catalog/types";
import type { Locale } from "@/lib/i18n";
import styles from "./application-history.module.css";

type EstimateSummary = { id: string; scoringVersion: string; createdAt: string; resultCount: number };
type OutcomeRow = { id: string; program_id: string; intake: string; status: string; consent_to_anonymized_analysis: boolean; created_at: string };

const statuses: ApplicationOutcomeStatus[] = ["applied", "interviewed", "admitted", "rejected", "waitlisted", "withdrawn"];

export function ApplicationHistory({ locale, initialProgramId = "" }: { locale: Locale; initialProgramId?: string }) {
  const fa = locale === "fa";
  const [estimates, setEstimates] = useState<EstimateSummary[]>([]);
  const [outcomes, setOutcomes] = useState<OutcomeRow[]>([]);
  const [programId, setProgramId] = useState(initialProgramId);
  const [intake, setIntake] = useState("");
  const [status, setStatus] = useState<ApplicationOutcomeStatus>("applied");
  const [consent, setConsent] = useState(false);
  const [message, setMessage] = useState<"idle" | "saved" | "error" | "auth">("idle");

  const load = async () => {
    const [estimateResponse, outcomeResponse] = await Promise.all([
      fetch("/api/v1/estimates"),
      fetch("/api/v1/application-outcomes"),
    ]);
    if (estimateResponse.status === 401 || outcomeResponse.status === 401) {
      setMessage("auth");
      return;
    }
    if (estimateResponse.ok) setEstimates(((await estimateResponse.json()) as { items: EstimateSummary[] }).items);
    if (outcomeResponse.ok) setOutcomes(((await outcomeResponse.json()) as { items: OutcomeRow[] }).items);
  };

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => { void load(); });
    return () => window.cancelAnimationFrame(frame);
  }, []);

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setMessage("idle");
    const response = await fetch("/api/v1/application-outcomes", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ programId, intake, status, consentToAnonymizedAnalysis: consent }),
    });
    if (response.status === 401) setMessage("auth");
    else if (!response.ok) setMessage("error");
    else {
      setMessage("saved");
      setIntake("");
      await load();
    }
  };

  return (
    <main className={styles.root} id="main">
      <header className={styles.hero}><span>{fa ? "تاریخچهٔ قابل بازبینی" : "Reviewable history"}</span><h1>{fa ? "برآوردها و نتیجه‌های واقعی را کنار هم نگه دارید." : "Keep estimates and real outcomes in the same audit trail."}</h1><p>{fa ? "نتیجه فقط با رضایت صریح شما برای تحلیل ناشناس آینده استفاده می‌شود." : "An outcome is used for future anonymized analysis only when you explicitly consent."}</p></header>
      {message === "auth" ? <div className={styles.notice}><Link href={`/${locale}/account`}>{fa ? "برای دیدن تاریخچه وارد شوید." : "Sign in to access history."}</Link></div> : null}
      <div className={styles.grid}>
        <section className={styles.panel}><h2>{fa ? "برآوردهای ذخیره‌شده" : "Saved estimates"}</h2>{estimates.length ? <ul>{estimates.map((estimate) => <li key={estimate.id}><div><strong>{new Date(estimate.createdAt).toLocaleDateString(fa ? "fa-IR" : "en")}</strong><span>{estimate.resultCount} {fa ? "نتیجه" : "results"} · {estimate.scoringVersion}</span></div><Link href={`/api/v1/estimates/${estimate.id}`}>{fa ? "دیدن دادهٔ ذخیره‌شده" : "Open saved snapshot"}</Link></li>)}</ul> : <p>{fa ? "هنوز برآوردی ذخیره نشده است." : "No estimate has been saved yet."}</p>}</section>
        <section className={styles.panel}><h2>{fa ? "گزارش نتیجهٔ درخواست" : "Report an application outcome"}</h2><form onSubmit={submit}><label><span>{fa ? "شناسهٔ دوره" : "Program ID"}</span><input value={programId} onChange={(event) => setProgramId(event.target.value)} required /></label><label><span>{fa ? "ورودی، مانند 2027 Fall" : "Intake, e.g. 2027 Fall"}</span><input value={intake} onChange={(event) => setIntake(event.target.value)} required /></label><label><span>{fa ? "وضعیت" : "Status"}</span><select value={status} onChange={(event) => setStatus(event.target.value as ApplicationOutcomeStatus)}>{statuses.map((value) => <option value={value} key={value}>{value.replaceAll("_", " ")}</option>)}</select></label><label className={styles.consent}><input type="checkbox" checked={consent} onChange={(event) => setConsent(event.target.checked)} /><span>{fa ? "با استفادهٔ ناشناس از این نتیجه برای بهبود مدل موافقم." : "I consent to anonymized use of this outcome for model improvement."}</span></label><button type="submit">{fa ? "ذخیرهٔ نتیجه" : "Save outcome"}</button>{message === "saved" ? <p role="status">{fa ? "نتیجه ذخیره شد." : "Outcome saved."}</p> : message === "error" ? <p role="alert">{fa ? "اطلاعات را بررسی کنید." : "Check the supplied information."}</p> : null}</form></section>
      </div>
      <section className={styles.panel}><h2>{fa ? "نتایج گزارش‌شده" : "Reported outcomes"}</h2>{outcomes.length ? <ul>{outcomes.map((outcome) => <li key={outcome.id}><div><strong>{outcome.status}</strong><span>{outcome.intake} · {outcome.program_id}</span></div><span>{outcome.consent_to_anonymized_analysis ? (fa ? "رضایت تحلیلی ثبت شده" : "Analysis consented") : (fa ? "فقط خصوصی" : "Private only")}</span></li>)}</ul> : <p>{fa ? "هنوز نتیجه‌ای گزارش نشده است." : "No outcome has been reported yet."}</p>}</section>
    </main>
  );
}
