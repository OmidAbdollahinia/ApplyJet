import type { Locale } from "./i18n";

export type PublicPageFamily = "product" | "audience" | "guide" | "trust" | "resources";

type Entry = {
  family: PublicPageFamily;
  title: [string, string];
  description: [string, string];
};

export const publicContent: Record<string, Entry> = {
  "how-it-works": { family: "product", title: ["How the application journey works", "مسیر اپلای چگونه پیش می‌رود"], description: ["A connected route from verified profile to applicant-controlled decision.", "مسیری متصل از پروفایل قابل بررسی تا تصمیمی در کنترل متقاضی."] },
  product: { family: "product", title: ["One connected application system", "یک سامانهٔ یکپارچه برای اپلای"], description: ["Four product systems connected by shared evidence, rules, and applicant state.", "چهار سامانهٔ محصول با شواهد، قواعد و وضعیت مشترک متقاضی."] },
  "strategy-engine": { family: "product", title: ["Turn a profile into a defensible strategy", "پروفایل را به راهبردی قابل دفاع تبدیل کنید"], description: ["Build a balanced program and funding strategy without confusing fit with formal eligibility.", "سبد دوره و تأمین مالی را بسازید، بدون آنکه تناسب با شرایط رسمی اشتباه شود."] },
  "application-studio": { family: "product", title: ["Build every application from verified evidence", "هر درخواست را بر پایهٔ شواهد بسازید"], description: ["Coordinate documents and narrative while keeping authorship and evidence visible.", "مدارک و روایت را هماهنگ کنید و اصالت نویسندگی و شواهد را نمایان نگه دارید."] },
  "application-manager": { family: "product", title: ["Keep deadlines, people, and dependencies aligned", "مهلت‌ها، افراد و وابستگی‌ها را هماهنگ نگه دارید"], description: ["Turn a complex application portfolio into a prioritized, auditable execution plan.", "سبد پیچیدهٔ درخواست‌ها را به برنامه‌ای اولویت‌بندی‌شده و قابل بازبینی تبدیل کنید."] },
  funding: { family: "product", title: ["Make funding part of the strategy from day one", "از روز اول، تأمین مالی را بخشی از راهبرد بدانید"], description: ["Bring award rules, costs, obligations, and payment constraints into program decisions.", "قواعد کمک‌هزینه، هزینه‌ها، تعهدها و محدودیت‌های پرداخت را وارد تصمیم دوره کنید."] },
  masters: { family: "audience", title: ["A clearer Master’s application strategy", "راهبردی روشن‌تر برای اپلای ارشد"], description: ["Balance program fit, eligibility, funding, and document readiness across a realistic portfolio.", "تناسب، شرایط رسمی، تأمین مالی و آمادگی مدارک را در یک سبد واقع‌بینانه متوازن کنید."] },
  phd: { family: "audience", title: ["Research fit before generic outreach", "پیش از مکاتبه، تناسب پژوهشی را بسنجید"], description: ["Connect research direction, supervisor evidence, proposal work, and funding context.", "مسیر پژوهش، شواهد استاد، پروپوزال و زمینهٔ تأمین مالی را به هم متصل کنید."] },
  bachelors: { family: "audience", title: ["A shared plan for applicants and families", "برنامه‌ای مشترک برای متقاضی و خانواده"], description: ["Make requirements, costs, responsibilities, and decisions legible to everyone involved.", "شرایط، هزینه‌ها، مسئولیت‌ها و تصمیم‌ها را برای همهٔ افراد درگیر روشن کنید."] },
  "iranian-applicants": { family: "audience", title: ["A serious workflow for Iranian applicants", "مسیر واقعی و دقیق برای متقاضیان ایرانی"], description: ["Plan around documents, translations, reliable information, funding, payment constraints, and hidden operational work.", "مدارک، ترجمه‌ها، اطلاعات قابل اتکا، تأمین مالی، محدودیت پرداخت و کار اجرایی پنهان را در برنامه ببینید."] },
  about: { family: "trust", title: ["Built around better decisions, not empty promises", "برای تصمیم‌های بهتر، نه وعده‌های توخالی"], description: ["The product principles and boundaries behind Apply Jet’s product-vision demo.", "اصول و مرزهای پشت نسخهٔ نمایشی چشم‌انداز محصول اپلای جت."] },
  "responsible-ai": { family: "trust", title: ["Responsible AI and applicant integrity", "هوش مصنوعی مسئولانه و اصالت متقاضی"], description: ["How evidence visibility, applicant control, and authorship integrity shape the product.", "اینکه شواهد نمایان، کنترل متقاضی و اصالت نویسندگی چگونه محصول را شکل می‌دهند."] },
  privacy: { family: "trust", title: ["Privacy principles for a future product", "اصول حریم خصوصی محصول آینده"], description: ["Demo-status privacy boundaries and principles for future product validation.", "مرزهای حریم خصوصی نسخهٔ نمایشی و اصول لازم برای اعتبارسنجی محصول آینده."] },
  terms: { family: "trust", title: ["Terms for the product-vision demo", "شرایط استفاده از نسخهٔ نمایشی چشم‌انداز محصول"], description: ["Clear boundaries for illustrative data, non-advice, and applicant responsibility.", "مرزهای روشن دادهٔ نمونه، نبود مشاوره و مسئولیت متقاضی."] },
  contact: { family: "trust", title: ["Contact Apply Jet", "تماس با اپلای جت"], description: ["A transparent contact path for product feedback and demo questions.", "مسیر تماس روشن برای بازخورد محصول و پرسش‌های نسخهٔ نمایشی."] },
  resources: { family: "resources", title: ["Application knowledge, organized around decisions", "دانش اپلای، منظم بر اساس تصمیم‌ها"], description: ["Find country, program, funding, document, writing, and PhD guidance by decision topic.", "راهنمای کشور، دوره، تأمین مالی، مدارک، نوشتن و دکتری را بر اساس موضوع تصمیم پیدا کنید."] },
  "program-guides": { family: "resources", title: ["Program guides", "راهنمای دوره‌ها"], description: ["Structured guidance for evaluating program fit and formal requirements.", "راهنمای ساختاریافته برای سنجش تناسب دوره و شرایط رسمی."] },
  "scholarship-guides": { family: "resources", title: ["Funding guides", "راهنمای تأمین مالی"], description: ["Decision-first guidance for awards, obligations, dates, and verification.", "راهنمای تصمیم‌محور کمک‌هزینه، تعهدها، تاریخ‌ها و بررسی."] },
  "country-guides": { family: "resources", title: ["Country guides", "راهنمای کشورها"], description: ["Compare application structures and verification needs without flattening country differences.", "ساختار درخواست و نیازهای بررسی را بدون ساده‌سازی تفاوت کشورها مقایسه کنید."] },
  "guides/study-in-italy": { family: "guide", title: ["Study in Italy: a decision-first guide", "تحصیل در ایتالیا: راهنمای تصمیم‌محور"], description: ["A structured way to examine program fit, formal requirements, cost, funding, and verification in Italy.", "روشی ساختاریافته برای بررسی تناسب، شرایط رسمی، هزینه، تأمین مالی و راستی‌آزمایی در ایتالیا."] },
  "guides/study-in-germany": { family: "guide", title: ["Study in Germany: requirements, cost, and fit", "تحصیل در آلمان: شرایط، هزینه و تناسب"], description: ["Organize requirements, costs, and program evidence before deciding where to apply.", "پیش از تصمیم اپلای، شرایط، هزینه‌ها و شواهد دوره را منظم کنید."] },
  "guides/italian-university-applications": { family: "guide", title: ["Italian university application guide", "راهنمای اپلای دانشگاه‌های ایتالیا"], description: ["Trace the steps, documents, and verification points in an illustrative Italian application workflow.", "مراحل، مدارک و نقاط بررسی در یک جریان نمونهٔ درخواست دانشگاه ایتالیا."] },
  "guides/italy-scholarships": { family: "guide", title: ["Funding in Italy for international students", "تأمین مالی تحصیل در ایتالیا"], description: ["Examine illustrative award rules, obligations, dates, and payment constraints.", "قواعد نمونهٔ کمک‌هزینه، تعهدها، تاریخ‌ها و محدودیت پرداخت را بررسی کنید."] },
  "guides/phd-supervisor-outreach": { family: "guide", title: ["PhD supervisor outreach guide", "راهنمای مکاتبه با استاد برای دکتری"], description: ["Build evidence-led outreach around research fit rather than generic volume.", "مکاتبه را بر تناسب پژوهشی و شواهد بنا کنید، نه تعداد پیام."] },
  "guides/academic-document-checklist": { family: "guide", title: ["Academic document checklist", "چک‌لیست مدارک تحصیلی"], description: ["Organize document state, translation, verification, and dependencies.", "وضعیت مدرک، ترجمه، راستی‌آزمایی و وابستگی‌ها را منظم کنید."] },
  "guides/statement-of-purpose": { family: "guide", title: ["Statement of purpose guide", "راهنمای نوشتن انگیزه‌نامه"], description: ["Connect an authentic narrative to applicant evidence and program context.", "روایتی اصیل را به شواهد متقاضی و زمینهٔ دوره متصل کنید."] },
  "guides/fully-funded-masters": { family: "guide", title: ["Fully funded Master’s opportunities", "فرصت‌های تأمین مالی کامل برای ارشد"], description: ["Evaluate funding claims through rules, obligations, dates, and verification.", "ادعاهای تأمین مالی را با قواعد، تعهدها، تاریخ‌ها و بررسی ارزیابی کنید."] },
};

export function getPublicPageContent(locale: Locale, slug: string) {
  const entry = publicContent[slug] ?? publicContent.product;
  const index = locale === "fa" ? 1 : 0;
  return {
    family: entry.family,
    title: entry.title[index],
    description: entry.description[index],
  };
}
