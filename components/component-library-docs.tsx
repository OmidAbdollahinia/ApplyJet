"use client";

import { useState } from "react";
import type { Locale } from "@/lib/i18n";
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumb,
  Button,
  Card,
  CircularProgress,
  CommandItem,
  Dialog,
  Drawer,
  EmptyState,
  EvidenceRow,
  FilterChip,
  IconButton,
  JourneyProgress,
  LinearProgress,
  LoadingSkeleton,
  Menu,
  MetricBlock,
  OfflineState,
  Pagination,
  SegmentedControl,
  SourceCitation,
  Table,
  Tabs,
  TaskRow,
  TimelineItem,
  Toast,
  Tooltip,
  type BadgeType,
  type ButtonSize,
  type ButtonVariant,
  type CardVariant,
} from "./ui-library";
import {
  CloseIcon,
  DocumentVaultIcon,
  EvidenceIcon,
  FilterIcon,
  MoreIcon,
  ProgramDiscoveryIcon,
  SearchIcon,
  VerifiedIcon,
  WarningIcon,
} from "./icons";

type ComponentSpec = {
  key: string;
  en: string;
  fa: string;
  anatomy: [string, string];
  variants: [string, string];
  spacing: [string, string];
  accessibility: [string, string];
  correct: [string, string];
  misuse: [string, string];
};

