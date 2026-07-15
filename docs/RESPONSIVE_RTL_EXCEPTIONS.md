# Responsive and RTL exceptions

This product-vision demo uses logical layout properties and mirrors navigation, drawers, breadcrumbs, progress, and directional icons with the document direction. The following elements intentionally keep their source direction or visual orientation.

## LTR islands inside Persian pages

- University and organization names retain the source-script order. Mixed-script names must be wrapped in `bdi` or the `.bidi-isolate` utility when added to a sentence.
- IELTS, GRE, degree abbreviations, email addresses, URLs, source IDs, code, and keyboard shortcuts retain LTR order. `code`, `kbd`, `samp`, and `[data-source-id]` are isolated globally.
- Dates used as chronological chart axes run from earlier to later in the chart's documented direction. A chart may remain LTR when reversing it would change the time-series meaning; surrounding labels and legends still follow the page direction.

## Visuals that do not mirror

- The Apply Jet mark is a direction-neutral brand asset.
- Photographs, source-document previews, and document page geometry are not mirrored because doing so would falsify the source artifact.
- Decorative public-site compositions can retain fixed physical coordinates when they represent a single illustration rather than navigation or sequence. Controls and directional symbols inside those compositions still mirror.

These are implementation exceptions, not permission to force whole cards, tables, drawers, or page regions into LTR.
