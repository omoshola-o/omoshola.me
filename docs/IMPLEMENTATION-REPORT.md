# omoshola.me implementation report

13 December 2026. Implementation complete for the available environment; authorized production release follows the verified Git/Vercel path. The owner authorized production replacement and Git push on 13 December 2026. Release verification is recorded in the final deployment receipt under ignored output/release/. Booking request/cancellation email delivery was verified with one owner-only test. The owner confirmed their approval action; remaining calendar/Zoom/rescheduling checks are listed below.

Repository: `/Volumes/T9/30-personal/Documents/personal media engine/omoshola.me`
Branch: `overhaul/discovery-hub`
Baseline: `0203860`
The release includes the complete implementation and deletions. Git history, DNS, purchases and marketing campaigns are outside this release. One labelled owner-only Cal.com booking test generated real transactional emails and was cancelled afterward.

## Result

The existing portfolio is now a mobile-first discovery hub. The original Astro/Tailwind/MDX/Vercel/Pagefind foundation, exact palette, actual monospace typography, Atkinson assets, theme preference and reading width remain. A compact introduction leads to a real discovery that rotates daily, an accessible random “Show another” button, useful exploration links and three distinct latest items. Discovery uses the same four approved stories on home and /links, with optional editorial pinning and no tracking or automatic carousel.

Four approved stories remain at their original URLs, with original bodies/titles/publication dates verified by checksums. Fifteen unapproved articles are deleted from active source and all freshly generated output. They were not archived or made drafts. Removed URLs and credentials return real 404s. CV data, credential-oriented metadata, corporate links, the placeholder newsletter form and fabricated likes are gone.

The resource library has genuine filtering/query-state infrastructure, a resource schema, landing template, evidence/source/disclosure components, measured artifact validation and ungated download links. It has an honest empty state because no real downloadable resource was supplied or approved. No filler content, subscriber data, analytics counts, research or reviews were invented.

All 20 original photographs are byte-identical. Following the owner's correction, **omoshola-avatar.jpg, omoshola-desk.jpg and omoshola-headshot.jpeg are excluded from all reuse**. Their original files remain preserved; they have no page placements or generated derivatives. The other 17 have contextual placements and 46 responsive, metadata-stripped WebP derivatives. Event photographs remain attached to their actual events.

Navigation now puts Resources first, followed by Writing and Contact me, on desktop and mobile. The email is shown only on Contact me as plain text with Copy email; the repeated direct-address section is removed.

The owner’s contact follow-up is also implemented: /contact/ offers a plain email address with Copy email and a real Cal.com scheduling link. In the owner’s signed-in account, Outlook and Zoom connections were checked, the approved Tuesday/Thursday 18:00–20:00 America/New_York schedule was saved, and the 20-minute introductory event was set to always require approval. Pending requests reserve their slots. The public slot picker/context form and one owner-only request were tested. Actual pending and cancellation notifications reached Outlook; the test was cancelled and its slot released. The owner explicitly confirmed that they approved the test request, verifying the intended pending → owner approval → confirmation flow. [Exact settings and remaining acceptance checks](CONTACT-AND-DISCOVERY.md).

## Implementation phases

| Phase | Status | Concrete outcome |
| --- | --- | --- |
| Pack and repository audit | Complete | Read every pack document and mandatory personal-content startup. Audited routes, layout/components, content, tokens/type, photos, integrations, Git and baseline build. |
| Migration | Complete locally | Four-story allowlist, fifteen source deletions, removed CV/credentials/likes, clean generated artifact, retained hashes and real 404s. |
| Hub and collections | Complete | Home, links, writing, field notes, populated tags, search, minimal About, contact and readable RSS; /collaborate/ preserves its old URL with a 308 to /contact/. Single normalized query source; stable sorting; filters/reset/shareable URLs/empty state. |
| Resources | Infrastructure complete | Verified-only published routes, source/evidence metadata, direct downloads and checksum/MIME/size/path validation. No real resource exists yet, so no fabricated landing page is published. |
| Audience and contact | Local implementation complete; optional mail adapters await credentials | Buttondown confirmation, Resend fixed-inbox contact, Upstash limits/idempotency. Plain email and its copy/selection fallback work now; newsletter is disabled. Contact copy was trimmed following the owner’s feedback; scheduling details remain inside the provider’s picker. Real Cal.com/Outlook/Zoom setup and approval-first availability are saved; request/cancellation delivery was verified; owner approval was confirmed; remaining calendar/Zoom/rescheduling checks are open. |
| Editorial/private operations | Phase 1 complete | Git/MDX workflow, owner approval and claim ledger guidance, corrections/versioning, provider-dashboard operations, export/delete/retention procedures. |
| Browser admin and later products | Intentionally deferred | The contract makes browser CMS/admin conditional on a later owner need and managed authentication. No public placeholder admin, Lab, Toolkit, Series, feedback forum or paid product routes. |
| Release | Authorized and prepared | Vercel artifact, CSP, search, RSS/sitemap, screenshots and reproducible instructions. Live verification is the final step of this authorized release. |

