export type FeedbackTone = "neutral" | "current" | "verified" | "attention" | "risk" | "simulated";
export type FeedbackIcon = "profile" | "loading" | "evidence" | "search" | "saved" | "deadline" | "audit" | "funding" | "offer" | "reapplication" | "offline" | "error";

export const feedbackStateIds = [
  "first-visit",
  "onboarding-in-progress",
  "loading",
  "partial-data",
  "success",
  "saved",
  "no-results",
  "empty-collection",
  "missing-evidence",
  "ambiguous-eligibility",
  "deadline-risk",
  "completed-audit",
  "matched-scholarship",
  "offer-received",
  "reapplication",
  "offline-local-error",
  "unrecoverable-local-error",
] as const;

export type FeedbackStateId = (typeof feedbackStateIds)[number];

export type FeedbackStateDefinition = {
  id: FeedbackStateId;
  icon: FeedbackIcon;
  tone: FeedbackTone;
  title: readonly [string, string];
  body: readonly [string, string];
  primaryAction: readonly [string, string];
  secondaryAction?: readonly [string, string];
  demoLabel: readonly [string, string];
  preservesApplicantData?: boolean;
  technicalDetail?: string;
};

export const feedbackStates: readonly FeedbackStateDefinition[] = [
  { id: "first-visit", icon: "profile", tone: "current", title: ["Build your application workspace", "فضای اپلای خود را بسازید"], body: ["No profile exists in this browser yet. Add the first applicant input to create a local sample plan.", "هنوز پروفایلی در این مرورگر نیست. نخستین اطلاعات متقاضی را وارد کنید تا برنامهٔ نمونهٔ محلی ساخته شود."], primaryAction: ["Start profile", "ساخت پروفایل"], secondaryAction: ["View sample workspace", "دیدن فضای نمونه"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"] },
  { id: "onboarding-in-progress", icon: "profile", tone: "current", title: ["Profile draft is in progress", "پیش‌نویس پروفایل در حال تکمیل است"], body: ["Four of seven steps are saved in this browser. Resume with target countries and comparison priorities.", "چهار مرحله از هفت مرحله در این مرورگر ذخیره شده است. از کشورهای هدف و اولویت‌های مقایسه ادامه دهید."], primaryAction: ["Resume profile", "ادامهٔ پروفایل"], secondaryAction: ["Review saved inputs", "بازبینی اطلاعات ذخیره‌شده"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"], preservesApplicantData: true },
  { id: "loading", icon: "loading", tone: "neutral", title: ["Loading sample records", "در حال بارگذاری رکوردهای نمونه"], body: ["The workspace shell is ready. Illustrative records are being prepared in their final list geometry.", "پوستهٔ فضای کار آماده است. رکوردهای نمونه در ساختار نهایی فهرست آماده می‌شوند."], primaryAction: ["Wait for records", "منتظر رکوردها بمانید"], demoLabel: ["Demo analysis", "تحلیل نمایشی"] },
  { id: "partial-data", icon: "evidence", tone: "attention", title: ["Requires verification", "نیازمند بررسی"], body: ["Two source fields are unavailable, so verified records remain visible while affected recommendations stay provisional.", "دو فیلد منبع در دسترس نیست؛ رکوردهای تأییدشده دیده می‌شوند و توصیه‌های مرتبط موقت می‌مانند."], primaryAction: ["View affected evidence", "دیدن شواهد مرتبط"], secondaryAction: ["Continue with verified data", "ادامه با دادهٔ تأییدشده"], demoLabel: ["Sample recommendation", "توصیهٔ نمونه"] },
  { id: "success", icon: "audit", tone: "verified", title: ["Update completed", "به‌روزرسانی انجام شد"], body: ["The changed object now shows its durable local state. No external service or university received data.", "مورد تغییر‌یافته اکنون وضعیت محلی پایدار دارد. هیچ داده‌ای برای سرویس یا دانشگاهی ارسال نشده است."], primaryAction: ["View updated record", "دیدن رکورد به‌روز"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"], preservesApplicantData: true },
  { id: "saved", icon: "saved", tone: "verified", title: ["Program saved locally", "دوره به‌صورت محلی ذخیره شد"], body: ["The saved program is available in this browser and can be added to a comparison or portfolio.", "دورهٔ ذخیره‌شده در این مرورگر در دسترس است و می‌تواند به مقایسه یا سبد اضافه شود."], primaryAction: ["View saved programs", "دیدن دوره‌های ذخیره‌شده"], secondaryAction: ["Compare programs", "مقایسهٔ دوره‌ها"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"], preservesApplicantData: true },
  { id: "no-results", icon: "search", tone: "neutral", title: ["No programs match these filters", "دوره‌ای با این فیلترها پیدا نشد"], body: ["The current country, language, and funding filters exclude every sample record. Broaden one filter to continue.", "فیلترهای فعلی کشور، زبان و تأمین مالی همهٔ رکوردهای نمونه را کنار گذاشته‌اند. یک فیلتر را گسترده‌تر کنید."], primaryAction: ["Clear filters", "پاک‌کردن فیلترها"], secondaryAction: ["Edit target criteria", "ویرایش معیارهای هدف"], demoLabel: ["Demo analysis", "تحلیل نمایشی"] },
  { id: "empty-collection", icon: "saved", tone: "neutral", title: ["No saved programs yet", "هنوز دوره‌ای ذخیره نشده است"], body: ["This collection is empty because no sample program has been saved in this browser. Start with discovery.", "این مجموعه خالی است چون هنوز دورهٔ نمونه‌ای در این مرورگر ذخیره نشده. از جست‌وجوی دوره شروع کنید."], primaryAction: ["Find programs", "پیداکردن دوره‌ها"], secondaryAction: ["View sample portfolio", "دیدن سبد نمونه"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"] },
  { id: "missing-evidence", icon: "evidence", tone: "risk", title: ["Missing evidence blocks this review", "شواهد ناقص این بازبینی را متوقف کرده است"], body: ["The official Algorithms course description is absent. Add it before completing the illustrative eligibility review.", "شرح رسمی درس الگوریتم‌ها وجود ندارد. پیش از تکمیل بررسی نمونهٔ شرایط، آن را اضافه کنید."], primaryAction: ["Add course evidence", "افزودن مدرک درس"], secondaryAction: ["View requirement", "دیدن شرط"], demoLabel: ["Illustrative eligibility result", "نتیجهٔ نمونهٔ شرایط"] },
  { id: "ambiguous-eligibility", icon: "evidence", tone: "attention", title: ["Possible eligibility concern", "ابهام احتمالی در شرایط"], body: ["The official rule allows more than one interpretation. Compare the applicant input with the source before deciding.", "قاعدهٔ رسمی بیش از یک برداشت دارد. پیش از تصمیم، اطلاعات متقاضی را با منبع مقایسه کنید."], primaryAction: ["View evidence", "دیدن شواهد"], secondaryAction: ["Request human review", "درخواست بازبینی انسانی"], demoLabel: ["Illustrative eligibility result", "نتیجهٔ نمونهٔ شرایط"] },
  { id: "deadline-risk", icon: "deadline", tone: "risk", title: ["Two deadlines need action", "دو مهلت به اقدام نیاز دارند"], body: ["Applicant-controlled evidence is due before both sample deadlines. Resolve the shared dependency first.", "شواهد تحت کنترل متقاضی پیش از هر دو مهلت نمونه لازم است. ابتدا وابستگی مشترک را حل کنید."], primaryAction: ["View deadline plan", "دیدن برنامهٔ مهلت‌ها"], secondaryAction: ["Open shared task", "بازکردن وظیفهٔ مشترک"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"] },
  { id: "completed-audit", icon: "audit", tone: "verified", title: ["Demo audit completed", "بازبینی نمایشی کامل شد"], body: ["The local audit record is complete and settled. This does not submit an application or verify a live portal.", "رکورد بازبینی محلی کامل و ثبت شد. این کار درخواست را ارسال یا درگاه زنده‌ای را تأیید نمی‌کند."], primaryAction: ["View audit record", "دیدن رکورد بازبینی"], secondaryAction: ["Compare application state", "مقایسهٔ وضعیت درخواست"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"], preservesApplicantData: true },
  { id: "matched-scholarship", icon: "funding", tone: "verified", title: ["Sample funding rule matched", "قاعدهٔ نمونهٔ تأمین مالی تطبیق داشت"], body: ["Applicant inputs align with the shown rule, but award availability and official terms still require verification.", "اطلاعات متقاضی با قاعدهٔ نمایش‌داده‌شده هم‌خوان است؛ موجودی و شرایط رسمی کمک‌هزینه هنوز باید بررسی شود."], primaryAction: ["View funding evidence", "دیدن شواهد مالی"], secondaryAction: ["Save funding lead", "ذخیرهٔ فرصت مالی"], demoLabel: ["Sample recommendation", "توصیهٔ نمونه"] },
  { id: "offer-received", icon: "offer", tone: "verified", title: ["Sample offer added", "پذیرش نمونه اضافه شد"], body: ["Raw tuition, stipend, conditions, and decision date are ready for comparison with the applicant’s visible weights.", "شهریه، کمک‌هزینه، شرط‌ها و تاریخ تصمیم خام برای مقایسه با وزن‌های آشکار متقاضی آماده‌اند."], primaryAction: ["Compare offers", "مقایسهٔ پذیرش‌ها"], secondaryAction: ["View raw terms", "دیدن شرایط خام"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"], preservesApplicantData: true },
  { id: "reapplication", icon: "reapplication", tone: "current", title: ["Reapplication review is ready", "بازبینی اپلای مجدد آماده است"], body: ["Prior outcomes are organized as evidence, not blame. Review what changed before rebuilding the next portfolio.", "نتیجه‌های قبلی به‌عنوان شواهد مرتب شده‌اند، نه سرزنش. پیش از ساخت سبد بعدی، تغییرها را ببینید."], primaryAction: ["Review prior evidence", "بازبینی شواهد قبلی"], secondaryAction: ["Build next portfolio", "ساخت سبد بعدی"], demoLabel: ["Demo analysis", "تحلیل نمایشی"], preservesApplicantData: true },
  { id: "offline-local-error", icon: "offline", tone: "attention", title: ["Live source checks are unavailable", "بررسی زندهٔ منبع در دسترس نیست"], body: ["Applicant data and sample records are preserved locally. Reconnect before relying on source freshness.", "اطلاعات متقاضی و رکوردهای نمونه به‌صورت محلی حفظ شده‌اند. پیش از اتکا به تازگی منبع، دوباره متصل شوید."], primaryAction: ["Retry source check", "تلاش دوباره برای منبع"], secondaryAction: ["Continue with local records", "ادامه با رکوردهای محلی"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"], preservesApplicantData: true, technicalDetail: "DEMO_SOURCE_UNAVAILABLE · no network request is issued by this product-vision artifact" },
  { id: "unrecoverable-local-error", icon: "error", tone: "risk", title: ["The local demo state could not be read", "وضعیت محلی نسخهٔ نمایشی خوانده نشد"], body: ["Applicant-entered data is not changed. Restart this module to rebuild only its illustrative local state.", "اطلاعات واردشدهٔ متقاضی تغییر نکرده است. این بخش را بازنشانی کنید تا فقط وضعیت محلی نمونه دوباره ساخته شود."], primaryAction: ["Restart demo module", "بازنشانی بخش نمایشی"], secondaryAction: ["View technical details", "دیدن جزئیات فنی"], demoLabel: ["Simulated workflow", "جریان شبیه‌سازی‌شده"], preservesApplicantData: true, technicalDetail: "DEMO_STATE_PARSE_ERROR · scoped module recovery available" },
];

export const dataBearingModules = [
  { id: "profile-readiness", label: ["Profile & readiness", "پروفایل و آمادگی"] },
  { id: "discovery-eligibility", label: ["Discovery & eligibility", "جست‌وجو و شرایط"] },
  { id: "funding-portfolio", label: ["Funding & portfolio", "تأمین مالی و سبد"] },
  { id: "evidence-studio", label: ["Evidence vault & studio", "گنجینهٔ شواهد و استودیو"] },
  { id: "applications-audit", label: ["Applications & final audit", "درخواست‌ها و بازبینی نهایی"] },
  { id: "offers-reapplication", label: ["Offers & reapplication", "پذیرش‌ها و اپلای مجدد"] },
].map((module) => ({ ...module, states: [...feedbackStateIds] }));

export function feedbackState(id: FeedbackStateId) {
  const state = feedbackStates.find((item) => item.id === id);
  if (!state) throw new Error(`Unknown feedback state: ${id}`);
  return state;
}
