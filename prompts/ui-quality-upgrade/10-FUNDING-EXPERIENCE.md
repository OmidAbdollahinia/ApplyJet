# Step 10 — Funding Experience

```text
Design and implement the complete illustrative funding experience using the established Apply Jet tokens, icon family, and evidence model.

Funding explorer page anatomy:
1. Page header with title, one-sentence explanation, illustrative-data badge, and saved-funding count.
2. A summary strip showing funding dependency, current estimated exposure, matched opportunities, and unresolved rule checks.
3. Desktop two-column workspace: 280px filter rail plus results; mobile filter sheet.
4. Result toolbar with count, active filter chips, sort, and grid/list control.
5. Funding results.
6. Persistent comparison or funding-stack tray only after a selection exists.

Filters:
- nationality;
- target country;
- degree;
- discipline;
- funding type;
- tuition coverage;
- stipend;
- illustrative deadline;
- automatic versus separate application;
- return-home obligation;
- admission dependency.

Filter behavior:
- Labels remain visible; do not rely only on placeholder text.
- Multi-select uses checkboxes inside controlled popovers or the mobile sheet.
- Active filters become removable chips.
- “Clear all” appears only when filters are active.
- Result count updates immediately and is announced accessibly.

Scholarship result card anatomy:
- 12px source/type metadata.
- 20px title.
- Country and degree scope.
- One prominent coverage statement.
- Compact benefit row for tuition, stipend, duration, and application relationship.
- Status badge: potential match, verify rule, or not matched.
- One uncertainty sentence.
- Deadline with illustrative label.
- Actions: view details, save, add to funding stack.
- Maximum card padding 24px; no decorative icon larger than 24px.

Scholarship detail:
- Header with title, type, country, saved action, and illustrative status.
- Sticky tab row: Overview, Eligibility, Benefits, Obligations, Documents, Dates, Evidence.
- Main content 8 columns; evidence summary rail 4 columns.
- Every rule row shows rule, Sara’s evidence, interpretation, uncertainty, and next action.
- Obligations use amber treatment; material disqualifiers use coral.
- Never imply live availability.

Funding stack:
- Present selected sources as layers, not a fake financial guarantee.
- Show tuition, stipend, remaining exposure, overlap risk, deadline conflict, dependency, and obligation.
- Make “illustrative combination” visible beside the title.
- If two sources may not combine, show the conflict in both text and icon.
- Include a plain-language data summary beneath any visualization.

Empty and error states:
- No matches: preserve filters, explain which constraints eliminated results, offer removable constraints.
- No saved funding: show one next action, not a generic illustration alone.
- Offline/local error: keep locally available illustrative records visible and state what cannot update.

Persian rules:
- Translate every funding-status term and filter label.
- Isolate monetary values and degree abbreviations correctly.
- Do not use flags.
- Ensure benefit rows reorder logically in RTL.

Acceptance criteria:
- Funding is understandable without opening every card.
- Benefits and obligations have equal visual visibility.
- Admission dependency and separate application are never hidden in metadata.
- No visual suggests guaranteed funding.
- Filtering, saving, stack selection, and evidence details work locally.
- Add focused tests for filter combinations and stack conflicts.

Run all verification commands and commit this module separately.
```

