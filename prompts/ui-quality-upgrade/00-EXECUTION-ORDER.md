# Apply Jet UI Quality Upgrade — Execution Order

## Decision

Run these prompts in numerical order. Use a fresh Codex task for each implementation step so every pass has a narrow objective and can be reviewed before the next pass begins.

These prompts improve the exploratory product-vision demo. They do not select an MVP or change the current venture-building stage.

## Before starting

1. Keep the current version available for comparison.
2. Create a new `codex/` branch for the UI upgrade.
3. Run the baseline checks:

```bash
npm run lint
npm run typecheck
npm test
npm run build
```

4. Give each Codex task the repository path: `/Users/omidabdollahinia/Desktop/apply-jet`.
5. Do not continue to the next implementation prompt until the current result has been reviewed in English, Persian, desktop, and mobile.

## Ordered sequence

| Order | File | Execute with | Outcome |
|---:|---|---|---|
| 01 | `01-SHARED-CONTEXT.md` | Reference only | Constraints prepended to every Codex UI task |
| 02 | `02-VISUAL-AUDIT.md` | Codex | Evidence-based audit; no code changes |
| 03 | `03-TYPOGRAPHY-AND-TOKENS.md` | Codex | Exact visual blueprint and foundation |
| 04 | `04-CUSTOM-SVG-ICON-SYSTEM.md` | Codex | Bespoke functional icon family and brand mark |
| 05 | `05-GLOBAL-CHROME-AND-NAVIGATION.md` | Codex | Public navigation and dashboard shell |
| 06 | `06-HOMEPAGE-ART-DIRECTION.md` | Codex | Precisely composed public homepage |
| 07 | `07-PUBLIC-PAGE-SYSTEM.md` | Codex | Five distinct editorial page families |
| 08 | `08-DASHBOARD-REFINEMENT.md` | Codex | Premium applicant workspace |
| 09 | `09-PROGRAM-DISCOVERY-AND-EVIDENCE.md` | Codex | Signature discovery and evidence experience |
| 10 | `10-FUNDING-EXPERIENCE.md` | Codex | Funding explorer, details, and stack |
| 11 | `11-APPLICATION-STUDIO-EXPERIENCE.md` | Codex | Evidence, documents, writing, and final audit |
| 12 | `12-APPLICATION-MANAGER-AND-DECISIONS.md` | Codex | Execution, offers, and reapplication |
| 13 | `13-ONBOARDING-AND-FORM-SYSTEM.md` | Codex | Complete onboarding and form language |
| 14 | `14-COMPONENT-LIBRARY-SPECIFICATION.md` | Codex | All reusable components and states |
| 15 | `15-DATA-VISUALIZATION-SYSTEM.md` | Codex | Charts and decision visualizations |
| 16 | `16-STATES-FEEDBACK-AND-MICROCOPY.md` | Codex | Complete state and language system |
| 17 | `17-RESPONSIVE-AND-RTL-SPECIFICATION.md` | Codex | Responsive and native Persian refinement |
| 18 | `18-ACCESSIBILITY-PERFORMANCE-AND-SEO-QA.md` | Codex | WCAG, performance, and SEO quality pass |
| 19 | `19-PRE-IMAGE-DESIGN-REVIEW.md` | Codex | Strict UI quality gate before imagery |
| 20 | `images/20-NANO-BANANA-ART-DIRECTION.md` | Reference only | Locked image-family art direction |
| 21.1 | `images/21-01-IMAGE-HERO-EN.md` | Nano Banana Pro | English hero artwork |
| 21.2 | `images/21-02-IMAGE-HERO-FA.md` | Nano Banana Pro | Persian hero artwork |
| 22 | `images/22-IMAGE-APPLICANT-JOURNEY.md` | Nano Banana Pro | Journey artwork |
| 23 | `images/23-IMAGE-FUNDING-INTELLIGENCE.md` | Nano Banana Pro | Funding artwork |
| 24 | `images/24-IMAGE-APPLICATION-ASSURANCE.md` | Nano Banana Pro | Assurance artwork |
| 25 | `images/25-IMAGE-IRANIAN-APPLICANT-CONTEXT.md` | Nano Banana Pro · optional | Iranian applicant artwork |
| 26 | `images/26-IMAGE-FOUNDER-ARCHITECTURE.md` | Nano Banana Pro · optional | Founder vision artwork |
| 27.1 | `images/27-01-SYMBOL-STRATEGY.md` | Nano Banana Pro · optional | Strategy marketing symbol |
| 27.2 | `images/27-02-SYMBOL-STUDIO.md` | Nano Banana Pro · optional | Studio marketing symbol |
| 27.3 | `images/27-03-SYMBOL-MANAGER.md` | Nano Banana Pro · optional | Manager marketing symbol |
| 27.4 | `images/27-04-SYMBOL-INTELLIGENCE.md` | Nano Banana Pro · optional | Intelligence marketing symbol |
| 27.5 | `images/27-05-SYMBOL-EVIDENCE.md` | Nano Banana Pro · optional | Evidence marketing symbol |
| 27.6 | `images/27-06-SYMBOL-FUNDING.md` | Nano Banana Pro · optional | Funding marketing symbol |
| 28 | `images/28-IMAGE-INTEGRATION.md` | Codex | Responsive, accessible image integration |
| 29 | `29-MOTION-AND-FINAL-QA.md` | Codex | Motion, responsive refinement, final verification |

## How to use the Codex prompts

For steps 02–19, 28, and 29:

1. Start a new Codex task in the repository.
2. Paste the complete contents of `01-SHARED-CONTEXT.md`.
3. Paste the complete contents of the numbered task file.
4. Let Codex inspect and implement.
5. Review the rendered result before accepting the commit.

## How to use the Nano Banana Pro prompts

For every image-generation file in steps 21–27:

1. Open exactly one numbered Markdown file.
2. Copy only its complete `Copy-paste prompt` code block.
3. Paste that block directly into Nano Banana Pro.
4. No shared prefix, earlier image, reference attachment, or previous conversation is required.
5. Save the output using the filename stated in that same file.
6. Use `images/20-NANO-BANANA-ART-DIRECTION.md` only as optional guidance when refining a close result conversationally.

Each generation file is intentionally self-contained. Run them in order for project management and review, not because the later prompts depend on earlier ones.

Do not add readable text to generated images. Interface copy must remain HTML so it can be translated, indexed, and read by assistive technology.

## Review gates

After steps 03, 04, 06, 08, 09, 14, 17, 19, 28, and 29, inspect:

- `/en`
- `/fa`
- `/en/demo`
- `/fa/demo`
- `/en/demo/programs`
- `/fa/demo/programs`
- `/en/vision`
- `/en/design-system`

Required viewports: `1440×1000`, `1280×800`, `768×1024`, and `390×844`.
