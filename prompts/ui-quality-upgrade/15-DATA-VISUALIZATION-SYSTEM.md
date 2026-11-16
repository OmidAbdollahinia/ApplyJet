# Step 15 — Data Visualization System

```text
Create Apply Jet’s premium data-visualization language for readiness, journey progress, portfolio balance, funding stack, document readiness, deadlines, and offer comparison.

General rules:
- Every chart answers one explicit user question shown in its title.
- Never visualize decorative data.
- No admission probability chart.
- No 3D charts, gauges resembling speedometers, rainbow palettes, or unlabeled radial charts.
- Charts use the established color semantics: cobalt current/primary, mint verified, amber uncertainty, coral material risk, lavender future, ink neutral.
- Maximum five simultaneous series; group or filter beyond five.
- Provide a visible legend only when direct labels are impossible.
- Provide a concise text summary and accessible data table.
- Tooltips are keyboard reachable where the chart library permits; otherwise provide equivalent adjacent data.

Chart typography:
- Title: title-md.
- Subtitle/source: metadata.
- Axis: 12px Geist Mono or Vazirmatn-aligned numeric style.
- Value label: 13px weight 600.
- Grid lines use line token at 60% opacity.

Required visualizations:

Journey progress:
- Named stage sequence with current stage and completed/next states.
- Desktop horizontal; mobile vertical.
- Do not present a single percentage without stage context.

Readiness:
- Strengths and gaps use grouped horizontal bars or structured rows.
- Show evidence state and lead time beside each item.
- Do not aggregate incompatible readiness dimensions into one score.

Portfolio balance:
- Use a matrix or segmented distribution for strategic category, funding fit, country, effort, and eligibility risk.
- Reach/target/safer are descriptive strategic categories, never probability buckets.
- Deadline concentration uses a compact time distribution.

Funding stack:
- Use stacked horizontal amounts only when values share a compatible unit.
- Separate obligations and dependency from monetary coverage.
- Show remaining illustrative exposure explicitly.

Document readiness:
- Use grouped counts plus an ordered issue list.
- Avoid a donut when there are more than four statuses.

Deadline view:
- Use a calm 30/60/90-day horizon with collision markers.
- Risk requires icon and text.

Offer comparison:
- Primary presentation remains a comparison table.
- Optional normalized bars may show relative preference after weighting.
- Always preserve raw values.

Responsive behavior:
- Charts never require horizontal page scrolling.
- Complex desktop charts switch to ordered summaries or focused one-series views on mobile.
- Labels remain at least 12px.
- Persian axes and labels use correct direction isolation.

Acceptance criteria:
- Every chart has an accessible question, summary, and source/demo label.
- Removing color does not remove meaning.
- Values and units are never ambiguous.
- Chart motion respects reduced motion and lasts no more than 520ms.
- Add tests for data transformation and empty states.

Run all verification commands and commit the visualization system separately.
```

