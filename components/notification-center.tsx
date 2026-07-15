"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  ApplicationStatusIcon,
  DeadlineIcon,
  FundingIcon,
  MissingEvidenceIcon,
  NotificationIcon,
  VerifiedIcon,
} from "./icons";
import { Drawer } from "./ui-library";

type NotificationGroup = "Today" | "Earlier this week" | "Older";
type NotificationType = "deadline" | "evidence" | "funding" | "application" | "saved";
type DemoNotification = {
  id: string;
  group: NotificationGroup;
  type: NotificationType;
  title: readonly [string, string];
  program: string;
  time: readonly [string, string];
  initialRead: boolean;
};

export const demoNotifications: readonly DemoNotification[] = [
  { id: "NOTICE-01", group: "Today", type: "deadline", title: ["Resolve the shared deadline dependency", "وابستگی مشترک مهلت را حل کنید"], program: "Rhine Institute", time: ["15 Jul · 10:30 demo time", "۱۵ ژوئیه · ساعت نمونه ۱۰:۳۰"], initialRead: false },
  { id: "NOTICE-02", group: "Today", type: "evidence", title: ["Add the missing course description", "شرح درس ناقص را اضافه کنید"], program: "Politecnico Aurora", time: ["15 Jul · 09:15 demo time", "۱۵ ژوئیه · ساعت نمونه ۰۹:۱۵"], initialRead: false },
  { id: "NOTICE-03", group: "Earlier this week", type: "funding", title: ["Verify the matched funding rule", "قاعدهٔ مالی تطبیق‌یافته را بررسی کنید"], program: "University of Valdora", time: ["13 Jul · illustrative record", "۱۳ ژوئیه · رکورد نمونه"], initialRead: false },
  { id: "NOTICE-04", group: "Earlier this week", type: "saved", title: ["Compare the saved program", "دورهٔ ذخیره‌شده را مقایسه کنید"], program: "North Sea University", time: ["12 Jul · illustrative record", "۱۲ ژوئیه · رکورد نمونه"], initialRead: true },
  { id: "NOTICE-05", group: "Older", type: "application", title: ["Review the completed demo audit", "بازبینی نمایشی کامل‌شده را ببینید"], program: "Politecnico Aurora", time: ["08 Jul · illustrative record", "۸ ژوئیه · رکورد نمونه"], initialRead: true },
];

const defaultReadIds = demoNotifications.filter((item) => item.initialRead).map((item) => item.id);

const groupLabels: Record<NotificationGroup, readonly [string, string]> = {
  Today: ["Today", "امروز"],
  "Earlier this week": ["Earlier this week", "اوایل این هفته"],
  Older: ["Older", "قدیمی‌تر"],
};

const typeIcons = {
  deadline: DeadlineIcon,
  evidence: MissingEvidenceIcon,
  funding: FundingIcon,
  application: ApplicationStatusIcon,
  saved: VerifiedIcon,
} satisfies Record<NotificationType, typeof DeadlineIcon>;

export function NotificationCenter({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const index = fa ? 1 : 0;
  const t = (en: string, persian: string) => fa ? persian : en;
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState<string[]>(defaultReadIds);
  const [feedback, setFeedback] = useState<string | null>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const storageKey = "apply-jet:demo:notification-read-state";

  useEffect(() => {
    const storedValue = window.localStorage.getItem(storageKey);
    if (storedValue === null) return;
    let storedIds: string[] = defaultReadIds;
    try {
      const stored = JSON.parse(storedValue);
      if (Array.isArray(stored)) storedIds = stored.filter((id): id is string => typeof id === "string");
    } catch {
      window.localStorage.removeItem(storageKey);
    }
    const timer = window.setTimeout(() => setReadIds(storedIds), 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(readIds));
  }, [readIds]);

  const close = useCallback(() => {
    setOpen(false);
    window.requestAnimationFrame(() => triggerRef.current?.focus());
  }, []);

  const markRead = (id: string) => {
    setReadIds((current) => current.includes(id) ? current : [...current, id]);
    setFeedback(t("Notification marked as read.", "اعلان خوانده‌شده ثبت شد."));
  };

  const markAllRead = () => {
    setReadIds(demoNotifications.map((item) => item.id));
    setFeedback(t("All demo notifications marked as read.", "همهٔ اعلان‌های نمونه خوانده‌شده ثبت شدند."));
  };

  const unread = demoNotifications.filter((item) => !readIds.includes(item.id)).length;

  return (
    <>
      <button ref={triggerRef} className="btn ghost icon-btn notification-trigger" type="button" aria-label={t("Open notifications", "بازکردن اعلان‌ها")} aria-expanded={open} onClick={() => { setOpen(true); setFeedback(null); }}>
        <NotificationIcon size={20} />
        {unread ? <span aria-hidden="true">{unread}</span> : null}
      </button>
      <Drawer open={open} size="inspector" title={t("Notifications", "اعلان‌ها")} closeLabel={t("Close notifications", "بستن اعلان‌ها")} onClose={close}>
        <div className="notification-center" data-not-live="true">
          <header><span><NotificationIcon size={16} />{t("Illustrative timeline · not live notifications", "خط زمانی نمونه · اعلان‌ها زنده نیستند")}</span>{unread ? <button type="button" onClick={markAllRead}>{t("Mark all read", "خواندن همه")}</button> : <strong><VerifiedIcon size={14} />{t("All read", "همه خوانده‌شده")}</strong>}</header>
          {(["Today", "Earlier this week", "Older"] as const).map((group) => (
            <section className="notification-group" aria-labelledby={`notification-${group.replaceAll(" ", "-")}`} key={group}>
              <h3 id={`notification-${group.replaceAll(" ", "-")}`}>{groupLabels[group][index]}</h3>
              <div>{demoNotifications.filter((item) => item.group === group).map((item) => {
                const Icon = typeIcons[item.type];
                const read = readIds.includes(item.id);
                return <button className={`notification-item ${read ? "read" : "unread"}`} type="button" aria-label={`${item.title[index]} · ${read ? t("Read", "خوانده‌شده") : t("Mark as read", "خواندن اعلان")}`} aria-pressed={read} onClick={() => markRead(item.id)} key={item.id}><span><Icon size={19} /></span><span><strong>{item.title[index]}</strong><small><bdi dir="auto">{item.program}</bdi></small><time>{item.time[index]}</time></span><i aria-hidden="true" /></button>;
              })}</div>
            </section>
          ))}
          {feedback ? <p className="notification-feedback" role="status"><VerifiedIcon size={14} />{feedback}</p> : null}
        </div>
      </Drawer>
    </>
  );
}
