# Step 06 — Homepage Art Direction

```text
Redesign the Apply Jet homepage as a premium cinematic product narrative.

Do not change its core information architecture, product claims, strategic scope, or ethical boundaries.

Improve:
- public navigation;
- demo disclosure;
- hero composition;
- headline measure and scale;
- CTA hierarchy;
- product visualization;
- dark/light section transitions;
- section pacing;
- applicant journey presentation;
- explainability demonstration;
- trust communication;
- final CTA;
- footer.

Treat the visible product interface as the primary visual hero. Avoid filling the page with equal feature cards.

Implement this exact page sequence:

1. Announcement and navigation from step 05.
2. Hero.
3. Three-point trust strip.
4. Applicant journey.
5. Profile-to-plan product demonstration.
6. Explainable recommendation demonstration.
7. Funding intelligence story.
8. Application assurance story.
9. Four connected product systems.
10. Selective human judgment.
11. Iranian and international applicant context.
12. Responsible AI and applicant control.
13. Visible FAQ.
14. Final CTA.
15. Footer.

Hero specification:
- Minimum height: 720px desktop, content-dependent on mobile.
- Dark midnight-950 foundation with one controlled cobalt atmospheric light; no full-spectrum gradient.
- 12-column grid: copy spans columns 1–6, product composition spans 7–12. Reverse spatial placement through logical layout in Persian while preserving DOM reading order.
- Eyebrow: label token, mint-400, maximum six words.
- Headline: display-xl, maximum width 620px, maximum three desktop lines, maximum four mobile lines.
- Body: body-lg, dark-secondary, maximum width 600px.
- CTA row: one large primary and one large secondary; 12px gap; stack full-width below 480px.
- Demo disclosure: metadata token, maximum width 540px, 16px below CTAs.
- Product composition: one primary application workspace, one evidence panel, and at most two small state callouts. Do not use four equal floating cards.
- Hero artwork or UI must not intersect headline or CTAs at any breakpoint.

Trust strip:
- Light surface directly after hero.
- Three horizontally aligned statements: source-backed recommendations, no invented probabilities, applicant-controlled decisions.
- 20px bespoke icon, title-md text, no paragraphs.
- Becomes a vertical list on mobile.

Applicant journey:
- Section title and body occupy maximum five columns.
- Journey occupies full width beneath.
- Six named stages with current-stage demonstration, not numbered circles alone.
- Route line animates once when entering view; static under reduced motion.
- Selecting a stage updates one adjacent product preview and description.

Profile-to-plan demonstration:
- Light canvas.
- Left: compact canonical profile summary.
- Center: transformation route with evidence nodes.
- Right: prioritized plan containing three actions only.
- Show input, interpretation, output, and uncertainty explicitly.

Explainability section:
- Dark surface.
- Product evidence panel is the visual focus.
- Show recommendation header, applicant evidence, source rule, uncertainty, verification, and next action.
- Use progressive disclosure but keep the “why” visible without interaction.

Funding and assurance stories:
- Alternate image and copy placement.
- Each uses one large commissioned artwork or product composition, one title, one paragraph, three concise proof points, and one contextual link.
- Funding uses amber only for obligations/uncertainty.
- Assurance uses mint for verified items and coral for one blocking issue.

Four systems:
- Use one connected architectural composition.
- One system is highlighted at a time through interaction; do not render four identical marketing cards.
- On mobile use an accordion with one system open.

Human judgment:
- Quiet off-white section, not a dark sales section.
- Show one concrete ambiguous eligibility review with reviewer input, inspection target, expected output, and status.
- Do not promise availability or a percentage split.

International context:
- Two balanced narratives: Iranian context and global context.
- Iranian context explicitly references documents, translations, funding/payment constraints, complexity, and reliable information without legal advice.
- No flags or cultural decoration.

Responsible AI:
- Five compact commitments with bespoke icons.
- Include demo boundary, no guarantee, evidence visibility, applicant control, and authorship integrity.

FAQ:
- Maximum eight questions.
- Single-column 760px reading width.
- Accessible disclosure controls.
- FAQ schema must match visible questions exactly.

Final CTA:
- Midnight-950 section with one centered title, one sentence, and one primary CTA.
- No email field unless the contact/waitlist flow is implemented and functional.

Within that sequence, preserve five strong narrative movements:
1. The applicant’s uncertainty.
2. A clear and navigable strategy.
3. Evidence behind every recommendation.
4. One connected application workspace.
5. Applicant control and responsible judgment.

Each viewport must have one dominant visual idea. Introduce stronger scale contrast, intentional asymmetry, controlled whitespace, and editorial pacing.

Use composed product visualizations, split narratives, and progressive reveal when they communicate better than grids. Do not add imagery simply to fill space.

Art-direct English and Persian independently. RTL must feel native rather than mechanically mirrored. Preserve semantic content and server rendering.

Use CSS and lightweight SVG fallbacks until approved raster assets are added in later steps.

Inspect the complete rendered page at all required viewports, run automated verification, and commit this pass separately.
```
