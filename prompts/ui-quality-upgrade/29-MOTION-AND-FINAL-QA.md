# Step 29 — Motion and Final Quality Assurance

```text
Perform the final art-direction, motion, responsive, accessibility, and consistency pass across Apply Jet.

First inspect the current rendered state. Do not add motion until static hierarchy and layout are correct.

Add restrained motion where it explains hierarchy or state:
- hero entrance;
- section reveal;
- applicant journey progression;
- dashboard panel transitions;
- evidence drawer entry and exit;
- command palette;
- program save confirmation;
- comparison updates;
- progress changes;
- final audit completion.

Motion guidelines:
- most micro-interactions: 160–240ms;
- panels and overlays: 220–360ms;
- major narrative entrances: no more than 600ms;
- use a consistent easing system;
- never delay reading or input;
- avoid constant floating, autoplay loops, large parallax, or cursor effects on touch devices;
- respect prefers-reduced-motion completely;
- preserve focus and accessible announcements during animated state changes.

Then conduct rendered visual QA at:
- 1440 × 1000;
- 1280 × 800;
- 768 × 1024;
- 390 × 844.

Inspect English and Persian independently across:
- homepage;
- prioritized public pages;
- onboarding;
- dashboard overview;
- program discovery;
- evidence drawer;
- funding;
- evidence vault;
- application manager;
- final audit;
- founder vision;
- design system;
- 404 page.

Fix:
- awkward line breaks;
- weak headline measures;
- inconsistent vertical rhythm;
- excessive card repetition;
- clipped content;
- horizontal overflow;
- weak contrast;
- incorrect directional icons;
- untranslated Persian interface text;
- visual density;
- weak hover, active, disabled, loading, and focus states;
- mismatched illustration crops;
- unnecessary layout shifts;
- keyboard traps;
- reduced-motion defects.

Review the complete experience as one connected journey. Public marketing and the dashboard must feel like the same product and brand.

Update docs/UI_VISUAL_AUDIT.md with a concise final scorecard and unresolved issues. Do not hide remaining weaknesses. Classify each remaining item as visual polish, product uncertainty, data dependency, engineering dependency, or deferred scope.

Run:
- npm run lint
- npm run typecheck
- npm test
- npm run build

Do not finish until every command passes and the working tree contains only the intended changes. Commit the final QA pass separately with a clear message.
```