export const componentSpecs: ComponentSpec[] = [
  { key: "button", en: "Button", fa: "دکمه", anatomy: ["Container, optional leading icon, label, loading spinner.", "بدنه، آیکن آغازین اختیاری، برچسب و نشانگر بارگذاری."], variants: ["Primary, secondary, quiet, destructive, link; 36/44/52px.", "اصلی، دوم، آرام، مخرب و پیوندی؛ ۳۶، ۴۴ و ۵۲ پیکسل."], spacing: ["14/18/22px inline padding; 8px icon gap.", "فاصلهٔ افقی ۱۴، ۱۸ و ۲۲ پیکسل؛ فاصلهٔ آیکن ۸ پیکسل."], accessibility: ["Native button; busy and disabled states announced.", "دکمهٔ بومی؛ وضعیت بارگذاری و غیرفعال اعلام می‌شود."], correct: ["One primary action per decision surface.", "یک اقدام اصلی در هر سطح تصمیم."], misuse: ["Do not use destructive color for navigation.", "رنگ مخرب را برای راهبری به کار نبرید."] },
  { key: "icon-button", en: "Icon button", fa: "دکمهٔ آیکنی", anatomy: ["40px control, 20px icon, accessible name, tooltip.", "کنترل ۴۰ پیکسل، آیکن ۲۰ پیکسل، نام دسترس‌پذیر و راهنما."], variants: ["Default and destructive; 44px on touch.", "عادی و مخرب؛ ۴۴ پیکسل در لمس."], spacing: ["Centered icon; no arbitrary padding.", "آیکن مرکزی؛ بدون فاصله‌گذاری دلخواه."], accessibility: ["Accessible name is mandatory; focus opens tooltip immediately.", "نام دسترس‌پذیر الزامی است؛ فوکوس راهنما را فوری باز می‌کند."], correct: ["Use for a nearby, familiar action such as close.", "برای اقدام آشنا و نزدیک مانند بستن استفاده شود."], misuse: ["Never hide a destructive consequence behind an icon alone.", "پیامد مخرب را فقط پشت آیکن پنهان نکنید."] },
  { key: "card", en: "Card and panel", fa: "کارت و پنل", anatomy: ["Surface, content, optional stretched link and secondary action.", "سطح، محتوا، پیوند گستردهٔ اختیاری و اقدام ثانویه."], variants: ["Flat, bordered, raised, selected, dark, tinted.", "تخت، خط‌دار، برجسته، انتخاب‌شده، تیره و رنگی."], spacing: ["16–24px internal spacing; 16px radius.", "فاصلهٔ داخلی ۱۶ تا ۲۴ پیکسل؛ شعاع ۱۶ پیکسل."], accessibility: ["Stretched link stays separate from secondary controls.", "پیوند گسترده از کنترل‌های ثانویه جدا می‌ماند."], correct: ["Use one depth signal at a time.", "هر بار فقط یک نشانهٔ عمق به کار ببرید."], misuse: ["Never combine gradient, heavy shadow, thick border, and illustration.", "گرادیان، سایهٔ سنگین، خط ضخیم و تصویر را با هم ترکیب نکنید."] },
  { key: "badge", en: "Badge", fa: "نشان", anatomy: ["Optional status icon and short label.", "آیکن وضعیت اختیاری و برچسب کوتاه."], variants: ["Neutral, current, verified, attention, risk, future, simulated.", "خنثی، جاری، تأییدشده، توجه، ریسک، آینده و نمونه."], spacing: ["24px standard; 20px compact.", "۲۴ پیکسل عادی؛ ۲۰ پیکسل فشرده."], accessibility: ["Attention and risk always pair icon with text.", "توجه و ریسک همیشه آیکن و متن دارند."], correct: ["Use for a compact state noun.", "برای نام کوتاه وضعیت استفاده شود."], misuse: ["Never place a sentence inside a badge.", "جمله را داخل نشان قرار ندهید."] },
  { key: "alert", en: "Alert", fa: "هشدار", anatomy: ["20px icon, title, message, optional action and dismiss.", "آیکن ۲۰ پیکسل، عنوان، پیام، اقدام و بستن اختیاری."], variants: ["Information, success, warning, error, human review, demo.", "اطلاعات، موفقیت، هشدار، خطا، بازبینی انسانی و نسخهٔ نمایشی."], spacing: ["16px padding; 12px anatomy gap.", "فاصلهٔ داخلی ۱۶ و فاصلهٔ اجزا ۱۲ پیکسل."], accessibility: ["Blocking error uses alert; other messages use status.", "خطای مسدودکننده alert و پیام‌های دیگر status هستند."], correct: ["Keep blocking information in the page flow.", "اطلاعات مسدودکننده را در جریان صفحه نگه دارید."], misuse: ["Do not replace a blocking alert with a toast.", "هشدار مسدودکننده را با اعلان گذرا جایگزین نکنید."] },
  { key: "tooltip", en: "Tooltip", fa: "راهنمای کوتاه", anatomy: ["Trigger relationship and a non-interactive text bubble.", "رابطه با محرک و حباب متنی غیرتعاملی."], variants: ["Pointer delay and immediate keyboard focus.", "تأخیر نشانگر و نمایش فوری با فوکوس."], spacing: ["Maximum 280px; 8px offset.", "حداکثر ۲۸۰ پیکسل؛ فاصلهٔ ۸ پیکسل."], accessibility: ["Described-by relationship; Escape dismisses.", "رابطهٔ described-by؛ کلید Escape می‌بندد."], correct: ["Clarify a familiar icon.", "یک آیکن آشنا را روشن‌تر کنید."], misuse: ["Never put essential or interactive content inside.", "اطلاعات ضروری یا تعاملی را داخل آن نگذارید."] },
  { key: "menu", en: "Menu and popover", fa: "منو و پاپ‌اور", anatomy: ["Trigger, 8px menu surface, 40px rows, state mark.", "محرک، سطح با فاصلهٔ ۸ پیکسل، ردیف ۴۰ پیکسل و نشان وضعیت."], variants: ["Selection menu and action menu.", "منوی انتخاب و منوی اقدام."], spacing: ["200–320px width; 40px row.", "عرض ۲۰۰ تا ۳۲۰ و ردیف ۴۰ پیکسل."], accessibility: ["Arrows, Home, End, Enter, Escape; focus restoration.", "جهت‌ها، Home، End، Enter، Escape و بازگشت فوکوس."], correct: ["Use for a compact set of related actions.", "برای مجموعهٔ فشردهٔ اقدام‌های مرتبط."], misuse: ["Do not bury a primary action in a menu.", "اقدام اصلی را در منو پنهان نکنید."] },
  { key: "dialog", en: "Dialog", fa: "گفت‌وگو", anatomy: ["Sticky header, scrollable body, sticky footer.", "سرصفحهٔ ثابت، بدنهٔ پیمایش‌پذیر و پاصفحهٔ ثابت."], variants: ["Small 480, medium 640, large 880px.", "کوچک ۴۸۰، متوسط ۶۴۰ و بزرگ ۸۸۰ پیکسل."], spacing: ["Maximum height viewport minus 48px.", "حداکثر ارتفاع برابر نما منهای ۴۸ پیکسل."], accessibility: ["Modal semantics, focus trap, Escape, focus restore.", "معنای modal، حبس فوکوس، Escape و بازگشت فوکوس."], correct: ["State the object and consequence precisely.", "شیء و پیامد را دقیق بیان کنید."], misuse: ["Do not ask “Are you sure?” without context.", "بدون زمینه فقط نپرسید «مطمئنید؟»"] },
  { key: "drawer", en: "Drawer", fa: "کشوی کناری", anatomy: ["Overlay, sticky title bar, scrollable inspector body.", "پوشش، نوار عنوان ثابت و بدنهٔ بازرسی پیمایش‌پذیر."], variants: ["440px inspector; 520px evidence; full-screen mobile.", "بازرس ۴۴۰، شواهد ۵۲۰ و تمام‌صفحه در موبایل."], spacing: ["24px body padding; overlay rgba(6,20,38,.48).", "فاصلهٔ بدنه ۲۴؛ پوشش rgba(6,20,38,.48)."], accessibility: ["Dialog semantics, focus trap, named close action.", "معنای dialog، حبس فوکوس و اقدام بستن نام‌دار."], correct: ["Inspect evidence without losing page context.", "شواهد را بدون از دست‌دادن زمینه بررسی کنید."], misuse: ["Do not use for a multi-step task on mobile.", "برای کار چندمرحله‌ای در موبایل استفاده نکنید."] },
  { key: "tabs", en: "Tabs", fa: "تب‌ها", anatomy: ["Tablist, 44px tabs, 2px indicator, tabpanel.", "فهرست تب، تب ۴۴ پیکسل، نشانگر ۲ پیکسل و پنل."], variants: ["Sibling views sharing one context.", "نماهای هم‌سطح با زمینهٔ مشترک."], spacing: ["12–16px inline label padding.", "فاصلهٔ افقی برچسب ۱۲ تا ۱۶ پیکسل."], accessibility: ["Roving tab index and arrow-key navigation.", "tabindex گردشی و راهبری با کلید جهت."], correct: ["Switch between sibling representations.", "میان نمایش‌های هم‌سطح جابه‌جا شوید."], misuse: ["Do not use tabs as a journey stepper.", "از تب به‌عنوان مراحل مسیر استفاده نکنید."] },
  { key: "table", en: "Table", fa: "جدول", anatomy: ["Caption, 44px header, data rows, logical-end actions.", "عنوان، سرستون ۴۴ پیکسل، ردیف داده و اقدام در انتهای منطقی."], variants: ["52px compact; 64px standard; sticky over eight rows.", "فشرده ۵۲، عادی ۶۴ و ثابت برای بیش از هشت ردیف."], spacing: ["12–16px cell padding.", "فاصلهٔ سلول ۱۲ تا ۱۶ پیکسل."], accessibility: ["Semantic headers and focusable scroll region.", "سرستون معنایی و ناحیهٔ پیمایش فوکوس‌پذیر."], correct: ["Define a task-specific mobile alternative.", "جایگزین موبایل متناسب با همان کار تعریف کنید."], misuse: ["Do not generically turn every row into a card.", "هر ردیف را به‌طور عمومی به کارت تبدیل نکنید."] },
  { key: "progress", en: "Progress", fa: "پیشرفت", anatomy: ["Label, value, track and named journey stage.", "برچسب، مقدار، مسیر و مرحلهٔ نام‌دار سفر."], variants: ["Linear, journey, compact circular, skeleton.", "خطی، مسیر سفر، دایره‌ای فشرده و اسکلت."], spacing: ["8px label gap; geometry matches final content.", "فاصلهٔ برچسب ۸؛ هندسه مطابق محتوای نهایی."], accessibility: ["Progressbar exposes value; current journey stage is named.", "progressbar مقدار را اعلام و مرحلهٔ جاری را نام‌گذاری می‌کند."], correct: ["Use circular progress only in compact summaries.", "پیشرفت دایره‌ای فقط در خلاصهٔ فشرده."], misuse: ["Never use circular progress as primary navigation.", "از پیشرفت دایره‌ای برای راهبری اصلی استفاده نکنید."] },
  { key: "avatar", en: "Avatar", fa: "آواتار", anatomy: ["Image or initials with an accessible person name.", "تصویر یا حروف اول همراه نام دسترس‌پذیر شخص."], variants: ["Small, medium, large.", "کوچک، متوسط و بزرگ."], spacing: ["28, 36, 48px square.", "مربع ۲۸، ۳۶ و ۴۸ پیکسل."], accessibility: ["Image alternative is the person name; decorative image is empty.", "جایگزین تصویر نام شخص و تصویر داخلی تزئینی است."], correct: ["Use initials when no verified image exists.", "اگر تصویر تأییدشده نیست از حروف اول استفاده کنید."], misuse: ["Do not invent a portrait.", "چهرهٔ ساختگی ایجاد نکنید."] },
  { key: "breadcrumb", en: "Breadcrumb", fa: "مسیر راهبری", anatomy: ["Linked ancestors, logical chevrons, current page.", "والدهای پیوندی، فلش منطقی و صفحهٔ جاری."], variants: ["Product and public reading paths.", "مسیر محصول و مطالعهٔ عمومی."], spacing: ["8px item gap; 40px target height.", "فاصلهٔ ۸ و هدف ۴۰ پیکسل."], accessibility: ["Named nav and aria-current page.", "nav نام‌دار و aria-current برای صفحه."], correct: ["Show hierarchy, not browser history.", "سلسله‌مراتب را نشان دهید، نه تاریخچهٔ مرورگر."], misuse: ["Do not include the current page as a link.", "صفحهٔ جاری را پیوند نکنید."] },
  { key: "pagination", en: "Pagination", fa: "صفحه‌بندی", anatomy: ["Named navigation, page controls, current marker.", "راهبری نام‌دار، کنترل‌های صفحه و نشان جاری."], variants: ["Numbered compact pagination.", "صفحه‌بندی عددی فشرده."], spacing: ["36px controls; 8px gap.", "کنترل ۳۶ و فاصلهٔ ۸ پیکسل."], accessibility: ["Each control names its page; current is announced.", "هر کنترل صفحه را نام و صفحهٔ جاری را اعلام می‌کند."], correct: ["Use when result position matters.", "وقتی موقعیت نتیجه مهم است استفاده شود."], misuse: ["Do not paginate a seven-item list.", "فهرست هفت‌موردی را صفحه‌بندی نکنید."] },
  { key: "filter-chip", en: "Filter chip", fa: "تراشهٔ فیلتر", anatomy: ["Toggle label and optional result count.", "برچسب دوحالته و تعداد نتیجهٔ اختیاری."], variants: ["Default and selected.", "عادی و انتخاب‌شده."], spacing: ["36px height; 12px inline padding.", "ارتفاع ۳۶ و فاصلهٔ افقی ۱۲."], accessibility: ["Button exposes pressed state.", "دکمه وضعیت فشرده را اعلام می‌کند."], correct: ["Use for a reversible filter.", "برای فیلتر برگشت‌پذیر."], misuse: ["Do not use as a static status badge.", "به‌جای نشان وضعیت ثابت استفاده نکنید."] },
  { key: "segmented", en: "Segmented control", fa: "کنترل قطعه‌ای", anatomy: ["2–4 short mutually exclusive buttons.", "۲ تا ۴ گزینهٔ کوتاه و ناسازگار با هم."], variants: ["Two, three, or four options.", "دو، سه یا چهار گزینه."], spacing: ["44px height; equal flexible segments.", "ارتفاع ۴۴ و قطعات هم‌اندازه."], accessibility: ["Named group and pressed state.", "گروه نام‌دار و وضعیت فشرده."], correct: ["Use for short sibling modes.", "برای حالت‌های هم‌سطح کوتاه."], misuse: ["Do not fit long sentences into segments.", "جمله‌های بلند را در قطعه‌ها نگذارید."] },
  { key: "command-item", en: "Command item", fa: "فرمان", anatomy: ["Icon, command label, shortcut or logical chevron.", "آیکن، برچسب فرمان، میان‌بر یا فلش منطقی."], variants: ["Navigation and action command.", "فرمان راهبری و اقدام."], spacing: ["48px row; 12px gap.", "ردیف ۴۸ و فاصلهٔ ۱۲."], accessibility: ["Native button with a complete label.", "دکمهٔ بومی با برچسب کامل."], correct: ["Use in the command palette.", "در پالت فرمان استفاده شود."], misuse: ["Do not duplicate every visible page action.", "همهٔ اقدام‌های صفحه را تکرار نکنید."] },
  { key: "timeline-item", en: "Timeline item", fa: "مورد خط زمانی", anatomy: ["State marker, title, detail, isolated time.", "نشان وضعیت، عنوان، جزئیات و زمان ایزوله."], variants: ["Neutral, verified, attention, risk.", "خنثی، تأییدشده، توجه و ریسک."], spacing: ["16px vertical rhythm; 12px columns.", "ریتم عمودی ۱۶ و فاصلهٔ ستون ۱۲."], accessibility: ["Chronology remains meaningful without color.", "ترتیب زمانی بدون رنگ هم معنادار است."], correct: ["Use for an ordered event record.", "برای سابقهٔ مرتب رویدادها."], misuse: ["Do not use for unordered metadata.", "برای فرادادهٔ نامرتب استفاده نکنید."] },
  { key: "task-row", en: "Task row", fa: "ردیف کار", anatomy: ["Completion control, output, owner, due date.", "کنترل تکمیل، خروجی، مالک و موعد."], variants: ["Open and completed.", "باز و تکمیل‌شده."], spacing: ["52–64px row; logical-end due date.", "ردیف ۵۲ تا ۶۴؛ موعد در انتهای منطقی."], accessibility: ["Completion control names the task and exposes pressed state.", "کنترل تکمیل نام کار و وضعیت فشرده را اعلام می‌کند."], correct: ["Name the concrete output.", "خروجی مشخص را نام ببرید."], misuse: ["Do not create ownerless tasks.", "کار بدون مالک ایجاد نکنید."] },
  { key: "metric", en: "Metric block", fa: "بلوک معیار", anatomy: ["Icon, label, prominent value, short qualifier.", "آیکن، برچسب، مقدار برجسته و توضیح کوتاه."], variants: ["Neutral, progress, attention.", "خنثی، پیشرفت و توجه."], spacing: ["16–20px padding; value stays one line.", "فاصلهٔ ۱۶ تا ۲۰؛ مقدار یک‌خطی."], accessibility: ["Label and qualifier give the number meaning.", "برچسب و توضیح به عدد معنا می‌دهند."], correct: ["Show a verifiable count or duration.", "تعداد یا مدت قابل بررسی را نشان دهید."], misuse: ["Do not present admission probability.", "احتمال پذیرش نمایش ندهید."] },
  { key: "evidence-row", en: "Evidence row", fa: "ردیف شواهد", anatomy: ["Evidence icon, title, source, status, action.", "آیکن شواهد، عنوان، منبع، وضعیت و اقدام."], variants: ["Verified, attention, risk, simulated.", "تأییدشده، توجه، ریسک و نمونه."], spacing: ["64px standard row; 16px padding.", "ردیف عادی ۶۴ و فاصلهٔ ۱۶."], accessibility: ["Status uses text and icon; action remains named.", "وضعیت متن و آیکن دارد؛ اقدام نام‌دار است."], correct: ["Keep provenance adjacent to the claim.", "منشأ را کنار ادعا نگه دارید."], misuse: ["Do not show evidence without its source.", "شواهد را بدون منبع نشان ندهید."] },
  { key: "citation", en: "Source citation", fa: "ارجاع منبع", anatomy: ["External-source icon, title, ID, reviewed date.", "آیکن منبع بیرونی، عنوان، شناسه و تاریخ بازبینی."], variants: ["Linked and non-linked citation.", "ارجاع پیوندی و غیرپیوندی."], spacing: ["12px padding; 8px icon gap.", "فاصلهٔ ۱۲ و شکاف آیکن ۸."], accessibility: ["Link text describes the source, not “click here”.", "متن پیوند منبع را توصیف می‌کند، نه «اینجا کلیک کنید»."], correct: ["Include review date near changing rules.", "تاریخ بازبینی را کنار قواعد متغیر بیاورید."], misuse: ["Do not imply a source was reviewed when it was not.", "منبع بررسی‌نشده را بررسی‌شده نشان ندهید."] },
  { key: "empty", en: "Empty state", fa: "حالت خالی", anatomy: ["Relevant icon, title, explanation, optional first action.", "آیکن مرتبط، عنوان، توضیح و اقدام نخست اختیاری."], variants: ["First use and filtered empty.", "استفادهٔ نخست و فیلتر بدون نتیجه."], spacing: ["32px centered padding; max 440px message.", "فاصلهٔ مرکزی ۳۲؛ پیام حداکثر ۴۴۰."], accessibility: ["Action is explicit and state is not conveyed by illustration alone.", "اقدام روشن است و حالت فقط با تصویر منتقل نمی‌شود."], correct: ["Explain why the space is empty.", "علت خالی‌بودن فضا را توضیح دهید."], misuse: ["Do not celebrate a missing required record.", "نبود رکورد الزامی را جشن نگیرید."] },
  { key: "offline", en: "Offline state", fa: "حالت آفلاین", anatomy: ["Offline icon, cached-state title, consequence, retry.", "آیکن آفلاین، عنوان وضعیت ذخیره‌شده، پیامد و تلاش دوباره."], variants: ["Inline panel and page state.", "پنل درون‌خطی و حالت صفحه."], spacing: ["24–32px padding.", "فاصلهٔ ۲۴ تا ۳۲."], accessibility: ["Explain what remains available and what cannot update.", "روشن کنید چه چیزی در دسترس و چه چیزی به‌روزرسانی‌ناپذیر است."], correct: ["Show the last known local state.", "آخرین وضعیت محلی معلوم را نشان دهید."], misuse: ["Do not silently show stale data as current.", "دادهٔ قدیمی را بی‌صدا جاری نشان ندهید."] },
  { key: "error-boundary", en: "Error boundary", fa: "مرز خطا", anatomy: ["Fallback title, bounded consequence, recovery action.", "عنوان جایگزین، پیامد محدود و اقدام بازیابی."], variants: ["Module and page boundary.", "مرز ماژول و صفحه."], spacing: ["Matches the failed surface geometry.", "با هندسهٔ سطح خراب منطبق است."], accessibility: ["Fallback receives a heading and actionable recovery copy.", "جایگزین عنوان و متن بازیابی قابل اقدام دارد."], correct: ["Contain failure to the smallest useful surface.", "خرابی را در کوچک‌ترین سطح مفید محدود کنید."], misuse: ["Do not replace validation errors with a crash boundary.", "خطای اعتبارسنجی را با مرز خرابی جایگزین نکنید."] },
  { key: "toast", en: "Toast", fa: "اعلان گذرا", anatomy: ["Status icon, short title, one-line message, dismiss.", "آیکن وضعیت، عنوان کوتاه، پیام یک‌خطی و بستن."], variants: ["Information, success, error.", "اطلاعات، موفقیت و خطا."], spacing: ["Maximum 420px; 16px padding.", "حداکثر ۴۲۰ و فاصلهٔ ۱۶."], accessibility: ["Polite status; never steals focus.", "status مؤدبانه؛ هرگز فوکوس را نمی‌گیرد."], correct: ["Confirm a reversible background action.", "اقدام برگشت‌پذیر پس‌زمینه را تأیید کنید."], misuse: ["Do not put blocking information in a toast.", "اطلاعات مسدودکننده را در اعلان گذرا نگذارید."] },
  { key: "skeleton", en: "Loading skeleton", fa: "اسکلت بارگذاری", anatomy: ["Media and text shapes matching final geometry.", "شکل رسانه و متن منطبق با هندسهٔ نهایی."], variants: ["Row, card, and text block.", "ردیف، کارت و بلوک متن."], spacing: ["Inherits final component spacing.", "فاصلهٔ جزء نهایی را به ارث می‌برد."], accessibility: ["Named loading status; motion respects reduced-motion.", "وضعیت بارگذاری نام‌دار؛ حرکت تابع کاهش حرکت."], correct: ["Match the real content shape.", "با شکل محتوای واقعی منطبق باشد."], misuse: ["Do not use random bars that cause layout shift.", "نوارهای تصادفی با جابه‌جایی چیدمان نسازید."] },
];

