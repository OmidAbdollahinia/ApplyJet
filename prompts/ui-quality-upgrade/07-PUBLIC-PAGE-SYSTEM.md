# Step 07 — Public Page System

```text
Transform the generic public content-page system into a reusable family of premium editorial layouts.

Do not create a unique implementation for every route. Build a small set of well-designed page families that share tokens and components while having distinct narrative behavior.

Required families:
1. Product-system overview.
2. Applicant-audience page.
3. Country or guide article.
4. Trust and policy page.
5. Resources index.

Each family should support:
- a distinctive hero composition;
- strong narrative hierarchy;
- relevant product UI visualization;
- progressive disclosure;
- meaningful internal navigation;
- breadcrumb behavior where appropriate;
- localized metadata;
- article or FAQ structured data only when visible content supports it;
- native Persian composition.

Define the families exactly:

Product-system overview:
- Hero: eyebrow, 48px heading, 18px lead, one product composition, no primary CTA unless a meaningful demo destination exists.
- Sticky local section navigation after the hero on desktop.
- Sections: user problem, inputs, workflow, outputs, evidence, uncertainty, human role, adjacent systems, demo CTA.
- Use one large feature composition per section, alternating side logically.

Applicant-audience page:
- Hero names the audience and its distinct decision context.
- A “what changes for you” summary contains no more than four points.
- Journey highlights audience-relevant steps.
- One scenario demonstrates the workflow with clearly illustrative data.
- Close with constraints and responsible-use guidance.

Guide article:
- Reading column: 720px.
- Header includes category, title, dek, illustrative/current-data disclaimer, reading time, and last demo-content revision.
- Desktop table of contents: 240px sticky logical-start rail; hidden behind a disclosure on mobile.
- Body uses 18px/1.7 English and Persian-equivalent tokens.
- Use callouts for verification, not decorative quote blocks.
- End with related guides and one product-relevant CTA.

Trust and policy page:
- Reading-first composition; no cinematic hero artwork.
- Maximum content width 800px.
- Sticky in-page navigation on desktop.
- Use explicit principles, boundaries, examples, and contact path.
- Effective-date language must state demo status.

Resources index:
- One search control.
- Topic navigation: countries, programs, funding, documents, writing, PhD.
- One featured guide, then structured lists; avoid a wall of cards.
- Article metadata remains compact.

Shared public-page rules:
- Never repeat the same hero visual across unrelated page families.
- No section may contain more than four equal feature cards.
- Use title/body/list/product visual before resorting to cards.
- Internal links use descriptive text.
- Every page ends with a contextually relevant next step, not the same generic CTA.

Prioritize and fully refine:
- /product
- /strategy-engine
- /application-studio
- /application-manager
- /funding
- /iranian-applicants
- /responsible-ai
- /guides/study-in-italy

The Iranian applicant page must remain a distinct context, not a translated global page. Avoid cultural stereotypes, legal advice, or claims that restricted services are available.

Make every prioritized page feel authored and connected to the product. Remove repetition that exists only because the original implementation used one universal card template.

Verify all affected routes, both locales, metadata, mobile composition, and internal links. Run automated verification and commit this pass separately.
```
