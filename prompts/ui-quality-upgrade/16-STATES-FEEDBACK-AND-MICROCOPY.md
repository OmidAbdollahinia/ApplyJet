# Step 16 — States, Feedback, and Microcopy

```text
Implement a complete state and feedback system across Apply Jet. No route or component may show an accidental blank area, unstyled error, ambiguous success, or non-functional control.

State inventory required for every data-bearing module:
- first visit;
- onboarding in progress;
- loading;
- partial data;
- success;
- saved;
- no results;
- empty collection;
- missing evidence;
- ambiguous eligibility;
- deadline risk;
- completed audit;
- matched scholarship;
- offer received;
- reapplication;
- offline/local demo error;
- unrecoverable local error.

Loading:
- Use skeletons matching final geometry after the initial app shell is visible.
- No spinner for page-level loading longer than 400ms without explanatory text.
- Button loading preserves label context and width.
- Avoid skeleton animation under prefers-reduced-motion.

Empty state anatomy:
- 48px bespoke icon.
- 20px title.
- Maximum two lines of body copy.
- One primary next action and at most one quiet secondary action.
- Explain why the state exists when known.
- Do not use celebratory illustration for an error or missing evidence.

Error state anatomy:
- Plain-language title describing what failed.
- State whether applicant data is preserved.
- One recovery action.
- Secondary technical details only inside disclosure.
- Never blame the applicant.

Success:
- Inline confirmation near the changed object for saves and updates.
- Toast only for global or cross-page confirmation.
- Toast duration: minimum 5 seconds; pausable on hover/focus.
- Completed final audit may use one restrained 520ms celebration, then settle into a durable record.

Risk and uncertainty language:
- “Requires verification” for source or rule uncertainty.
- “Missing evidence” when applicant evidence is absent.
- “Possible eligibility concern” when interpretation is unresolved.
- “Not eligible in this illustrative assessment” only when a stated requirement clearly fails.
- Never say “low chance”, “high chance”, or similar probability language.

Demo language:
- Use “Demo analysis”, “Sample recommendation”, “Illustrative eligibility result”, or “Simulated workflow” at the result level.
- A global banner alone is not sufficient for consequential results.
- Do not repeat demo labels so often that they become visual noise; place them at module header and consequential output.

Microcopy rules:
- Titles use sentence case.
- Buttons use verb + object: “View evidence”, “Save program”, “Compare offers”.
- Avoid “Submit” for simulated actions; use “Complete demo audit” or “Save locally”.
- Avoid vague buttons such as “Continue” when a more precise action fits, except within linear onboarding.
- English is direct and calm.
- Persian is contemporary, warm, and non-bureaucratic.
- Error copy says what happened and what to do next.

Notification center:
- Group by Today, Earlier this week, Older.
- Each item includes type icon, action-oriented title, affected program, time, and read state.
- No fake real-time claims.

Acceptance criteria:
- Every interactive action gives visible feedback.
- Empty states contain a useful next action.
- Demo boundaries remain visible at consequential moments.
- English and Persian microcopy are complete.
- Status language is consistent across all modules.
- Add tests for state rendering and critical feedback actions.

Run all verification commands and commit this system separately.
```

