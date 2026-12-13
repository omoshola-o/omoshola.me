# Acceptance and release checklist

## Gate 0 — baseline
- Inventory source routes, four approved posts, all 20 original images, current themes, external config and existing test/build failures. Check local git status. Use actual repo, not bundled dependencies. No production deployment.

## Gate 1 — migration
- Exactly four approved article files remain in `src/content/blog`; other 15 deleted, not drafts/archives. Verify title and URL for each; retained article content and photos render. No unwanted title, excerpt or slug in built HTML, RSS, sitemap, Pagefind, tags, metadata or related cards except explicit 410 rules. Old paths return 404/410; credentials route gone. No CV data referenced. All 20 original image files retained with hashes unchanged; derivative image assets optional. No fake resources.

## Gate 2 — user experience
- Home mobile-first: recognizable existing theme, minimal profile, real featured item, resource link, newsletter (only when configured), exploration and curated latest. Existing design tokens and theme preference persist. In 2 taps from home, find a published item or download. /links same content source. Filters work, reset, share URL, handle empty state. Search returns only actual current content. About minimal. Collaborate works or verified contact fallback. All links functional. Test mobile/social in-app and desktop, both themes, keyboard, no horizontal overflow, accessible forms, contrast and focus. Original photography correctly contextualized. No credentials, unnecessary company mentions or filler content.

## Gate 3 — backend and privacy
- Test invalid, valid, duplicate, rate-limited, provider failure and unconfigured subscriber requests; double opt-in verified using sandbox test accounts; unsubscribe and suppression tested; webhook signature and replay checks if applicable. No PII leaked in logs, HTML, search, analytics, preview environments or API responses. Resource download without email. Contact success/failure tested with sandbox; no unwanted marketing opt-in. Privacy accurately reflects actual providers and data flow; owner approval before launch. Environment example documented. No secrets committed.

## Gate 4 — editorial and build
- Content schema and checks pass; real artifacts validate links, sizes, checksum and version. No drafts in published index. No fabricated content. Run `npm run lint`, `npm run content:check`, `npm run build`, `npm run preview` or adapter-equivalent, endpoint integration tests and browser smoke tests. Test generated deployment artifact. Record commands, exit codes, unresolved baseline failures and manual checks. Use Playwright/axe or equivalent if practical; report real test results and limitations, not assumed pass. Check broken links, canonical, sitemap, RSS, OG, 404, Pagefind. Review performance on mobile. Use screenshots before/after for owner review.

## Gate 5 — release and operations
- Provide changed file manifest, decisions/ADRs, implementation status by phase, screenshots, exact environment variables and provider setup, publishing and correction workflows, subscriber export/delete procedures, monitoring, rollback plan using clean content set, and unresolved blockers. Do not deploy or send real campaigns without owner approval. After authorized release, verify removed URLs, search results, cache behavior and live subscription path; optionally request search engine removal of outdated snippets. Historical copies outside control are not guaranteed erased. Do not restore deleted content during rollback. Owner must approve any real provider fees, domain DNS changes, privacy wording and sending identity.

## Definition of done
A useful functioning personal hub, not just a visual prototype. Four authentic stories, no unwanted public content, all original photos preserved, searchable resources infrastructure with honest empty state, direct resource access, minimal identity, functioning or explicitly disabled audience integration, clear editorial rules, documented operational controls and reproducible verified build. Later phases must be marked honestly if credentials or scope prevent implementation. No false claims of completion.