## Audit findings and decisions

Baseline `npm ci`, lint and build succeeded. Lint had ten hints. The rendered body was monospace, not Atkinson; this remains intentional. Baseline Pagefind generated `dist/pagefind` after the Vercel adapter had copied static output, so the published artifact missed the search bundle. Search now builds directly into `.vercel/output/static/pagefind`, indexing only actual published bodies.

The prior like endpoint returned success without Redis and its UI retained optimistic success after network failure. Both UI and stale endpoint are removed. The prior newsletter form was a placeholder with an unsupported cadence claim; both are replaced by a gated, truthful integration.

Enabled-form tests found Astro's host validation rejecting URL-encoded submissions before the API. Explicit trusted host patterns fix that behavior while preserving both Astro's CSRF check and exact application-origin validation. HTTP regression tests also exercise Vercel-style forwarded HTTPS hosts.

[Architecture decisions](DECISIONS.md) record the provider choice, content model, deployment packaging, privacy decisions and later-phase boundaries.

## Final verification

| Check | Final outcome |
| --- | --- |
| Fresh `npm ci --no-audit --no-fund` | Exit 0; 513 packages installed using the lockfile |
| `npm run lint` | Exit 0; 0 errors, 0 warnings, 0 hints |
| `npm test` | Exit 0; 26 tests passed, 0 failed |
| `npm run photos:build` | Exit 0; 20 original hashes preserved; 17 eligible, 3 excluded; 46 referenced derivatives |
| `npm run content:check` | Exit 0; exact allowlist, retained bodies/titles/dates, schema/evidence references, images and artifact checks |
| `npm run build` | Exit 0; clean Astro/Vercel output, Pagefind and finalized CSP; post-build content validation is part of build |
| `node scripts/content-check.mjs --built` | Exit 0; 22 HTML pages, 517 internal links/assets, canonicals/OG, sitemap, four articles and no deleted references |
| `npm run preview` | Actual Vercel static artifact and built Node function served locally; collection forcibly disabled |
| `node scripts/http-check.mjs` | Exit 0; 47 checks, all 15 removed URLs 404, retained URLs 200, API validation/unavailable/method behavior, form encoding, trusted hosts and security headers |
| Browser layout/functionality sweep | Exit 0; 168 route/theme/width checks; 14 routes × 6 widths × 2 themes; no overflow, page errors or CSP violations |
| axe-core 4.14.1 | Exit 0; 32 audits across both themes, 0 WCAG-tagged violations and 0 outstanding incomplete items after rendering settled |
| Earlier enabled-form browser baseline | Exit 0; four light/dark audits, consent and preview failure handling passed before the final plain-email consolidation. Current unconfigured form is hidden; server behavior is covered by the 26 tests and HTTP checks. No live Resend delivery is claimed. |
| `git diff --check` | Exit 0 |
| Personal media workspace structure check | Entry and completion checks: no issues; no unrelated media-library edits |

Following the owner's latest email clarification, all native email-app/webmail launch links and email social/share items are removed. The owner's email appears only on Contact me as readable text with Copy email. Clipboard denial selects the address for manual copying; no-JavaScript access remains. Correction links lead to Contact me; the owner removed the Privacy route and all public Privacy links. The email-draft form/helpers are removed; the optional genuine server form stays hidden until configured. No email-service account or payment is needed for the chosen public flow.

