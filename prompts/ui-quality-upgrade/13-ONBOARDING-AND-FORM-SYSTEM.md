# Step 13 — Onboarding and Form System

```text
Design and implement a premium, calm onboarding and form system for the Apply Jet demo.

Onboarding structure:
- Desktop: centered 720px form column with a 240px contextual summary rail when useful.
- Mobile: one column with 16px gutters.
- Maximum seven visible fields per step.
- Progress header shows current step name and “Step X of Y”; do not use progress percentage alone.
- Steps: Goal, Academic profile, Experience, Tests, Countries, Funding, Review.
- Master’s remains the richest default. Bachelor’s and PhD adapt visible fields.

Every step contains:
- one clear title;
- one short explanation;
- fields;
- optional contextual help;
- persistent Back and Continue actions;
- saved-local-state message;
- explicit sample-data disclosure.

Field anatomy:
- Label always visible above control.
- Optional marker follows the label.
- Help text below label when needed.
- Input height: 48px desktop, 52px touch.
- Horizontal padding: 14px.
- Label-to-control gap: 8px.
- Control-to-help/error gap: 6px.
- Error includes custom status icon and specific corrective instruction.
- Required state is conveyed programmatically and in text.

Controls:
- Text input for name and free text.
- Structured numeric input for GPA plus grading scale.
- Combobox for countries, subjects, and degree options.
- Segmented controls only for 2–4 short mutually exclusive options.
- Checkbox cards for multi-select priorities.
- Date fields use explicit day/month/year expectations.
- File-like demo fields never imply upload to a server.

Focus and validation:
- Validate on blur after the user has interacted, and on Continue.
- Do not show errors before interaction.
- On submit failure, focus the error summary first, then link to fields.
- Preserve data when moving backward.
- Continue is disabled only when the reason is obvious; otherwise allow submit and explain errors.

Review step:
- Group information by goal, academics, constraints, and evidence.
- Each group has an Edit action returning to the correct step.
- Distinguish applicant-entered information from illustrative defaults.
- Primary CTA: Generate sample plan.
- Explain that the result is simulated and stored locally.

Forms across the product must reuse the same label, input, error, help, select, checkbox, radio, switch, slider, date, upload-like, and action-row components.

Persian:
- All field labels and validation messages are natural Persian.
- Numeric fields use consistent readable numerals and direction isolation.
- Inline icons sit on the logical end.
- Back/Continue order follows RTL expectations while preserving semantic tab order.

Acceptance criteria:
- A keyboard-only user can complete onboarding.
- Refresh restores locally saved progress.
- Restart demo clears only Apply Jet demo keys after confirmation.
- Every invalid state explains how to fix it.
- Forms do not shift vertically when errors appear unexpectedly; reserve or smoothly reveal space.
- Add validation and persistence tests.

Run all verification commands and commit this system separately.
```

