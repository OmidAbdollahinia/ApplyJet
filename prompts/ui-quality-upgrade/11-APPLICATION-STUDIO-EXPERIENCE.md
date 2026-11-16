# Step 11 — Application Studio Experience

```text
Design and implement a coherent Application Studio visual system covering evidence, documents, CV, narrative, statements, recommendations, research proposals, and final audit.

Studio shell:
- Use a local secondary navigation beneath the page header: Evidence, Documents, CV, Narrative, Statement, Recommendations, Proposal, Final audit.
- Desktop secondary nav may be horizontal when it fits; otherwise use a stable local sidebar.
- Mobile uses a labeled select-style section switcher, not horizontally clipped tabs.
- Keep the selected program context visible when content is program-specific.

Evidence vault:
- Top summary: verified, needs action, expiring, missing.
- Toolbar: search, document type, status, program reuse, sort.
- Default presentation is a dense accessible list, not oversized cards.
- Each document row: custom document icon, title, type, date, verification status, translation status, reuse count, and actions.
- Row height: 64–72px desktop.
- Use an explicit upload-like demo zone, clearly labeled local simulation.
- File actions must work deterministically; do not suggest a real backend.

Master document matrix:
- Sticky first column and sticky header.
- Rows are documents; columns are selected programs.
- Each cell uses icon plus text/tooltip for required, optional, accepted, missing, translation, or certification.
- Do not use color alone.
- Provide a mobile program-by-program alternative rather than forcing the wide matrix to shrink.
- Show a legend above the matrix.

CV studio:
- Left column: version list and purpose.
- Center: document preview with realistic academic hierarchy.
- Right rail: evidence used, unsupported claim warnings, and version metadata.
- Before/after comparisons highlight only changed passages.
- Do not claim automatic final authorship.

Narrative and claim bank:
- Separate themes, stories, and evidence-backed claims.
- A claim row shows claim, linked evidence, programs using it, verification state, and consistency warning.
- Unsupported claims use coral icon plus plain-language warning.
- Reusable story cards may expand, but collapsed view shows only title, theme, strongest evidence, and use count.

Statement workspace:
- Three-pane desktop layout: requirements 280px, editor flexible, evidence/comments 320px.
- Tablet collapses the right rail into a drawer.
- Mobile uses segmented modes: Draft, Requirements, Evidence, Comments.
- Editor header shows version, autosave demo state, word count, program, and review status.
- Body typography is optimized for writing, not dashboard density.
- Comments anchor to sections without covering text.
- AI/provenance status remains visible but quiet.

Recommendations:
- Table columns: recommender, relationship, target programs, briefing pack, request status, nearest deadline, approved reminder.
- Relationship strength is descriptive, not a score.
- Reminder actions require explicit applicant approval in the simulated flow.

Research proposal:
- Structured outline navigation: question, literature, gap, objectives, method, feasibility, alignment, citations.
- Citation placeholders are unmistakably incomplete.
- Supervisor alignment links to evidence and uncertainty.

Final audit:
- Header uses one overall readiness statement, not a numeric admission score.
- Group findings into blocking, important, and advisory.
- Every finding includes affected program, evidence, owner, next action, and due date.
- Completion state uses restrained celebration and preserves the audit record.

Acceptance criteria:
- All Studio modules visibly use the same document/evidence language.
- Dense information remains scannable.
- Mobile alternatives exist for matrices and multi-pane editors.
- No UI implies final essays were autonomously written.
- All simulated interactions are labeled and functional.
- Keyboard and screen-reader flows work for tables, drawers, editors, and audit findings.

Run all verification commands and commit this experience separately.
```

