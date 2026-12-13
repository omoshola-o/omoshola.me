# Local use and release operations

## Local use

Use Node 22.18 or a supported Node 22 release (Vercel function runtime nodejs22.x).

```sh
npm ci
npm run lint
npm run content:check
npm test
npm run build
node scripts/content-check.mjs --built
npm run preview
```

Open http://127.0.0.1:4321. In another terminal run `node scripts/http-check.mjs`. The artifact preview forces VERCEL_ENV=preview, sets SITE_URL to its loopback origin, and never sends email. It uses the built Vercel function, not an alternate successful API implementation. `npm run dev` is useful for editing; Pagefind is available in the built preview.

`npm run photos:build` regenerates only metadata-stripped derivatives and the manifest. Original hashes must match. Never add an excluded image to a page.

## Configuration

The tracked .env.example has no secrets. Copy it to ignored .env for local configuration where appropriate; never commit real values, copy production subscriber data into preview, or use PUBLIC_ credential variables.

| Variable | Requirement |
| --- | --- |
| SITE_URL | Exact canonical production origin, https://omoshola.me; used for same-origin form validation |
| VERCEL_ENV | Vercel-supplied; collection runs only for production, never preview/development |
| NEWSLETTER_ENABLED | false until sender/privacy approval and sandbox tests; true to show signup on the next build |
| BUTTONDOWN_API_KEY | Newsletter-specific API token with subscriber access; token selects newsletter, no list ID required |
| CONTACT_ENABLED | false for plain-email fallback; true after verified sender/inbox and tests |
| RESEND_API_KEY | Server-only key with permission to send from the verified contact domain |
| CONTACT_FROM | Verified sending identity, e.g. approved name and address on the owner's verified domain; no user input |
| CONTACT_DESTINATION | The owner's verified private inbox; never an arbitrary submitted destination |
| UPSTASH_REDIS_REST_URL | Dedicated/private Redis REST URL used by both integrations |
| UPSTASH_REDIS_REST_TOKEN | Matching server-only token; preview must not receive production credentials |
| RATE_LIMIT_SECRET | Random secret of at least 32 characters, distinct per environment; generate using openssl rand -hex 32 |
| PUBLIC_ANALYTICS_ENABLED | false by default; true only after privacy review and actual provider verification |

Changing build-time form flags requires rebuilding static pages. Runtime credentials/flags must match the build. If runtime configuration disappears, API returns 503 and never claims success.

## Buttondown setup and blocked checks

1. Owner chooses/creates the Worth Sharing newsletter and approves any plan fee. Obtain a newsletter-specific subscriber-access API key. Do not use an administrator key where a scoped token works.
2. Owner approves sending name/address, reply address, postal/footer details and privacy wording. Configure sending-domain DNS (SPF, DKIM and DMARC) exactly as the provider instructs; no DNS changes were made here.
3. Keep double opt-in enabled. Test account eligibility and provider limits. The adapter explicitly sends type=unactivated; it does not request regular or use collision-upsert headers.
4. In a separate owner-controlled sandbox, verify a new test address receives confirmation, remains unactivated before click and becomes regular only after click. Verify unsubscribe, provider-hosted preferences, blocked/suppressed states, and duplicate requests. No actual provider sandbox was available in this task.
5. Confirm confirmation mail and every newsletter include functional unsubscribe/preferences links. This site deliberately has no public subscriber lookup or custom preference tokens.
6. For a previously suppressed person who asks to return: verify identity, record fresh consent in the provider, follow provider confirmation instructions and never silently reactivate or bulk import. The website's generic response does not promise another email to existing records.
7. Review consent metadata (server timestamp, policy version, source, personal-newsletter purpose). Decide pending-confirmation retention, configure an appropriate deletion process, and verify exports retain necessary consent evidence.
8. Only after the owner authorizes activation and all sandbox checks pass, set credentials, Redis and NEWSLETTER_ENABLED=true in production and rebuild.

