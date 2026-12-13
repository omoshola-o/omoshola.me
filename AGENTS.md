# Mandatory agent rules

- Mission: turn personal portfolio into a useful, independent creator and knowledge hub. Curiosity is the editorial lens; topic categories are filters, not restrictions. Do not position the owner as an expert in every field.
- Preserve Astro 5, Tailwind 4, MD/MDX, Vercel, Pagefind and existing theme/layout conventions unless a documented technical blocker requires a narrowly scoped change. No framework rewrite, generic SaaS dashboard aesthetic or UI kit migration.
- Preserve current Atkinson assets, CSS variables, actual type hierarchy, light/dark toggle, spacing rhythm, max-w-3xl reading column, accessible focus styles and reduced motion. Audit actual rendered typeface before modifying CSS: body currently uses font-mono despite self-hosted Atkinson declarations.
- Keep all original photographs. Inventory and reuse intentionally; don't substitute stock or AI images for real experiences. Never imply a photo depicts an unrelated event. Keep unused originals as image assets, not public article archives.
- Delete all unapproved articles from source and generated outputs; no archive or draft copies. Do not rewrite existing Git history without separate explicit authorization. Existing ZIP, historical deploys, caches and clones may still contain old content; report these separately.
- Never create filler content, synthetic research, fictitious downloads, staged reviews, fabricated metrics or invented social profiles. No public coming-soon cards or empty navigation destinations. Use honest empty states where a permanent route is necessary.
- No credentials page, CV, academic status badges, employer biography, corporate product pitch or company launch promotion. Keep author identity and attribution. Storrque and Orstro are not part of this launch.
- No mandatory email gate for free resources. Explicit opt-in, confirmation, unsubscribe and privacy controls; never sell subscriber data or silently repurpose it for unrelated company marketing.
- No secrets in client JS, git, logs, generated HTML, or public files. Server endpoints validate, rate limit, enforce authorization where appropriate and fail truthfully.
- Reuse components and a single source of content truth; no duplicated static content across views. Progressive enhancement; accessible mobile experience first.
- Run clean build, lint, content checks, browser and integration tests. Report actual outcomes only. Do not change unrelated local work, delete .git, or push/deploy/send campaigns without authorization.

## Owner updates — 13 December 2026

- Keep all work and introduced services free. Do not create paid accounts, enable paid plans or accept charges. Verify any free-tier limits before optional integration activation.
- Keep the owner’s email only on Contact me as a plain address with Copy email. Remove email-app/webmail launch links and email social/share items. Other contact, correction and privacy entry points lead to /contact/. No email-delivery account is required for the plain-address flow.
- Keep interface copy concise. Avoid explaining obvious actions; retain only information that affects a meaningful decision or truthful delivery status.
- Main navigation order is Resources, Writing, Contact me. Keep one compact email section with the plain address and copy action; do not restore a repeated contact-address section.
- The owner authorized production replacement and Git push on 13 December 2026. Release to the existing omoshola.me project; future unrelated deployments, purchases and campaigns still require authorization.
- Social profiles use accessible icons only, including Instagram at https://www.instagram.com/omoshola__/ and owner-supplied TikTok at https://www.tiktok.com/@morshola.me. Do not remove creator platforms because visitors arrive from them.
- The owner removed the Privacy page and its links. Keep hosting/provider implementation details in private project documentation. Optional audience collection stays disabled until separately configured. Human RSS navigation goes to /rss/; /rss.xml remains the machine-readable feed.