function DocumentationCard({ spec, fa }: { spec: ComponentSpec; fa: boolean }) {
  const row = (labelEn: string, labelFa: string, value: [string, string]) => <div><dt>{fa ? labelFa : labelEn}</dt><dd>{value[fa ? 1 : 0]}</dd></div>;
  return (
    <details className="component-doc-card" id={`component-${spec.key}`}>
      <summary><span><code>{spec.key}</code><strong>{fa ? spec.fa : spec.en}</strong></span><Badge type="neutral" compact>{fa ? "مستند" : "Documented"}</Badge></summary>
      <dl>
        {row("Anatomy", "ساختار", spec.anatomy)}
        {row("Variants", "گونه‌ها", spec.variants)}
        {row("States", "حالت‌ها", ["Default, hover, active, focus-visible, disabled, loading where relevant.", "عادی، hover، فعال، فوکوس آشکار، غیرفعال و بارگذاری در صورت نیاز."])}
        {row("Spacing", "فاصله‌گذاری", spec.spacing)}
        {row("Accessibility", "دسترس‌پذیری", spec.accessibility)}
        {row("RTL", "راست‌به‌چپ", ["Logical start/end mirror; semantic DOM and tab order stay stable.", "آغاز و پایان منطقی آینه می‌شوند؛ DOM معنایی و ترتیب تب ثابت می‌ماند."])}
      </dl>
      <div className="component-usage-pair"><p className="correct"><VerifiedIcon size={15} /><span><strong>{fa ? "کاربرد درست" : "Correct usage"}</strong>{spec.correct[fa ? 1 : 0]}</span></p><p className="misuse"><WarningIcon size={15} /><span><strong>{fa ? "هشدار سوءاستفاده" : "Misuse warning"}</strong>{spec.misuse[fa ? 1 : 0]}</span></p></div>
    </details>
  );
}

