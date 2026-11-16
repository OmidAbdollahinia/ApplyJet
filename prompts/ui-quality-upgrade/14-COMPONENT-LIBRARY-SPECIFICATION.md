# Step 14 — Complete Component Library

```text
Complete the reusable Apply Jet component library and its design-system documentation. Do not introduce additional visual styles beyond the established blueprint.

Buttons:
- Variants: primary, secondary, quiet, destructive, and link.
- Sizes: small 36px, medium 44px, large 52px.
- Horizontal padding: 14, 18, 22px respectively.
- Icon gap: 8px.
- Loading preserves width and replaces the leading icon with a 16px spinner.
- Disabled uses 45% visual emphasis but maintains readable contrast.
- Primary buttons: cobalt-600, white text; hover cobalt-700; active translateY(1px), no scale.

Icon buttons:
- 40px desktop, 44px touch.
- Always have accessible names and tooltips when meaning is not visible nearby.
- Destructive actions require text in menus or confirmation dialogs.

Cards and panels:
- Variants: flat, bordered, raised, selected, dark, and tinted.
- Default card never combines gradient, shadow, thick border, and illustration.
- Selected card uses cobalt border/ring plus explicit selected label.
- Clickable cards use an internal stretched link without making secondary actions invalid.

Badges:
- Types: neutral, current, verified, attention, risk, future, simulated.
- Height: 24px standard, 20px compact.
- Use icon plus text for attention and risk.
- Never use a badge for a sentence.

Alerts:
- Types: information, success, warning, error, human review, demo disclosure.
- Anatomy: 20px signature icon, title, message, optional action, optional dismiss.
- Maximum width follows parent; no floating toast for blocking information.

Tooltips:
- Maximum 280px.
- Delay: 400ms pointer, immediate keyboard focus.
- Never contain essential information or interactive controls.
- RTL-aware placement and Escape dismissal.

Menus and popovers:
- Minimum width 200px; maximum 320px.
- Row height 40px.
- 8px internal padding.
- Selected/check state visible.
- Keyboard arrows, Home, End, Enter, and Escape work.

Dialogs:
- Small 480px, medium 640px, large 880px.
- Maximum height calc(100vh - 48px).
- Header and footer remain visible when content scrolls.
- Mobile becomes a bottom sheet or full-screen dialog according to task complexity.
- Confirmations state the object and consequence precisely.

Drawers:
- Evidence drawer: 520px desktop.
- General inspector: 440px.
- Mobile: full width and full height.
- Overlay uses rgba(6,20,38,.48).

Tabs:
- Use only for sibling views sharing context.
- Height: 44px.
- Selected state uses text plus 2px indicator.
- Mobile uses scroll only when labels remain visible; otherwise use a section switcher.

Tables:
- Header 44px; row 52px compact or 64px standard.
- Sticky header when more than eight rows.
- Numeric columns align to logical end.
- Row actions appear consistently at logical end.
- Responsive alternative is defined per table, not generic card conversion.

Progress:
- Linear progress includes label and value.
- Journey progress shows named current stage.
- Circular progress is reserved for compact summaries, never primary navigation.
- Skeleton shapes match final geometry.

Other required components:
- avatar;
- breadcrumb;
- pagination;
- filter chip;
- segmented control;
- command item;
- timeline item;
- task row;
- metric block;
- evidence row;
- source citation;
- empty state;
- offline state;
- error boundary;
- toast;
- loading skeleton.

Document every component at /design-system in English and Persian with:
- anatomy;
- variants;
- states;
- spacing;
- accessibility behavior;
- RTL example;
- one correct usage;
- one misuse warning.

Acceptance criteria:
- Product pages no longer invent local button, badge, control, or panel styles.
- Components expose typed variants rather than arbitrary class strings.
- All interactive components work with keyboard and touch.
- Visual states are tested in light and dark contexts.

Run all verification commands and commit the library separately.
```

