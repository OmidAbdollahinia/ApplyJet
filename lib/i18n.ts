export const locales = ["en", "fa"] as const;
export type Locale = (typeof locales)[number];

export const isLocale = (value: string): value is Locale => locales.includes(value as Locale);
export const direction = (locale: Locale) => (locale === "fa" ? "rtl" : "ltr");

const copy = {
  en: {
    brand: "Apply Jet",
    demoLabel: "Product-vision build · Source-backed catalog + illustrative workflows",
    nav: { product: "Product", journey: "How it works", funding: "Funding", resources: "Resources", about: "About" },
    hero: { eyebrow: "Academic applications, made navigable", title: "Make every application decision with evidence in view.", body: "Apply Jet turns your profile into a verified strategy and an organized path from discovery to decision—using AI for scale and people for consequential judgment.", primary: "Explore the demo", secondary: "Build my application plan" },
    journey: ["Readiness", "Discovery", "Eligibility", "Funding", "Application", "Decision"],
    systems: ["Strategy Engine", "Application Studio", "Application Manager", "Intelligence Layer"],
    trust: "No guaranteed admissions. No invented probabilities. Important recommendations show their evidence, uncertainty, and next action.",
    dashboard: { hello: "Good morning, Sara", subtitle: "Your next deadline is in 12 days. Three actions will keep the plan on track.", priorities: "Today’s priorities", decisions: "Decisions waiting", programs: "Recommended programs", documents: "Document readiness", assistant: "Ask Apply Jet · Demo assistant" },
  },
  fa: {
    brand: "اپلای جت",
    demoLabel: "نسخهٔ آزمایشی محصول · فهرست منبع‌دار + جریان‌های نمونه",
    nav: { product: "محصول", journey: "نحوهٔ کار", funding: "بورسیه", resources: "راهنماها", about: "دربارهٔ ما" },
    hero: { eyebrow: "مسیر اپلای، روشن و قابل مدیریت", title: "هر تصمیم اپلای را با شواهد پیشِ رو بگیرید.", body: "اپلای جت اطلاعات شما را به یک راهبرد قابل بررسی و مسیری منظم از جست‌وجو تا تصمیم نهایی تبدیل می‌کند؛ هوش مصنوعی برای مقیاس و انسان برای قضاوت‌های مهم.", primary: "دیدن نسخهٔ نمایشی", secondary: "ساخت برنامهٔ اپلای من" },
    journey: ["آمادگی", "جست‌وجو", "شرایط پذیرش", "بورسیه", "درخواست", "تصمیم"],
    systems: ["موتور راهبرد", "استودیوی اپلای", "مدیریت درخواست‌ها", "لایهٔ اطلاعات"],
    trust: "بدون وعدهٔ پذیرش و بدون احتمال‌سازی. توصیه‌های مهم همراه با شواهد، ابهام‌ها و اقدام بعدی نمایش داده می‌شوند.",
    dashboard: { hello: "صبح بخیر، سارا", subtitle: "مهلت بعدی ۱۲ روز دیگر است. سه اقدام برنامه را در مسیر نگه می‌دارد.", priorities: "اولویت‌های امروز", decisions: "تصمیم‌های منتظر", programs: "دوره‌های پیشنهادی", documents: "آمادگی مدارک", assistant: "از اپلای جت بپرسید · دستیار نمایشی" },
  },
} as const;

export const getCopy = (locale: Locale) => copy[locale];
