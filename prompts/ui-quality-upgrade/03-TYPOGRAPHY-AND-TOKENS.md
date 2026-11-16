# Step 03 — Typography, Spacing, and Tokens

```text
Upgrade Apply Jet’s visual foundation to premium editorial quality, using docs/UI_VISUAL_AUDIT.md as evidence.

Implement the following visual blueprint exactly. Do not substitute a different aesthetic direction unless a technical limitation makes a token impossible; document any necessary deviation.

Brand principle: Apply Jet uses cinematic depth on public storytelling surfaces and quiet precision inside the product. Dark surfaces introduce the promise. Light surfaces support reading and decisions. Cobalt means primary action or current position, mint means verified progress, amber means uncertainty or attention, coral means material risk, and lavender means future or exploratory capability.

Color tokens:
- midnight-950: #061426
- midnight-900: #0A1F38
- midnight-800: #123052
- cobalt-700: #2448D8
- cobalt-600: #2D5BFF
- cobalt-100: #E8EEFF
- mint-600: #0E9F83
- mint-400: #35D2B1
- mint-100: #E5F8F3
- amber-600: #A96408
- amber-400: #F0A43C
- amber-100: #FFF3DD
- coral-600: #C94C45
- coral-400: #E9685D
- coral-100: #FDE9E7
- lavender-500: #8F7CF6
- lavender-100: #F0EDFF
- ink-950: #0B1F35
- ink-700: #334A62
- ink-500: #62758B
- ink-400: #8392A5
- canvas: #F5F7FA
- surface: #FFFFFF
- surface-raised: #FBFCFE
- line: #DDE5EE
- line-strong: #C6D1DE

Use alpha tokens for dark surfaces rather than inventing more colors:
- dark text primary: rgba(255,255,255,.96)
- dark text secondary: rgba(230,239,249,.76)
- dark line: rgba(255,255,255,.14)
- dark raised surface: rgba(255,255,255,.07)

Typography:
- English family: Geist Sans.
- Persian family: Vazirmatn.
- Code, source IDs, dates, and compact numeric metadata: Geist Mono.
- Load only weights 400, 500, 600, and 700.
- Use weight 700 only for major headings and critical numeric emphasis.
- Body copy uses weight 400. Interface labels use 500 or 600.

Desktop type roles:
- display-xl: 72px/0.98, weight 600, letter-spacing -0.055em; maximum 12 words.
- display-lg: 60px/1.02, weight 600, letter-spacing -0.045em.
- heading-1: 48px/1.08, weight 600, letter-spacing -0.035em.
- heading-2: 36px/1.12, weight 600, letter-spacing -0.03em.
- heading-3: 24px/1.22, weight 600, letter-spacing -0.018em.
- title-lg: 20px/1.3, weight 600.
- title-md: 16px/1.4, weight 600.
- body-lg: 18px/1.65, weight 400; maximum line length 65 characters.
- body-md: 16px/1.6, weight 400.
- body-sm: 14px/1.55, weight 400.
- label: 13px/1.35, weight 600.
- metadata: 12px/1.4, weight 500.
- metric-xl: 40px/1, weight 600, tabular numerals.

Mobile changes:
- display-xl becomes 44px/1.04.
- display-lg becomes 40px/1.06.
- heading-1 becomes 34px/1.1.
- heading-2 becomes 28px/1.15.
- body-lg becomes 17px/1.62.
- Never render meaningful interface text below 12px.

Persian optical rules:
- Persian display sizes are 92% of the paired English token unless rendered testing proves the specific Vazirmatn weight needs another documented optical adjustment.
- Persian letter-spacing is always normal; never apply negative tracking.
- Persian body line-height is 1.75; compact UI line-height is at least 1.55.
- Mixed Latin abbreviations inherit direction isolation with bdi or unicode-bidi styling.

Spacing uses a 4px base scale only:
- 4, 8, 12, 16, 20, 24, 32, 40, 48, 64, 80, 96, 120, 160.
- Public section padding: 120px desktop, 96px tablet, 72px mobile.
- Dashboard content padding: 32px desktop, 24px tablet, 16px mobile.
- Card internal padding: 24px standard, 32px feature, 16px compact.
- Major title-to-body gap: 20px.
- Section heading-to-content gap: 48px.

Layout:
- public maximum container: 1200px.
- wide visual container: 1360px.
- article reading column: 720px.
- dashboard content maximum: 1440px.
- desktop grid: 12 columns, 24px gutters.
- tablet grid: 8 columns, 20px gutters.
- mobile grid: 4 columns, 16px gutters.
- page-inline gutters: 24px desktop under 1280px; 20px tablet; 16px mobile.

Radii:
- button and input: 12px.
- compact control: 10px.
- dashboard panel: 16px.
- marketing card: 20px.
- feature visualization: 28px.
- modal and drawer: 24px.
- pill: 999px.

Borders:
- Default: 1px solid line.
- Emphasized: 1px solid line-strong.
- Selected control: 1px solid cobalt-600 plus a 3px cobalt-100 outer ring.
- Do not combine a visible border with a heavy shadow.

Shadows:
- level-1: 0 1px 2px rgba(11,31,53,.05), 0 8px 24px rgba(11,31,53,.06).
- level-2: 0 2px 4px rgba(11,31,53,.05), 0 18px 48px rgba(11,31,53,.10).
- overlay: 0 24px 80px rgba(6,20,38,.22).
- Focus uses a ring, never a shadow.
- Public floating compositions may use level-2; routine dashboard cards use level-1 or no shadow.

Motion tokens:
- fast: 160ms.
- standard: 240ms.
- panel: 320ms.
- narrative: 520ms maximum.
- easing-standard: cubic-bezier(.2,.8,.2,1).
- easing-enter: cubic-bezier(.16,1,.3,1).
- easing-exit: cubic-bezier(.4,0,1,1).

Focus this implementation pass only on:
- English and Persian typefaces;
- type scale;
- line height and letter spacing;
- readable line lengths;
- content widths;
- spacing rhythm;
- color refinement;
- borders;
- radii;
- shadows;
- responsive containers;
- status and chart tokens.

Install these legally distributable families through reliable packages or vendored open-license files and document their licenses. Do not depend on a remote font request at runtime.

Ensure both scripts have equal visual authority and complementary proportions. Persian must not look like a fallback version of the English design.

Express the responsive roles with clamp() while preserving the listed endpoints. Establish clear roles for:
- display;
- hero;
- section title;
- product title;
- body;
- compact UI;
- metadata;
- labels;
- numeric and data display.

Replace arbitrary spacing, radii, and color values with coherent CSS-variable tokens. Reduce unnecessary borders and shadows. Use depth only when it improves hierarchy.

Update /en/design-system and /fa/design-system to demonstrate the refined foundation in realistic components.

Do not redesign page compositions during this pass. The objective is to make every existing screen feel more considered before introducing new art direction.

Verify contrast, focus states, text zoom, long Persian labels, and all required breakpoints. Run every repository verification command and commit this pass separately.
```
