"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import type { AuthenticatedAccount } from "@/lib/auth/session";
import type { Locale } from "@/lib/i18n";
import styles from "./account-experience.module.css";

export function AccountExperience({ locale, initialAccount }: { locale: Locale; initialAccount: AuthenticatedAccount | null }) {
  const fa = locale === "fa";
  const router = useRouter();
  const [account, setAccount] = useState(initialAccount);
  const [mode, setMode] = useState<"login" | "register">("login");
  const [displayName, setDisplayName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState<"idle" | "working" | "error">("idle");
  const [error, setError] = useState("");
  const [deleteText, setDeleteText] = useState("");

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setStatus("working");
    setError("");
    const response = await fetch(`/api/v1/auth/${mode}`, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ email, password, displayName }),
    });
    const payload = await response.json() as { account?: AuthenticatedAccount; error?: { message?: string } };
    if (!response.ok || !payload.account) {
      setStatus("error");
      setError(payload.error?.message ?? (fa ? "ورود ناموفق بود." : "Authentication failed."));
      return;
    }
    setAccount(payload.account);
    setPassword("");
    setStatus("idle");
    router.refresh();
  };

  const logout = async () => {
    await fetch("/api/v1/auth/logout", { method: "POST" });
    setAccount(null);
    router.refresh();
  };

  const deleteAccount = async () => {
    if (deleteText !== "DELETE") return;
    const response = await fetch("/api/v1/account", { method: "DELETE" });
    if (!response.ok) return;
    setAccount(null);
    setDeleteText("");
    router.refresh();
  };

  return (
    <main className={styles.root} id="main">
      <header className={styles.hero}>
        <span>{fa ? "حساب و حریم خصوصی" : "Account & privacy"}</span>
        <h1>{account ? (fa ? `خوش آمدید، ${account.displayName}` : `Welcome, ${account.displayName}`) : (fa ? "پروفایل پذیرش خود را امن نگه دارید." : "Keep your admissions profile safely attached to you.")}</h1>
        <p>{fa ? "پروفایل ساختاریافته، برآوردها و نتایج گزارش‌شده در پایگاه دادهٔ حساب شما ذخیره می‌شوند. هر زمان می‌توانید آن‌ها را دریافت یا حذف کنید." : "Your structured profile, estimate snapshots, and reported outcomes are stored against your account. You can export or delete them at any time."}</p>
      </header>

      {account ? (
        <section className={styles.panel}>
          <div className={styles.accountCard}>
            <div><span>{fa ? "نام" : "Name"}</span><strong>{account.displayName}</strong></div>
            <div><span>{fa ? "ایمیل" : "Email"}</span><strong>{account.email}</strong></div>
          </div>
          <div className={styles.actions}>
            <Link className={styles.primary} href={`/${locale}/profile`}>{fa ? "باز کردن پروفایل" : "Open applicant profile"}</Link>
            <Link className={styles.secondary} href={`/${locale}/history`}>{fa ? "برآوردها و نتایج" : "Estimates & outcomes"}</Link>
            <Link className={styles.secondary} href="/api/v1/account/export">{fa ? "دریافت همهٔ داده‌ها" : "Export all account data"}</Link>
            <button className={styles.secondary} type="button" onClick={logout}>{fa ? "خروج" : "Sign out"}</button>
          </div>
          <div className={styles.danger}>
            <h2>{fa ? "حذف کامل حساب" : "Delete account completely"}</h2>
            <p>{fa ? "این کار پروفایل، برآوردها، نتایج و فایل‌های رزومهٔ مرتبط را حذف می‌کند. برای تأیید DELETE را بنویسید." : "This removes the profile, estimates, outcomes, and associated resume files. Type DELETE to confirm."}</p>
            <div><input value={deleteText} onChange={(event) => setDeleteText(event.target.value)} aria-label={fa ? "تأیید حذف" : "Deletion confirmation"} /><button type="button" disabled={deleteText !== "DELETE"} onClick={deleteAccount}>{fa ? "حذف حساب" : "Delete account"}</button></div>
          </div>
        </section>
      ) : (
        <section className={styles.panel}>
          <div className={styles.tabs} role="tablist">
            <button type="button" role="tab" aria-selected={mode === "login"} onClick={() => setMode("login")}>{fa ? "ورود" : "Sign in"}</button>
            <button type="button" role="tab" aria-selected={mode === "register"} onClick={() => setMode("register")}>{fa ? "ساخت حساب" : "Create account"}</button>
          </div>
          <form onSubmit={submit}>
            {mode === "register" ? <label><span>{fa ? "نام نمایشی" : "Display name"}</span><input autoComplete="name" value={displayName} onChange={(event) => setDisplayName(event.target.value)} required /></label> : null}
            <label><span>{fa ? "ایمیل" : "Email"}</span><input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required /></label>
            <label><span>{fa ? "رمز عبور (حداقل ۱۰ نویسه)" : "Password (10+ characters)"}</span><input type="password" minLength={10} autoComplete={mode === "login" ? "current-password" : "new-password"} value={password} onChange={(event) => setPassword(event.target.value)} required /></label>
            {status === "error" ? <p className={styles.error} role="alert">{error}</p> : null}
            <button className={styles.primary} disabled={status === "working"} type="submit">{status === "working" ? (fa ? "در حال انجام…" : "Working…") : mode === "login" ? (fa ? "ورود" : "Sign in") : (fa ? "ساخت حساب" : "Create account")}</button>
          </form>
        </section>
      )}
    </main>
  );
}
