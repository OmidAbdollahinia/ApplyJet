# Step 05 — Global Chrome and Navigation

```text
Implement Apply Jet’s global public navigation, dashboard shell, and shared page chrome using the established tokens and bespoke icon system.

Public announcement strip:
- Height: 28px desktop, 32px mobile.
- Midnight-950 background with dark-secondary text.
- Centered 12px metadata type.
- Copy remains the explicit product-vision and illustrative-data disclosure.
- No animation, marquee, or close control.

Public header desktop:
- Height: 72px.
- Container: 1200px.
- Logo area uses the bespoke mark plus localized wordmark.
- Primary nav: Product, How it works, Funding, Resources, About.
- 16px text, weight 500, 28px gaps.
- Active item uses ink-950 plus a 2px cobalt underline offset 10px; inactive items use ink-700.
- Right cluster: language switcher, then primary demo CTA.
- Header begins transparent or canvas-aligned according to hero context; after scroll it becomes rgba(255,255,255,.88) with 16px backdrop blur and a 1px line.
- Sticky behavior must not shift content.

Public header mobile:
- Height: 60px.
- Show mark, localized wordmark, language control, and menu button.
- Hide desktop nav and primary CTA.
- Menu opens a full-width sheet below the header, not a tiny dropdown.
- Sheet uses 20px horizontal padding, 18px navigation text, 16px row gaps, and one full-width primary demo CTA.
- Show the current route and preserve scroll lock, focus trap, Escape close, and focus restoration.

Language switcher:
- Display “EN” and “فا”, never a flag.
- Minimum 40 × 40 desktop, 44 × 44 touch.
- Preserve the equivalent current route.
- Make the target language unambiguous through aria-label.

Dashboard desktop shell:
- Expanded sidebar: 248px.
- Collapsed sidebar: 76px.
- Topbar: 68px.
- Sidebar background: midnight-950.
- Main canvas: canvas token.
- Sidebar has logo, applicant context, primary navigation, secondary reference links, collapse control, and help at the bottom.
- Selected row uses a dark-raised surface, white text, and a 3px logical-start cobalt indicator.
- Rows are 44px high with 12px horizontal padding and 10px gaps.
- Section labels are 11px metadata type with 16px inline padding and dark-secondary color.

Dashboard topbar:
- Logical-start: mobile menu when needed, breadcrumbs on detail routes.
- Center or flexible area: 360–520px command/search trigger.
- Logical-end: current cycle, notifications, language, applicant avatar.
- Search trigger shows the command icon, localized placeholder, and platform-correct shortcut.
- Do not visually compete with page content.

Dashboard mobile:
- Replace the sidebar with a 60px topbar and modal navigation sheet.
- Keep the current page title visible.
- Keep only menu, title, notifications, and avatar in the bar.
- Search/command becomes a full-width control beneath the page title where relevant.

Breadcrumbs:
- Maximum four visible levels.
- Collapse middle levels on mobile.
- Use bespoke inline-direction chevrons that reverse in RTL.
- Current page is text, not a link.

Footer:
- Four-column desktop, two-column tablet, one-column mobile.
- Include brand promise, product links, resource links, trust links, and explicit demo status.
- Do not render non-functional social icons.

Acceptance criteria:
- No navigation item wraps at 1280px in English or Persian.
- Every interactive target meets touch-size requirements.
- Sticky states do not cause layout shift.
- Mobile sheets are keyboard accessible.
- Current location is always visible.
- Public and dashboard chrome clearly belong to the same brand.

Run complete route and automated verification and commit this pass separately.
```

