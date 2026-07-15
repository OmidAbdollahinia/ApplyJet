import type { CSSProperties } from "react";
import type { Locale } from "@/lib/i18n";
import {
  ApplicationManagerIcon,
  ApplicationStudioIcon,
  BrandMarkCobalt,
  BrandMarkMonochrome,
  BrandMarkReversed,
  BrandMarkTile,
  DocumentVaultIcon,
  EligibilityIcon,
  EvidenceIcon,
  FutureIcon,
  HumanReviewIcon,
  IntelligenceLayerIcon,
  ProvenanceIcon,
  StrategyEngineIcon,
  VerifiedIcon,
  WarningIcon,
  signatureIconCatalog,
  statusIconCatalog,
  utilityIconCatalog,
} from "./icons";
import { PublicShell } from "./public-shell";
import { ComponentLibraryDocumentation } from "./component-library-docs";
import { DataVisualizationSystem } from "./data-visualization-system";
import { StateFeedbackSystem } from "./state-feedback-system";

const vision = [
  [
    "Strategy Engine",
    "Unclear program choices",
    "Canonical profile",
    "Verified strategy and portfolio",
    "Search, extraction, comparison",
    "Ambiguous eligibility",
    "High",
  ],
  [
    "Application Studio",
    "Fragmented evidence and drafts",
    "Evidence vault",
    "Consistent application package",
    "Classification, drafting support, checks",
    "Authenticity and final review",
    "High",
  ],
  [
    "Application Manager",
    "Deadlines and dependencies drift",
    "Programs and task state",
    "Prioritized execution plan",
    "Reminders and conflict detection",
    "Consequential submission audit",
    "Medium",
  ],
  [
    "Intelligence Layer",
    "Rules are scattered and changing",
    "Sources, rules, corrections",
    "Evidence-backed interpretation",
    "Extraction and change detection",
    "Policy and edge-case validation",
    "Very high",
  ],
] as const;
export function Vision({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  return (
    <PublicShell locale={locale}>
      <main id="main">
        <section className="page-hero">
          <div className="shell">
            <div className="notice">
              {fa
                ? "این صفحه مرجع چشم‌انداز محصول است، نه نقشهٔ راه متعهدشده."
                : "This page is a product vision reference, not a committed roadmap."}
            </div>
            <div className="kicker" style={{ marginTop: 24 }}>
              {fa ? "حالت بنیان‌گذاران" : "Founder vision mode"}
            </div>
            <h1>
              {fa
                ? "از تجربهٔ نمایشی تا سامانهٔ واقعی"
                : "From visible product to real operating system"}
            </h1>
            <p className="lead">
              {fa
                ? "این نقشه نشان می‌دهد هر تجربهٔ کاربر به چه داده، نقش هوش مصنوعی، قضاوت انسانی و اعتبارسنجی نیاز دارد."
                : "This map shows the data, possible AI role, human judgment, and validation behind each visible experience."}
            </p>
          </div>
        </section>
        <section className="section">
          <div className="shell">
            <div className="section-head">
              <div>
                <div className="kicker">
                  {fa ? "چهار سامانه" : "Four product systems"}
                </div>
                <h2>
                  {fa
                    ? "نمایش محصول با تعهد ساخت برابر نیست"
                    : "Showing a product possibility is not a build commitment"}
                </h2>
              </div>
            </div>
            <div className="prose-grid">
              {vision.map((v, i) => (
                <article className="card" key={v[0]}>
                  <div className="card-icon">
                    {i === 0 ? <StrategyEngineIcon /> : i === 1 ? <ApplicationStudioIcon /> : i === 2 ? <ApplicationManagerIcon /> : <IntelligenceLayerIcon />}
                  </div>
                  <span className={`status ${i === 3 ? "warn" : ""}`}>
                    {v[6]} {fa ? "ریسک" : "risk"}
                  </span>
                  <h3>{v[0]}</h3>
                  <p>
                    <strong>{fa ? "مسئلهٔ کاربر:" : "User problem:"}</strong>{" "}
                    {v[1]}
                  </p>
                  <p>
                    <strong>{fa ? "ورودی:" : "Input:"}</strong> {v[2]}
                  </p>
                  <p>
                    <strong>{fa ? "خروجی:" : "Output:"}</strong> {v[3]}
                  </p>
                  <p>
                    <IntelligenceLayerIcon size={16} /> {v[4]}
                  </p>
                  <p>
                    <HumanReviewIcon size={16} /> {v[5]}
                  </p>
                  <small>
                    {fa
                      ? "وضعیت: تجربهٔ نمونه؛ نیازمند اعتبارسنجی"
                      : "Status: illustrative experience; validation required"}
                  </small>
                </article>
              ))}
            </div>
          </div>
        </section>
        <section className="section tint">
          <div className="shell proof">
            <div>
              <div className="kicker">
                {fa ? "مرز نسخهٔ نمایشی" : "Demo boundary"}
              </div>
              <h2>{fa ? "چه چیزهایی واقعی نیستند؟" : "What is mocked?"}</h2>
            </div>
            <div className="recommendation">
              {[
                [
                  IntelligenceLayerIcon,
                  fa ? "داده‌ها و منابع برنامه‌ها" : "Program data and sources",
                ],
                [
                  EvidenceIcon,
                  fa
                    ? "تحلیل و پاسخ دستیار"
                    : "Analysis and assistant responses",
                ],
                [
                  HumanReviewIcon,
                  fa ? "وضعیت بازبینی انسانی" : "Human review states",
                ],
                [
                  EligibilityIcon,
                  fa
                    ? "تفسیر قواعد و خط‌مشی"
                    : "Rule and policy interpretation",
                ],
              ].map(([Icon, x]) => (
                <div className="evidence-row" key={String(x)}>
                  <Icon />
                  <span>{x as string}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="section">
          <div className="shell">
            <div className="section-head">
              <div>
                <div className="kicker">
                  {fa ? "توالی احتمالی یادگیری" : "Possible learning sequence"}
                </div>
                <h2>
                  {fa
                    ? "تمرکز راهبردی با حفظ چشم‌انداز کامل"
                    : "Strategic focus without losing the complete vision"}
                </h2>
              </div>
            </div>
            <div className="journey">
              {[
                "Profile",
                "Readiness",
                "Discovery",
                "Eligibility",
                "Funding",
                "Assembly",
              ].map((x, i) => (
                <div className="journey-step" key={x}>
                  <div className="dot">{i + 1}</div>
                  {x}
                </div>
              ))}
            </div>
            <p className="notice" style={{ marginTop: 36 }}>
              {fa
                ? "این توالی پیشنهادی برای یادگیری است. انتخاب MVP، کشور نخست و مرز خدمات انسانی هنوز تصمیم‌گیری نشده‌اند."
                : "This is a proposed learning sequence. MVP, first launch country, and human-service boundaries remain undecided."}
            </p>
          </div>
        </section>
      </main>
    </PublicShell>
  );
}

export function DesignSystem({ locale }: { locale: Locale }) {
  const fa = locale === "fa";
  const colors = [
    ["midnight-950", "#061426"],
    ["midnight-900", "#0A1F38"],
    ["midnight-800", "#123052"],
    ["cobalt-700", "#2448D8"],
    ["cobalt-600", "#2D5BFF"],
    ["cobalt-100", "#E8EEFF"],
    ["mint-600", "#0E9F83"],
    ["mint-400", "#35D2B1"],
    ["mint-100", "#E5F8F3"],
    ["amber-600", "#A96408"],
    ["amber-400", "#F0A43C"],
    ["amber-100", "#FFF3DD"],
    ["coral-600", "#C94C45"],
    ["coral-400", "#E9685D"],
    ["coral-100", "#FDE9E7"],
    ["lavender-500", "#8F7CF6"],
    ["lavender-100", "#F0EDFF"],
    ["ink-950", "#0B1F35"],
    ["ink-700", "#334A62"],
    ["ink-500", "#62758B"],
    ["canvas", "#F5F7FA"],
    ["surface", "#FFFFFF"],
    ["line", "#DDE5EE"],
    ["line-strong", "#C6D1DE"],
  ] as const;
  const typeSpecimens = [
    ["display-xl · 72/0.98", "display-xl", fa ? "تصمیم روشن، مسیر مطمئن" : "Evidence for every decision"],
    ["display-lg · 60/1.02", "display-lg", fa ? "از جست‌وجو تا انتخاب" : "From discovery to decision"],
    ["heading-1 · 48/1.08", "heading-1", fa ? "برنامهٔ اپلای قابل بررسی" : "A reviewable application plan"],
    ["heading-2 · 36/1.12", "heading-2", fa ? "شواهد و اقدام بعدی" : "Evidence and next action"],
    ["heading-3 · 24/1.22", "heading-3", fa ? "وضعیت بررسی" : "Verification status"],
    ["body-lg · 18/1.65", "body-lg", fa ? "هر توصیه باید ورودی متقاضی، منبع یا قاعده، عدم‌قطعیت، نیاز به بررسی و اقدام بعدی را روشن کند." : "Every recommendation should expose the applicant input, source or rule, uncertainty, verification need, and next action."],
    ["body-md · 16/1.6", "body-md", fa ? "متن رابط برای خواندن آرام و تصمیم‌گیری دقیق تنظیم شده است." : "Interface copy is tuned for calm reading and precise decisions."],
    ["metadata · 12/1.4", "metadata", "AJ-101 · 18 JUN 2026 · SOURCE REVIEWED"],
    ["metric-xl · 40/1", "metric-xl", "72%"],
  ] as const;
  return (
    <PublicShell locale={locale}>
      <main id="main">
        <section className="page-hero">
          <div className="shell">
            <div className="kicker">
              {fa ? "مرجع رابط کاربری" : "Interface reference"}
            </div>
            <h1>{fa ? "سیستم طراحی اپلای جت" : "Apply Jet design system"}</h1>
            <p className="lead">
              {fa
                ? "یک زبان بصری دقیق، آرام و قابل دسترس برای تصمیم‌های پیچیده."
                : "A precise, calm, accessible visual language for complex decisions."}
            </p>
          </div>
        </section>
        <section className="section">
          <div className="shell foundation-stack">
            <section className="foundation-section" aria-labelledby="color-tokens">
              <header>
                <div className="kicker">{fa ? "معنای ثابت" : "Stable meaning"}</div>
                <h2 id="color-tokens">{fa ? "توکن‌های رنگ" : "Color tokens"}</h2>
                <p className="lead">
                  {fa
                    ? "کبالت برای اقدام، سبز نعنایی برای پیشرفت تأییدشده، کهربایی برای ابهام، مرجانی برای ریسک و بنفش برای قابلیت‌های آینده است."
                    : "Cobalt marks action, mint verified progress, amber uncertainty, coral material risk, and lavender future capability."}
                </p>
              </header>
              <div className="token-grid">
              {colors.map(([n, c]) => (
                <div className="color-token" key={n}>
                  <div className="color-token-swatch" style={{ "--token-color": c } as CSSProperties} />
                  <strong className="title-md">{n}</strong>
                  <code>{c}</code>
                </div>
              ))}
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="type-scale">
              <header>
                <div className="kicker">{fa ? "اعتبار برابر دو زبان" : "Equal script authority"}</div>
                <h2 id="type-scale">{fa ? "نقش‌های تایپوگرافی" : "Typography roles"}</h2>
                <p className="lead">
                  {fa
                    ? "Vazirmatn برای فارسی با فاصله‌گذاری عادی و ارتفاع خط بیشتر؛ Geist Sans برای انگلیسی و Geist Mono برای شناسه‌ها و داده‌ها."
                    : "Geist Sans carries English, Vazirmatn gives Persian native proportions, and Geist Mono handles source IDs and compact data."}
                </p>
              </header>
              <div>
                {typeSpecimens.map(([token, role, copy]) => (
                  <div className="type-specimen" key={token}>
                    <span>{token}</span>
                    <span className={role}>{copy}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="foundation-surfaces">
              <header>
                <div className="kicker">{fa ? "عمق هدفمند" : "Purposeful depth"}</div>
                <h2 id="foundation-surfaces">{fa ? "سطوح، خط‌ها و سایه‌ها" : "Surfaces, borders, and shadows"}</h2>
              </header>
              <div className="surface-specimens">
                <div className="surface-specimen">
                  <strong className="title-md">{fa ? "بدون سایه" : "No shadow"}</strong>
                  <p className="body-sm">{fa ? "برای گروه‌بندی عادی اطلاعات" : "Routine information grouping"}</p>
                </div>
                <div className="surface-specimen level-1">
                  <strong className="title-md">Level 1</strong>
                  <p className="body-sm">{fa ? "سطح تعاملی محصول" : "Interactive product surface"}</p>
                </div>
                <div className="surface-specimen level-2">
                  <strong className="title-md">Level 2</strong>
                  <p className="body-sm">{fa ? "ترکیب شناور عمومی" : "Public floating composition"}</p>
                </div>
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="controls">
              <header>
                <div className="kicker">{fa ? "رابط دقیق" : "Quiet precision"}</div>
                <h2 id="controls">{fa ? "کنترل‌ها و وضعیت‌ها" : "Controls and status"}</h2>
              </header>
              <div className="foundation-actions">
                <span className="btn primary">{fa ? "اقدام اصلی" : "Primary action"}</span>
                <span className="btn secondary">{fa ? "اقدام دوم" : "Secondary action"}</span>
                <span className="btn secondary selected">{fa ? "کنترل انتخاب‌شده" : "Selected control"}</span>
                <span className="btn ghost">{fa ? "اقدام آرام" : "Quiet action"}</span>
              </div>
              <div className="foundation-actions">
                <span className="status"><VerifiedIcon size={16} />{fa ? "تأییدشده" : "Verified"}</span>
                <span className="status warn"><WarningIcon size={16} />{fa ? "نیازمند بررسی" : "Needs review"}</span>
                <span className="status danger"><WarningIcon size={16} />{fa ? "ریسک مهم" : "Material risk"}</span>
                <span className="status future"><FutureIcon size={16} />{fa ? "آینده و اکتشافی" : "Future / exploratory"}</span>
              </div>
              <div className="prose-grid">
                <label className="field">
                  <span>{fa ? "رشتهٔ هدف" : "Target discipline"}</span>
                  <input className="control" placeholder={fa ? "مثلاً علوم داده" : "e.g. Data Science"} />
                </label>
                <label className="field">
                  <span>{fa ? "کشور" : "Country"}</span>
                  <select className="control" defaultValue="Italy">
                    <option>Italy</option>
                    <option>Germany</option>
                  </select>
                </label>
                <label className="checkbox-field">
                  <input type="checkbox" />
                  <span>{fa ? "فقط فرصت‌های دارای حمایت مالی" : "Funding-supported opportunities only"}</span>
                </label>
              </div>
              <div className="prose-grid">
                <div className="notice"><EvidenceIcon size={18} />{fa ? "تحلیل نمونه؛ پیش از اقدام، منبع و تاریخ بازبینی را بررسی کنید." : "Illustrative analysis—check the source and review date before acting."}</div>
                <div className="card state-card"><FutureIcon /><div><h3>{fa ? "هنوز دوره‌ای ذخیره نشده" : "No saved programs yet"}</h3><p>{fa ? "جست‌وجو را با کشور و رشته شروع کنید." : "Begin with country and discipline."}</p></div></div>
                <div className="card state-card"><DocumentVaultIcon /><div><h3>{fa ? "در حال بررسی شواهد" : "Reviewing evidence"}</h3><p>{fa ? "این حالت باید همراه با توضیح روشن باشد." : "This state always includes a clear explanation."}</p></div></div>
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="rtl-example">
              <header>
                <div className="kicker">RTL</div>
                <h2 id="rtl-example">{fa ? "نمونهٔ بومی فارسی" : "Native Persian example"}</h2>
              </header>
              <div className="card rtl-specimen" dir="rtl">
                <div>
                  <span className="status warn">نیازمند بررسی</span>
                  <h3>توصیهٔ توضیح‌پذیر</h3>
                  <p>شرط معدل با اطلاعات فعلی متقاضی تطبیق داده شده، اما منبع دانشگاه باید دوباره بررسی شود.</p>
                  <p className="metadata"><bdi>AJ-SRC-204</bdi> · بازبینی ۲۴ خرداد ۱۴۰۵</p>
                </div>
                <span className="btn primary">نمایش شواهد</span>
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="icon-system">
              <header>
                <div className="kicker">{fa ? "مسیر و شواهد" : "Route and evidence"}</div>
                <h2 id="icon-system">{fa ? "سیستم آیکن اختصاصی" : "Bespoke icon system"}</h2>
                <p className="lead">
                  {fa
                    ? "همهٔ آیکن‌ها روی شبکهٔ ۲۴×۲۴، با خط ۱٫۷۵ پیکسل، گوشه‌های گرد و رنگ currentColor ساخته شده‌اند."
                    : "Every icon uses a 24×24 construction grid, 1.75px standard stroke, rounded geometry, and currentColor."}
                </p>
              </header>
              <div className="icon-construction">
                <div className="icon-grid-canvas" aria-label={fa ? "شبکهٔ ساخت آیکن" : "Icon construction grid"}>
                  <StrategyEngineIcon size={96} />
                </div>
                <div>
                  <h3 className="heading-3">{fa ? "الگوی حرکت کنترل‌شده" : "Controlled forward route"}</h3>
                  <p className="body-md">
                    {fa
                      ? "دو نقطهٔ شواهد در مسیر، حرکت رو به جلو را به منبع و بررسی متصل می‌کنند. این موتیف فقط در مفاهیم امضادار استفاده می‌شود."
                      : "Two evidence points anchor forward movement to sources and verification. The motif appears only in signature concepts."}
                  </p>
                </div>
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="brand-variants">
              <header><h2 id="brand-variants">{fa ? "گونه‌های نشان" : "Brand mark variants"}</h2></header>
              <div className="brand-variant-grid">
                <div className="brand-variant"><BrandMarkMonochrome size={48} /><span>monochrome</span></div>
                <div className="brand-variant"><BrandMarkCobalt size={48} /><span>cobalt</span></div>
                <div className="brand-variant brand-variant-dark"><BrandMarkReversed size={48} /><span>reversed-white</span></div>
                <div className="brand-variant brand-variant-tile"><BrandMarkTile size={48} /><span>app-tile</span></div>
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="signature-icons">
              <header><h2 id="signature-icons">{fa ? "آیکن‌های امضادار" : "Signature icons"}</h2></header>
              <div className="icon-catalog">
                {signatureIconCatalog.map(({ name, Icon }) => (
                  <div className="icon-catalog-item" key={name}><Icon size={24} /><code>{name}</code></div>
                ))}
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="status-icons">
              <header><h2 id="status-icons">{fa ? "آیکن‌های وضعیت" : "Status icons"}</h2></header>
              <div className="icon-catalog">
                {statusIconCatalog.map(({ name, Icon }) => (
                  <div className="icon-catalog-item" key={name}><Icon size={16} /><code>{name}</code></div>
                ))}
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="utility-icons">
              <header><h2 id="utility-icons">{fa ? "آیکن‌های کاربردی" : "Utility icons"}</h2></header>
              <div className="icon-catalog">
                {utilityIconCatalog.map(({ name, Icon }) => (
                  <div className="icon-catalog-item" key={name}><Icon size={16} /><code>{name}</code></div>
                ))}
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="icon-tests">
              <header><h2 id="icon-tests">{fa ? "اندازه، حالت و جهت" : "Size, state, and direction"}</h2></header>
              <div className="icon-test-grid">
                {[16, 20, 24, 32].map((size) => (
                  <div className="icon-size-test" key={size}><EvidenceIcon size={size} /><code>{size}px</code></div>
                ))}
                <div className="icon-state-test"><VerifiedIcon /><span>{fa ? "روشن" : "Light"}</span></div>
                <div className="icon-state-test icon-state-dark"><ProvenanceIcon /><span>{fa ? "تیره" : "Dark"}</span></div>
                <div className="icon-state-test icon-state-selected"><StrategyEngineIcon /><span>{fa ? "انتخاب‌شده" : "Selected"}</span></div>
                <div className="icon-state-test icon-state-disabled"><DocumentVaultIcon /><span>{fa ? "غیرفعال" : "Disabled"}</span></div>
                <div className="icon-state-test" dir="rtl"><ProvenanceIcon /><span>RTL · neutral</span></div>
              </div>
            </section>

            <section className="foundation-section" aria-labelledby="icon-usage">
              <header><h2 id="icon-usage">{fa ? "کاربرد درست و نادرست" : "Correct and incorrect usage"}</h2></header>
              <div className="icon-usage-grid">
                <div className="icon-usage correct"><VerifiedIcon /><div><strong>{fa ? "درست" : "Correct"}</strong><p>{fa ? "آیکن وضعیت همراه با برچسب روشن." : "A state icon paired with an explicit label."}</p></div></div>
                <div className="icon-usage incorrect"><StrategyEngineIcon /><div><strong>{fa ? "نادرست" : "Incorrect"}</strong><p>{fa ? "افزودن آیکن تزئینی کنار متنی که خودش روشن است." : "Adding a decorative icon beside already-clear copy."}</p></div></div>
              </div>
            </section>

            <ComponentLibraryDocumentation locale={locale} />
            <DataVisualizationSystem locale={locale} />
            <StateFeedbackSystem locale={locale} />
          </div>
        </section>
      </main>
    </PublicShell>
  );
}
