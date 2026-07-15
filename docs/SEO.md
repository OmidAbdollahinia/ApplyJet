# SEO Architecture

- Server-rendered, locale-prefixed public routes.
- Canonical and reciprocal `hreflang` metadata through shared helpers.
- Sitemap includes public English and Persian pages; demo workspaces are excluded through `robots.txt`.
- Organization structured data appears on the homepage.
- Guide routes use original, explicitly illustrative content and internal links.
- Future article records should add visible breadcrumbs and matching Article schema from a typed content model.

The placeholder origin is `https://applyjet.example`; replace `siteUrl` in `lib/seo.ts` when a production domain is decided.
