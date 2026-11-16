# Step 12 — Application Manager and Decision Support

```text
Design and implement the Application Manager, post-submission states, offer comparison, and reapplication surfaces as one coherent execution system.

Application overview:
- Header shows cycle, selected programs, nearest deadline, applications at risk, and one primary action.
- View switcher: Overview, Board, Calendar, Timeline.
- Keep filters for program, owner, risk, and status consistent across views.

Kanban board:
- Columns: Considering, Preparing, Waiting, Ready to submit, Submitted, Decision received, Archived.
- Column width: 288px; gap: 16px.
- Cards show program, next output, owner, due date, dependency, and risk.
- Do not put every task detail on the card.
- Drag behavior may be simulated locally, but keyboard users must have an equivalent move control.
- Mobile uses one status at a time with a status switcher.

Calendar:
- Month and agenda views.
- Deadline type always has text and icon, not color alone.
- Display the applicant timezone.
- Conflicts show an amber connection and explanation.
- No fake integration controls.

Timeline and dependencies:
- Group by application.
- Show document, recommender, portal, and funding dependencies.
- Critical dependency uses coral only when it truly blocks progress.
- Provide an accessible ordered-list representation.

Communications mockup:
- Three-pane desktop: threads, message, linked application context.
- Clearly label communications as sample and non-sending.
- Important extracted actions become proposed tasks requiring applicant confirmation.

Interview, waitlist, deficiency, and offer conditions:
- Use one shared case/status pattern.
- Header shows status, deadline, owner, evidence, and next action.
- Coming-later functionality must use lavender preview treatment and never resemble an active workflow.

Offer comparison:
- Compare no more than four offers at once.
- Sticky first column lists criteria.
- Columns are offers.
- Criteria: academic fit, curriculum, faculty fit, tuition, scholarship, stipend, living cost estimate, total exposure, city, career relevance, conditions, acceptance deadline, and personal preference.
- Weighted controls use labeled sliders plus numeric value and reset.
- Ranking updates animate briefly and explains which preferences changed the ordering.
- Include an unweighted raw-data mode.
- State clearly that the final decision belongs to the applicant.
- Visa and housing must not appear.

Reapplication:
- Side-by-side or inline diff for profile, evidence, documents, portfolio, and timeline.
- Label rejection explanations as hypotheses unless direct evidence exists.
- Use added, changed, removed, and unchanged tokens with icons and text.

Acceptance criteria:
- The same status vocabulary appears across board, calendar, timeline, and detail pages.
- Every task has owner, due date, program, dependency, output, risk, and completion state.
- Offer comparison works without relying on color or hidden scoring.
- Post-submission preview areas cannot be mistaken for live services.
- All wide views have purposeful mobile alternatives.

Run all verification commands and commit this experience separately.
```