The focused discovery/contact browser check covers all four discoveries without repeats, home/links agreement, Latest deduplication, focus/status announcements, the real booking URL, copy success, clipboard-denied selection, the alternative-time anchor and no-JavaScript readability, without outbound requests.

The browser suite also verified mobile menu/Escape, keyboard skip link, theme persistence, no-JavaScript navigation, matching home/links featured data, filter/reset/empty/back/share-URL behavior, current-content Pagefind results, zero results for a deleted-topic query, copy-link status, reduced motion, images and two-tap access.

The 26 isolated tests cover invalid and valid subscriptions, explicit consent/policy version, duplicate retries, rate limits, provider/Redis failure, preview/unconfigured refusal, body limits, honeypot, unsafe/cross-origin input, source allowlisting, existing/suppressed subscriber protection, contact validation, fixed recipient/plain-text delivery and idempotency. Four added tests cover Eastern daily boundaries, stable full rotation, pinning, random nonrepeat behavior and verified/unsafe booking configuration. Provider responses are mocked only within API tests. A separate real owner-only Cal.com test verified request/cancellation email delivery and slot blocking/release, as documented below.

The resource collection emits Astro's expected “no files found” warning because the library is deliberately empty. npm reports existing transitive deprecations for glob and @vercel/kv; no framework upgrade was introduced. No broad dependency-security audit is claimed. Sharp and YAML, already present through Astro's dependency tree, are explicitly declared as development dependencies for the build tools.

## Performance and practical limits

An earlier cold local Chromium mobile simulation used a 390×844 viewport, Instagram-like user agent, 150 ms latency, 1.6 Mbps download and 4× CPU slowdown. Measured LCP: **1,368 ms**; CLS: **0**; recorded resource transfer: **163,135 bytes**; no horizontal overflow or outbound third-party request. The resource library was reachable through the mobile menu.

This is a lab sample from an uncompressed local artifact, not real Instagram/iOS, field Web Vitals or an INP claim. Physical phone/in-app browser and screen-reader checks remain part of release review. Automated accessibility checks are not a full WCAG certification.

## Remaining blockers and owner checks

1. **Newsletter activation:** no Buttondown account/token, approved sender/domain, DNS verification or live test account was configured. Actual confirmation receipt/click, hosted preferences, unsubscribe, export/deletion and suppression behavior remain to be verified with owner-controlled sandbox addresses. The final website does not collect subscriptions.
2. **Optional contact form:** no Resend key/verified sending domain or approved delivery configuration was supplied. The owner chose a free plain address with copying, which needs none of this configuration. Resend stays optional and disabled; its direct-delivery/bounce handling remains unverified.
3. **Persistent rate limiting:** production Upstash credentials and a random RATE_LIMIT_SECRET must be configured before either optional form can run. No memory-only production limiter is substituted.
4. **Editorial review:** bodies were required to remain unchanged. Context notes explicitly identify the limits of the retained Ifa/computing historical analogy, HackNC medical/patent claims, GARP statistics/regulatory references and other firsthand interpretations. These claims were not newly fact-checked or certified by this overhaul; owner-approved corrections may be needed before release.
5. **Optional collection and image rights:** the owner removed the public Privacy page and approved this release with collection disabled. Reassess actual provider settings and sending identity before activating an optional collection flow. Identifiable-person photo permissions have not been independently verified. Original files retain their original EXIF; no GPS IFD was found, and displayed derivatives strip metadata.
6. **Identity and devices:** Instagram @omoshola__ and owner-supplied TikTok @morshola.me are included with GitHub/X/LinkedIn as accessible icons. Automated access to creator-platform profile pages is restricted; no followers or analytics are claimed. Physical phone/Instagram and screen-reader review remains.
7. **Deployment binding:** verified existing project omoshola.me (prj_CLrwyeXDytOBg9p08ovvHiXkkMod), team omosholas-projects-10b6f87c, Hobby plan. It is connected to omoshola-o/omoshola.me on main. Node 22.x and explicit npm ci/npm run build settings are configured. No paid plan was added.
8. **Cal.com live acceptance:** connected account, approved event/settings, pending dashboard state, request/cancellation emails, pending-slot blocking/release, a confirmed invitation and generated Zoom URL were observed using one owner-only test. The owner explicitly confirmed approving the request, so manual approval behavior passed. Use distinct owner-controlled host/guest identities for the remaining checks. Actual calendar entry, Zoom room access, busy-Outlook conflict exclusion and rescheduling remain untested. The test is cancelled. Exact observations and remaining checks are in CONTACT-AND-DISCOVERY.md. The public event is https://cal.com/omoshola-owolabi-ccqro7/intro; the final release receipt records the published source.
9. **External copies:** Git history, the supplied pack/ZIP, other checkouts/cloud copies, historical deployments and external/search caches were not erased. The active project and new artifact are clean; no guarantee about third-party caches is made.

