# Step 09 — Program Discovery and Evidence

```text
Turn program discovery into Apply Jet’s signature interactive product experience.

Improve:
- search;
- filter hierarchy;
- result density;
- grid and list presentation;
- saved state;
- comparison flow;
- eligibility labels;
- funding signals;
- deadline visibility;
- provenance;
- mobile filtering;
- loading and skeleton behavior;
- empty and no-result states;
- locally persisted demo state.

Desktop program-discovery layout:
- Page header contains title, explanatory sentence, illustrative-data badge, saved count, and compare action.
- Search is a 52px full-width control directly below the header.
- Workspace uses a 280px sticky filter rail and flexible result area at 1200px and above.
- Between 768px and 1199px filters move into a modal sheet.
- Mobile uses a sticky bottom filter/sort action row only when it does not cover content.
- Results toolbar shows count, active filter chips, view switcher, and sort.

Filter rail:
- Group order: country, degree, discipline, eligibility, funding, tuition, deadline, language, prerequisites, tests, duration, intake, orientation.
- First five groups expanded; secondary groups collapsed.
- Every group shows selected count.
- Clear all appears only when active.
- Applying filters is immediate; no redundant Apply button on desktop.

List result anatomy:
- Row minimum height: 152px.
- Column 1: program title, university, country, degree, discipline.
- Column 2: illustrative tuition, duration, language, deadline.
- Column 3: eligibility status, funding status, evidence confidence.
- Logical-end actions: save, compare checkbox, view details.
- One sentence explains the strongest fit and one sentence names the largest uncertainty.
- University logos and photography are prohibited.

Grid result anatomy:
- Maximum three columns at wide desktop, two at laptop, one below tablet.
- Card padding: 24px; minimum height 300px.
- Metadata first, title second, evidence/fit middle, actions anchored at bottom.
- Do not use fake fit percentages.

Map-inspired view:
- It is an abstract country distribution and portfolio concentration surface, not a geographic precision map.
- Provide an accessible program list beside/below it.

Saved and compare behavior:
- Saving confirms inline and updates the global count.
- Compare requires 2–4 programs.
- Persistent compare tray appears only after the first selection.
- Tray shows selected titles and a disabled reason until two are selected.

Program detail page:
- Header: program, university, country, saved state, illustrative-data label, nearest deadline.
- Tabs: Overview, Eligibility, Curriculum, Costs, Funding, Documents, Deadlines, Evidence, Notes, Application plan.
- Desktop: 8-column content and 4-column sticky summary rail.
- Summary rail: eligibility, funding, tuition, deadline, evidence freshness, next action.
- Mobile: summary becomes a top accordion; tabs become a section switcher.

Eligibility matrix:
- Columns: requirement, official illustrative rule, applicant evidence, result, explanation, confidence in evidence, action.
- Status vocabulary is exact: Eligible, Likely eligible, Conditional, Missing evidence, Ambiguous, Not eligible.
- Confidence describes source/evidence quality, never admission probability.

Evidence drawer dimensions and anatomy:
- Width: 520px desktop; full screen below 640px.
- Sticky header with result status, title, affected program, and close.
- Sections in this order: Recommendation, Applicant inputs, Source/rule, Interpretation, Uncertainty, Verify, Next action.
- Footer contains one primary next action and one quiet “Open full source details” action.
- Focus returns to the invoking control on close.

Program results must clearly separate:
1. Verified or illustrative facts.
2. Applicant-specific interpretation.
3. Uncertainty.
4. Required next action.

Redesign EvidenceDrawer as a premium explainability surface showing:
- the recommendation;
- applicant data used;
- source or rule used;
- interpretation;
- confidence in the evidence, not admission probability;
- uncertainty;
- what the applicant must verify;
- next action;
- illustrative last-reviewed date.

Never reduce eligibility to a mysterious score or fabricate admission likelihood.

Make comparison useful rather than decorative. Show trade-offs in eligibility, funding, effort, document overlap, deadline concentration, and financial exposure.

Ensure keyboard operation, focus trapping, focus restoration, accessible dialog semantics, and excellent RTL behavior.

Test filtering, saving, comparison, drawer behavior, no-results, mobile layout, and both locales. Add or update relevant tests, run all verification commands, and commit this pass separately.
```
