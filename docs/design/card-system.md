# Ops Surface — card redesign

Baseline: 3906eaa704235d6dfa796cb3004b617fdba1a892. Approved source inventory: 9 content routes, /404 and 51 product detail states. Existing React/TypeScript/Vite/Tailwind, Aurora/Graphite/Forest light and dark. No route, data, navigation, label, metadata or functional changes intended.

## Research and design principles
Original treatment informed by developer platform bento cards, observability dashboards, infrastructure analytics and fintech UI research: https://dribbble.com/shots/27484031-Dark-Mode-Bento-Card-UI-for-Developer-Platform ; https://dribbble.com/shots/27684826-Observability-Platform-Dashboard-UI-Design ; https://dribbble.com/shots/27617383-Prism-Infrastructure-Analytics-Data-Storage-Dashboard . Patterns: solid layered surfaces, hairline borders, restrained elevation, modular groups, tabular metrics, semantic status, monospace identifiers, purposeful icons, aligned footers, bounded hover, stable loading, evidence callouts. No copied artwork or code.

## Primitives
Use ops-card (or cardClass) on native elements; variants compact, inset, feature, metric, technical, callout, error, overlay, loading, empty; interactive and row modifiers. Header/body/footer/title/description/icon/status/media slots. Existing Button, badges, ProductMark and typography remain canonical. 16px radius, 12px compact, 8px row; 16–24px typical padding; existing responsive utility grids; 180ms feedback, reduced motion. Surface/elevated/bg/line/ink/muted/accent/warn/danger are existing palette channels. No new brand colors. Native link/button actions and visible focus; code scrolls locally. Static surfaces do not lift.

## Coverage
Home: foundation rows, principles, stats and loading, terminal, orbit, trust/decision cells, CTA, full catalog/domain/metric/rows. Projects: overview, category, filter/toolbar, grid/list product and infrastructure, empty/evidence. Detail drawer: availability, dependencies, contracts, README, contribution, metrics. About: mission/vision, values, practices, founder/contributors, community. Blog: lead/standard/related cards, code, callouts, source. Contact: channels, form, privacy/security/error/ready, steps/code/support. 404: technical panel. Shared command and theme overlays, reusable legacy project card/skeleton. Navigation and decorative illustrations remain outside card refactor; existing hero terminal/orbit/CTA demos remain functional.

## Acceptance
Compare pinned baseline and candidate rendered content, links, metadata and screenshot evidence using identical snapshot and offline network. Verify all routes at requested viewports across six themes, plus 51 detail states. Existing catalog gates remain. Automated checks are not a manual screen-reader audit or blanket WCAG certification.

## Visible hierarchy refinement

The first release intentionally unified implementation but before/after evidence showed the catalog and editorial cards were visually too similar. The follow-up uses canonical product-colored top rails, vertical identity headers, more prominent product titles, separated status/source footers, stronger theme-derived surface contrast, domain icon containers and structured directory/editorial headers. No new content, colors, routes or actions. Computed-style assertions verify the catalog hierarchy at all existing viewport/theme combinations in addition to the original acceptance matrix.