There is no real downloadable resource to validate end to end. The template and schema are ready; the first approved resource must still pass actual file opening, accessibility, metadata/rights and reproduction checks before publication. No invented resource was added just to exercise a public route.

The existing social identities are linked from the owner's [GitHub profile](https://github.com/omoshola-o). Provider-specific architecture and setup references are in [operations](OPERATIONS.md).

## Screenshots and evidence

Review artifacts remain local in ignored `output/playwright/`; they are not deployed. Before screenshots show the original introduction only, preserving no removed article content.

- [Before mobile](../output/playwright/before-mobile-light.png) · [Before desktop, dark](../output/playwright/before-desktop-dark.png)
- [After mobile first screen](../output/playwright/after-mobile-first-screen.png) · [After mobile full page](../output/playwright/after-mobile-light.png) · [After mobile dark](../output/playwright/after-mobile-dark.png)
- [After desktop light](../output/playwright/after-desktop-light.png) · [After desktop dark](../output/playwright/after-desktop-dark.png)
- [Resource library](../output/playwright/resources-mobile.png) · [Search](../output/playwright/search-mobile.png) · [Retained article](../output/playwright/article-mobile.png)
- [Configured newsletter failure test](../output/playwright/configured-newsletter-failure.png) · [Configured contact failure test](../output/playwright/configured-contact-failure.png)
- [Mobile/in-app simulation](../output/playwright/in-app-mobile-simulation.png)
- [Contact mobile light](../output/playwright/contact-mobile-light.png) · [Contact mobile dark](../output/playwright/contact-mobile-dark.png) · [Contact desktop](../output/playwright/contact-desktop-dark.png)
- [Discovery/contact results](../output/playwright/discovery-contact-results.json) · [Navigation/contact HTML audit](../output/playwright/navigation-contact-audit.json)
- [Layout results](../output/playwright/layout-results.json) · [Accessibility results](../output/playwright/accessibility-results.json) · [Form results](../output/playwright/form-results.json) · [Performance results](../output/playwright/performance-results.json)

## Handoff

- [Contact, verified Cal.com settings and live acceptance instructions](CONTACT-AND-DISCOVERY.md)
- [Complete changed-file inventory](CHANGED-FILES.md)
- [Exact environment/provider configuration, deployment, monitoring and clean-content rollback](OPERATIONS.md)
- [Editorial and correction workflow](EDITORIAL-WORKFLOW.md)
- [Photo inventory and exclusions](PHOTOGRAPHY.md)
- [Original/body hash baseline](migration-manifest.json)

The local preview is available at http://127.0.0.1:4321 while its process is running. A functional release can keep collection/analytics disabled and use RSS, the plain email address and the configured Cal.com booking path, with the retained editorial/rights limitations documented above and the authorized release checks. Enabling audience collection adds the provider-specific gates above. Never roll back by restoring the deleted articles.

## Release cleanup

Removed unused PostCard.astro, PrevNextNav.astro and ScrollProgress.astro after confirming no active imports, plus the unused dayjs and reading-time dependencies. A fresh npm ci installed 513 locked packages. The production-mode build removes dist/, .astro/, .vercel/output/ and old public/pagefind/ before rebuilding; it retains only current Pagefind content. All 20 original photo hashes still match. No historical Git rewrite or archival copies of the removed articles were created.

## Final release refinements

Restored creator platform links and icon-only social navigation. The owner removed the Privacy page, all public Privacy links and provider explanations. The human RSS page lists the actual feed address and four current articles, supports clipboard/manual selection and preserves the machine XML endpoint. Internal links and feed validity are checked before publication.
