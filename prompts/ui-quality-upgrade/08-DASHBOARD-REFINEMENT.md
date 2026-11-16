# Step 08 — Dashboard Refinement

```text
Redesign the applicant dashboard shell and overview to the quality of a premium financial decision-support product.

The dashboard must answer within five seconds:
- Where am I?
- What should I do today?
- What is at risk?
- Which decision is waiting?
- What evidence is missing?

Improve:
- sidebar proportions and hierarchy;
- top navigation;
- command palette;
- applicant and cycle context;
- journey progress;
- task presentation;
- risk alerts;
- decisions waiting;
- program recommendations;
- deadlines;
- document readiness;
- recent activity;
- simulated assistant presentation;
- empty, loading, offline, partial, and completed states;
- mobile navigation.

Avoid a grid of interchangeable white cards. Create clear visual zones for:
1. Orientation.
2. Urgent action.
3. Strategic decisions.
4. Progress and evidence.
5. Secondary activity.

Use this exact dashboard overview composition:

Page header:
- Breadcrumb or workspace context in metadata.
- 32px localized greeting.
- One-sentence cycle summary.
- Logical-end actions: restart demo inside an overflow menu, not a prominent button.

Orientation band:
- Full-width, minimum 176px.
- Left/primary 7 columns: named applicant stage, journey route, next stage, and overall explanatory sentence.
- Right 5 columns: profile completeness, document readiness, and cycle timing as three compact metrics.
- Use a subtle cobalt-100 to surface background transition, not a saturated gradient.

Main grid desktop:
- 8-column primary rail and 4-column secondary rail with 24px gap.
- Primary rail order: Today’s priorities, decisions waiting, recommended programs.
- Secondary rail order: nearest deadline, risks, funding match, document readiness.
- Recent activity spans full width below.
- Simulated assistant is a collapsible bottom/side panel, not equal in hierarchy to priorities.

Today’s priorities:
- Exactly three task rows.
- Each row contains state control, output-first task title, program/context, owner, due date, dependency, and risk when applicable.
- Row height: 72–88px.
- One task may be visually emphasized as the recommended first action.

Decisions waiting:
- Maximum three items.
- Each item contains decision, why it matters, evidence status, deadline, and “Review decision” action.

Recommended programs:
- Maximum three compact rows on overview.
- Columns: program/university, country, eligibility status, funding status, nearest action.
- No image thumbnails or university logos.

Deadline card:
- Dominant remaining-time value plus exact illustrative date.
- Affected program and required output.
- Amber only inside the risk icon/badge when attention is required.

Risk list:
- Order blocking, important, advisory.
- Each risk shows category icon, concise title, affected object, and next action.
- Do not show more than four; link to complete list.

Document readiness:
- Use grouped status counts plus the two most important missing/expiring documents.
- Avoid a standalone donut chart.

Assistant:
- Header explicitly says Demo assistant.
- Show curated questions as compact chips.
- Answers contain conclusion, why, evidence link, uncertainty, and next action.
- No typing animation or fake streaming delay.

Recent activity:
- Timeline list with actor, action, object, and time.
- Group by day.
- Maximum six items on overview.

Use stronger data typography, quieter chrome, fewer borders, better alignment, and progressive disclosure. Make consequential alerts prominent without creating anxiety.

Keep the maximum visible active priorities at three. Every task must have one owner and one concrete expected output.

Do not imply the simulated assistant is operational AI. Human-review recommendations must explain why review is appropriate and what output is expected.

Verify the dashboard in English and Persian at all required breakpoints. Test keyboard navigation and Cmd/Ctrl+K. Run automated verification and commit this pass separately.
```