export function ComponentLibraryDocumentation({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const [dialog, setDialog] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [tab, setTab] = useState("evidence");
  const [page, setPage] = useState(2);
  const [segment, setSegment] = useState("board");
  const [toast, setToast] = useState(true);
  const [alertVisible, setAlertVisible] = useState(true);
  const buttonVariants: ButtonVariant[] = ["primary", "secondary", "quiet", "destructive", "link"];
  const buttonSizes: ButtonSize[] = ["small", "medium", "large"];
  const cardVariants: CardVariant[] = ["flat", "bordered", "raised", "selected", "dark", "tinted"];
  const badgeTypes: BadgeType[] = ["neutral", "current", "verified", "attention", "risk", "future", "simulated"];
  const t = (en: string, persian: string) => fa ? persian : en;
  return (
    <div className="component-library">
      <nav className="component-library-nav" aria-label={t("Component library sections", "بخش‌های کتابخانهٔ اجزا")}>
        <a href="#actions">{t("Actions", "اقدام‌ها")}</a><a href="#surfaces">{t("Surfaces", "سطوح")}</a><a href="#overlays">{t("Overlays", "پوشش‌ها")}</a><a href="#data-components">{t("Data", "داده")}</a><a href="#component-catalog">{t("Catalog", "فهرست")}</a><a href="#data-visualization">{t("Visualization", "مصورسازی")}</a><a href="#states-feedback">{t("States", "وضعیت‌ها")}</a>
      </nav>

      <section className="component-showcase" id="actions">
        <header><span className="kicker">01 · {t("Typed actions", "اقدام‌های نوع‌دار")}</span><h2>{t("Buttons and compact controls", "دکمه‌ها و کنترل‌های فشرده")}</h2><p>{t("Variants and sizes are explicit props; loading preserves the action width.", "گونه و اندازه ویژگی‌های صریح هستند؛ بارگذاری عرض اقدام را حفظ می‌کند.")}</p></header>
        <div className="component-demo-panel"><div className="button-specimen-grid">{buttonVariants.map((variant) => <div key={variant}><code>{variant}</code>{buttonSizes.map((size) => <Button variant={variant} size={size} leadingIcon={<EvidenceIcon size={16} />} key={size}>{size}</Button>)}</div>)}</div><div className="button-state-row"><Button variant="primary" loading leadingIcon={<EvidenceIcon size={16} />}>{t("Generating", "در حال ساخت")}</Button><Button variant="primary" disabled>{t("Disabled", "غیرفعال")}</Button><IconButton label={t("More evidence actions", "اقدام‌های بیشتر شواهد")} tooltip={t("More evidence actions", "اقدام‌های بیشتر شواهد")} icon={<MoreIcon size={19} />} /><Tooltip label={t("This explanation appears after 400ms or immediately on focus.", "این توضیح پس از ۴۰۰ میلی‌ثانیه یا فوری با فوکوس نمایش داده می‌شود.")}><button className="tooltip-text-trigger" type="button">{t("Focus for tooltip", "برای راهنما فوکوس کنید")}</button></Tooltip></div><div className="component-dark-context"><Button variant="primary">{t("Primary on dark", "اصلی روی تیره")}</Button><Button variant="secondary">{t("Secondary on dark", "دوم روی تیره")}</Button><IconButton label={t("Close dark panel", "بستن پنل تیره")} tooltip={t("Close panel", "بستن پنل")} icon={<CloseIcon size={18} />} /></div></div>
      </section>

      <section className="component-showcase" id="surfaces">
        <header><span className="kicker">02 · {t("Surface discipline", "انضباط سطح")}</span><h2>{t("Cards, badges, and alerts", "کارت‌ها، نشان‌ها و هشدارها")}</h2></header>
        <div className="card-variant-grid">{cardVariants.map((variant) => <Card variant={variant} selectedLabel={t("Selected", "انتخاب‌شده")} key={variant}><code>{variant}</code><h3>{t("Evidence-aware panel", "پنل آگاه از شواهد")}</h3><p>{t("One surface treatment carries the hierarchy.", "یک رفتار سطح، سلسله‌مراتب را منتقل می‌کند.")}</p></Card>)}</div>
        <div className="badge-specimen-row">{badgeTypes.map((type) => <Badge type={type} key={type}>{type}</Badge>)}</div>
        <div className="alert-specimen-stack">{alertVisible ? <Alert type="demo" title={t("Illustrative demo", "نسخهٔ نمایشی")} message={t("This component uses sample content and does not make a live claim.", "این جزء از محتوای نمونه استفاده می‌کند و ادعای زنده ندارد.")} dismissLabel={t("Dismiss demo alert", "بستن هشدار نمونه")} onDismiss={() => setAlertVisible(false)} /> : <Button variant="quiet" onClick={() => setAlertVisible(true)}>{t("Restore alert", "بازگرداندن هشدار")}</Button>}<Alert type="human-review" title={t("Human review appropriate", "بازبینی انسانی مناسب است")} message={t("The source wording requires consequential interpretation.", "متن منبع به تفسیر مهم نیاز دارد.")} action={<Button variant="link" size="small">{t("Review source", "بررسی منبع")}</Button>} /><Alert type="error" title={t("Evidence missing", "مدرک ناقص است")} message={t("Add the official course description before the eligibility decision.", "پیش از تصمیم شرایط، شرح رسمی درس را اضافه کنید.")} /></div>
      </section>

      <section className="component-showcase" id="overlays">
        <header><span className="kicker">03 · {t("Keyboard-safe overlays", "پوشش‌های ایمن برای صفحه‌کلید")}</span><h2>{t("Menus, dialogs, and drawers", "منوها، گفت‌وگوها و کشوها")}</h2></header>
        <div className="overlay-trigger-row"><Menu label={t("Application view", "نمای درخواست")} items={[{ id: "overview", label: t("Overview", "نمای کلی") }, { id: "board", label: t("Board", "برد"), selected: true }, { id: "archive", label: t("Archive view", "بایگانی نما") }]} /><Button variant="secondary" onClick={() => setDialog(true)}>{t("Open confirmation", "بازکردن تأیید")}</Button><Button variant="secondary" onClick={() => setDrawer(true)}>{t("Inspect evidence", "بررسی شواهد")}</Button></div>
        <Dialog open={dialog} size="small" title={t("Archive Politecnico Aurora task?", "کار Politecnico Aurora بایگانی شود؟")} description={t("The task leaves the active board and remains in the local archive. No application is submitted or deleted.", "کار از برد فعال خارج و در بایگانی محلی می‌ماند. هیچ درخواستی ارسال یا حذف نمی‌شود.")} closeLabel={t("Close confirmation", "بستن تأیید")} onClose={() => setDialog(false)} footer={<><Button variant="secondary" onClick={() => setDialog(false)}>{t("Cancel", "انصراف")}</Button><Button variant="destructive" onClick={() => setDialog(false)}>{t("Archive task", "بایگانی کار")}</Button></>}><SourceCitation sourceId="APP-01" title={t("Official application task", "کار رسمی درخواست")} reviewed={t("Local record", "رکورد محلی")} /></Dialog>
        <Drawer open={drawer} size="evidence" title={t("Evidence inspector", "بازرس شواهد")} closeLabel={t("Close evidence inspector", "بستن بازرس شواهد")} onClose={() => setDrawer(false)}><Alert type="information" title={t("Source context", "زمینهٔ منبع")} message={t("This drawer keeps the originating page visible on desktop.", "این کشو صفحهٔ مبدأ را در دسکتاپ قابل مشاهده نگه می‌دارد.")} /><EvidenceRow title={t("Algorithms course description", "شرح درس الگوریتم‌ها")} status="verified" source="AJ-SRC-204 · 18 Jun 2026" /><EvidenceRow title={t("Assessment method", "روش ارزیابی")} status="attention" source={t("Requires official syllabus", "نیازمند سرفصل رسمی")} /></Drawer>
      </section>

      <section className="component-showcase" id="data-components">
        <header><span className="kicker">04 · {t("Structured data", "دادهٔ ساختاریافته")}</span><h2>{t("Tabs, tables, and progress", "تب‌ها، جدول‌ها و پیشرفت")}</h2></header>
        <Tabs label={t("Evidence views", "نماهای شواهد")} selected={tab} onChange={setTab} items={[{ id: "evidence", label: t("Evidence", "شواهد"), panel: <EvidenceRow title={t("Verified transcript", "ریز‌نمرات تأییدشده")} status="verified" source="AJ-DOC-01" /> }, { id: "history", label: t("History", "تاریخچه"), panel: <TimelineItem title={t("Source reviewed", "منبع بازبینی شد")} detail={t("No rule change detected.", "تغییر قاعده‌ای یافت نشد.")} time="18 Jun" status="verified" /> }]} />
        <Table label={t("Illustrative program comparison", "مقایسهٔ نمونهٔ دوره‌ها")} headers={[{ label: t("Program", "دوره") }, { label: t("Status", "وضعیت") }, { label: t("Tuition", "شهریه"), numeric: true }, { label: t("Action", "اقدام") }]} rows={[["Data Science", <Badge type="verified" compact key="v">{t("Verified", "تأییدشده")}</Badge>, "€3,900", <IconButton label={t("Inspect Data Science", "بررسی علوم داده")} icon={<MoreIcon size={16} />} key="a" />], ["Artificial Intelligence", <Badge type="attention" compact key="v">{t("Verify", "بررسی")}</Badge>, "€0", <IconButton label={t("Inspect Artificial Intelligence", "بررسی هوش مصنوعی")} icon={<MoreIcon size={16} />} key="a" />]]} />
        <div className="progress-specimen-grid"><LinearProgress label={t("Profile fields verified", "فیلدهای پروفایل تأییدشده")} value={14} max={17} /><JourneyProgress stages={fa ? ["آمادگی", "جست‌وجو", "شرایط", "مالی"] : ["Readiness", "Discovery", "Eligibility", "Funding"]} current={1} /><CircularProgress label={t("Documents", "مدارک")} value={78} /><LoadingSkeleton lines={3} label={t("Loading evidence card", "بارگذاری کارت شواهد")} /></div>
      </section>

      <section className="component-showcase" id="supporting-components">
        <header><span className="kicker">05 · {t("Product building blocks", "اجزای سازندهٔ محصول")}</span><h2>{t("Navigation, records, and system states", "راهبری، رکوردها و حالت‌های سامانه")}</h2></header>
        <div className="supporting-component-grid">
          <div className="supporting-specimen"><code>avatar + breadcrumb</code><div className="inline-specimen"><Avatar name="Sara Mohammadi" /><Breadcrumb items={[{ label: t("Workspace", "فضای کار"), href: "#" }, { label: t("Evidence", "شواهد") }]} /></div></div>
          <div className="supporting-specimen"><code>pagination + filter-chip</code><Pagination page={page} pages={4} label={t("Results page", "صفحهٔ نتایج")} onChange={setPage} /><div className="inline-specimen"><FilterChip selected count={12}>{t("Verified", "تأییدشده")}</FilterChip><FilterChip count={3}>{t("Needs review", "نیازمند بررسی")}</FilterChip></div></div>
          <div className="supporting-specimen"><code>segmented-control</code><SegmentedControl label={t("Manager view", "نمای مدیریت")} items={[{ id: "board", label: t("Board", "برد") }, { id: "calendar", label: t("Calendar", "تقویم") }, { id: "timeline", label: t("Timeline", "خط زمانی") }]} selected={segment} onChange={setSegment} /></div>
          <div className="supporting-specimen"><code>command-item</code><CommandItem icon={<SearchIcon size={18} />} label={t("Search programs", "جست‌وجوی دوره‌ها")} shortcut="⌘K" /><CommandItem icon={<FilterIcon size={18} />} label={t("Open filters", "بازکردن فیلترها")} /></div>
          <div className="supporting-specimen span-two"><code>task-row</code><TaskRow title={t("Add Algorithms course description", "افزودن شرح درس الگوریتم‌ها")} output={t("Official PDF linked to transcript", "پی‌دی‌اف رسمی متصل به ریزنمرات")} owner={t("Sara", "سارا")} due="18 Jul" /></div>
          <div className="supporting-specimen"><code>metric-block</code><MetricBlock icon={<DocumentVaultIcon size={20} />} label={t("Document readiness", "آمادگی مدارک")} value="7 / 9" detail={t("1 blocking", "۱ مسدودکننده")} /></div>
          <div className="supporting-specimen"><code>source-citation</code><SourceCitation sourceId="AJ-SRC-204" title={t("Program prerequisite page", "صفحهٔ پیش‌نیاز دوره")} reviewed={t("Reviewed 18 Jun 2026", "بازبینی ۲۸ خرداد ۱۴۰۵")} href="#" /></div>
          <div className="supporting-specimen span-two"><code>evidence-row + timeline-item</code><EvidenceRow title={t("Official transcript", "ریز‌نمرات رسمی")} status="verified" source="AJ-DOC-01" action={<IconButton label={t("Inspect transcript", "بررسی ریزنمرات")} icon={<MoreIcon size={16} />} />} /><TimelineItem title={t("Applicant confirmed task", "متقاضی کار را تأیید کرد")} detail={t("Local task status changed to ready.", "وضعیت کار محلی به آماده تغییر کرد.")} time="09:42" status="current" /></div>
          <div className="supporting-specimen"><code>empty-state</code><EmptyState icon={<ProgramDiscoveryIcon size={28} />} title={t("No saved programs", "دوره‌ای ذخیره نشده")} message={t("Start with country and subject.", "با کشور و حوزه شروع کنید.")} action={<Button size="small" variant="secondary">{t("Discover", "جست‌وجو")}</Button>} /></div>
          <div className="supporting-specimen"><code>offline-state</code><OfflineState title={t("Working from local state", "نمایش وضعیت محلی")} message={t("Sources cannot refresh while offline.", "منابع در حالت آفلاین تازه نمی‌شوند.")} /></div>
          <div className="supporting-specimen"><code>toast</code>{toast ? <Toast type="success" title={t("Saved locally", "ذخیرهٔ محلی انجام شد")} message={t("No server request was made.", "درخواستی به سرور ارسال نشد.")} dismissLabel={t("Dismiss saved message", "بستن پیام ذخیره")} onDismiss={() => setToast(false)} /> : <Button size="small" variant="quiet" onClick={() => setToast(true)}>{t("Show toast", "نمایش اعلان")}</Button>}</div>
          <div className="supporting-specimen"><code>error-boundary</code><EmptyState icon={<WarningIcon size={24} />} title={t("Module could not render", "ماژول نمایش داده نشد")} message={t("Other workspace sections remain available.", "بخش‌های دیگر فضای کار در دسترس‌اند.")} action={<Button size="small" variant="secondary">{t("Try again", "تلاش دوباره")}</Button>} /></div>
        </div>
      </section>

      <section className="component-showcase" id="component-catalog">
        <header><span className="kicker">06 · {t("Complete specification", "مشخصات کامل")}</span><h2>{t(`${componentSpecs.length} documented components`, `${componentSpecs.length} جزء مستند`)}</h2><p>{t("Open any component to inspect anatomy, variants, states, spacing, accessibility, RTL behavior, correct use, and misuse.", "هر جزء را باز کنید تا ساختار، گونه، حالت، فاصله، دسترس‌پذیری، رفتار RTL، کاربرد درست و سوءاستفاده را ببینید.")}</p></header>
        <div className="component-doc-grid">{componentSpecs.map((spec) => <DocumentationCard spec={spec} fa={fa} key={spec.key} />)}</div>
      </section>
    </div>
  );
}