Provider references checked during implementation: [create subscriber](https://docs.buttondown.com/api-subscribers-create), [retrieve subscriber](https://docs.buttondown.com/api-subscribers-retrieve), [double opt-in](https://docs.buttondown.com/double-opt-in), [portal](https://docs.buttondown.com/portal), [authentication](https://docs.buttondown.com/api-authentication). Account capabilities and limits still require owner-side verification.

## Contact setup and blocked checks

Verify the existing email remains the preferred inbox. To enable the optional form, configure a Resend domain and approved sender, key and fixed CONTACT_DESTINATION. Test only isolated owner-controlled recipient addresses, provider failures, idempotent retries and reply-to behavior. Provider acceptance is reported as accepted for delivery, not proof of delivery. Check bounces in the provider dashboard. No Resend contact email was sent during this task; a separate owner-only Cal.com test generated real request/invitation/cancellation emails. [Resend send-email reference](https://resend.com/docs/api-reference/emails/send-email), [idempotency](https://resend.com/docs/dashboard/emails/idempotency-keys).

## Subscriber access, export, deletion and retention

Use the provider dashboard with owner-only access and MFA. No dashboard account is built into the public site. Verify the requester owns the address before exporting/deleting anything. Export the individual subscriber and consent/status history through the provider; deliver privately, never through public downloads or analytics. Delete requested PII from provider and exported copies; retain only the minimum suppression information needed to respect opt-out where appropriate. Do not remove suppression to trigger an unwanted re-subscribe. Review provider delivery-log retention and backup policies; record actual settings in the privacy page before enabling collection. Purge local exports promptly after the request. Revoke a compromised key immediately.

Rate-limit hashes expire in ten minutes, accepted-request hashes in 24 hours, locks in one minute. They contain no raw address or message. Contact content lives in the fixed inbox/Resend, not Redis; review at least annually, normally deleting within twelve months of the last exchange. No newsletter enrollment follows a contact request.

## Deployment to the verified existing project

The owner authorized production replacement and Git push on 13 December 2026. The verified target is omosholas-projects-10b6f87c/omoshola.me (project prj_CLrwyeXDytOBg9p08ovvHiXkkMod), on the free Hobby plan, bound to omoshola.me and connected to omoshola-o/omoshola.me, production branch main.

1. Review screenshots, changed-file inventory, editorial disclosures and photo permissions. Approve privacy wording/sending identity before enabling collection. Review known blockers in IMPLEMENTATION-REPORT.md.
2. Keep both collection flags and optional analytics false for a release using the current functional plain-email/RSS fallback. Credentials are not required for reading, search, filters or photography.
3. Review and commit the complete clean content set on overhaul/discovery-hub. Ensure the fifteen deletions and all new scripts/assets are included. Run git diff --check and inspect git status; no .env, logs or generated output should be staged. Do not rewrite history.
4. Use the existing Vercel project for omoshola.me (this checkout is now linked). The account/project/domain were verified for this release. Configure Node 22.x, install command npm ci, build command npm run build, Astro framework, no custom Output Directory overriding the adapter. This build produces a Vercel Build Output API artifact in .vercel/output.
5. Run the full validation commands above from a clean install with intended production build flags. For a private preview, use nonproduction environment and no production credentials. Protect previews in Vercel; they must never expose production subscriber data.
6. After authorization, deploy through the owner's existing Git/Vercel workflow, with npm run build as the build command. For a CLI prebuilt release, the exact sequence below links the owner-verified project, pulls its environment without printing values, uses Node's env-file loader for the custom build, and publishes that artifact. Run it only after the separate production authorization. Do not run vercel build after the custom build and replace its finalized search/CSP output.

   ```sh
   cd "/Volumes/T9/30-personal/Documents/personal media engine/omoshola.me"
   npx vercel login
   npx vercel link --yes --scope omosholas-projects-10b6f87c --project prj_CLrwyeXDytOBg9p08ovvHiXkkMod
   npx vercel pull --yes --environment=production
   npm ci
   npm run lint
   npm test
   VERCEL_ENV=production node --env-file=.vercel/.env.production.local --input-type=module -e 'import {execFileSync} from "node:child_process"; execFileSync("npm", ["run", "build"], {stdio:"inherit", env:process.env});'
   npx vercel deploy --prebuilt --prod
   ```

   For this project, use vercel link --yes --scope omosholas-projects-10b6f87c --project prj_CLrwyeXDytOBg9p08ovvHiXkkMod. Never print or commit the pulled environment file. Vercel's [pull](https://vercel.com/docs/cli/pull) and [deploy](https://vercel.com/docs/cli/deploy) references describe the remote configuration and prebuilt flow.
7. Verify the deployed artifact includes pagefind/pagefind.js, four article directories, sitemap/RSS and CSP headers from .vercel/output/config.json. No credentials route, removed article output or excluded-image placements.
8. Check home, links, search and resource empty state on an actual phone/Instagram browser. Test all fifteen removed URLs for 404, retained canonical URLs for 200, both themes, outbound email, security headers and network requests. If collection is enabled, use owner-approved test accounts to verify actual confirmation, unsubscribe and contact delivery.
9. Verify domain/CDN caches and search results after release. Search engines and historical deployments can retain prior snippets/content; request removal through the owner's Search Console if desired. No such external deletions occurred.

## Monitoring

After release, check Vercel function errors/503/429 rates, provider delivery failures and confirmation/suppression health without logging request bodies or addresses. Check uptime and a Pagefind query after each release. Review actual aggregate usage monthly if analytics is approved; no synthetic dashboard counts exist. Alerting/monitoring accounts are not configured by this implementation.

## Rollback

Roll forward with a corrected clean-content build whenever possible. If reverting code, keep the four-story allowlist, removed routes, photo exclusions and cleanup/validation scripts. Never promote a historical deployment or reset to pre-migration source that restores unwanted articles or CV positioning. Rebuild, run content checks and verify removed URLs. If collection misbehaves, set its flag false, revoke compromised credentials if relevant, rebuild and use plain email/RSS. Do not restore deleted articles to recover a layout.

## Editorial publishing and corrections

Git/MDX is the initial owner-only publishing system. See EDITORIAL-WORKFLOW.md. No public admin, upload surface, account system, feedback inbox or paid products were added. Those require a separately approved need and an authenticated architecture, not placeholder routes.


## Browser verification

The implementation used the installed Playwright skill wrapper (CLI 0.1.26) and isolated axe-core 4.14.1, without adding a runtime browser/test dependency to the site. Start the artifact preview first, then:

```sh
bash /Users/omoshola/.codex/skills/playwright/scripts/playwright_cli.sh open http://127.0.0.1:4321/ --headed
npm exec --yes --package=@axe-core/cli@4.14.1 -- axe --version
node scripts/discovery-contact-check.mjs
node scripts/browser-check.mjs layout
node scripts/browser-check.mjs accessibility
node scripts/performance-check.mjs
```

Browser output and screenshots are kept in ignored output/playwright/. The accessibility script discovers axe in npm's isolated cache, or accepts AXE_SOURCE. It checks WCAG 2 A/AA, 2.1 AA and 2.2 AA tags. It does not replace screen-reader or physical-device testing. The performance script is a Chromium simulation, not real Instagram/iOS or field data.

Enabled form templates were additionally built locally with isolated .test addresses/dummy keys and both feature flags true, then tested with `AXE_SOURCE=<path-to-axe.min.js> node scripts/form-check.mjs`. Artifact preview forcibly disables delivery regardless of those flags. Those tests verify required consent, labels, error recovery, no outbound requests and 503 responses, not live provider success. The final artifact was rebuilt with both flags false and the working plain-email/RSS fallback. Do not use a production key or real recipient to repeat a UI-only test.

The exact trusted-host list in astro.config.mjs includes the canonical domain and loopback port 4321. If changing a domain or preview port, update and test that list while preserving exact SITE_URL origin validation.


## Contact and booking follow-up

Main navigation is Resources → Writing → Contact me on desktop and mobile. Contact is at /contact/; /collaborate/ redirects there. The email appears only on Contact me as plain text with a copy action and manual-selection fallback. There are no native email-app/webmail launch links or email social/share entries. Correction links lead to /contact/. The owner removed the Privacy route and its public links; collection remains disabled. No mail-client calibration or paid service is needed. CSP form-action is restricted to self.

The unconfigured draft form and its helpers have been removed. The optional server-delivery form stays hidden unless its full existing configuration is enabled; Resend remains disabled. Any later integration must meet the owner's free-only requirement. Read the remaining optional contact/newsletter configuration gates above without treating those services as necessary for the current plain-email flow.

Cal.com with Outlook is the selected booking provider. The saved event https://cal.com/omoshola-owolabi-ccqro7/intro is the default in src/utils/booking.ts; optional BOOKING_ENABLED/BOOKING_URL build variables override it. Set BOOKING_ENABLED=false and rebuild to hide scheduling. Booking needs no website API key, Redis or Resend credentials.

One owner-only request was submitted and cancelled. Pending/cancellation email delivery and slot blocking/release were verified. The owner confirmed approving the test, verifying the approval-first flow. Remaining calendar/Zoom access, busy-calendar and rescheduling checks are in CONTACT-AND-DISCOVERY.md. During authorized deployment, retain the public booking defaults or set the two variables from .env.example; test /contact/ and the /collaborate/ 308 alongside the release checks above.

## Release file cleanup

Unused legacy PostCard, PrevNextNav and ScrollProgress components and unused dayjs/reading-time dependencies are removed. Do not reintroduce deleted articles, stale generated Pagefind data, credentials/CV/like code, or email-launch helpers. A clean install and the build cleanup script produce a fresh artifact. Keep original photo assets and the project’s font/theme foundation. Current source belongs on main; use a normal fast-forward push, never force-push or reset historical content into production.
