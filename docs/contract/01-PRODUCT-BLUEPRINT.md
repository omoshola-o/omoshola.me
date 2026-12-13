# Product blueprint

## Purpose and experience

Instagram discovers the person; omoshola.me delivers value; voluntary email subscriptions create an ongoing relationship. The site is not a CV, company funnel, generic blog or store. Visitors should find the item mentioned in a social video within two taps. The audience can include anyone curious about technology, business, society, culture, money, innovation and building things. No compulsory niche or posting cadence.

### Public information architecture

| Route | Purpose | Launch rule |
|---|---|---|
| / | Mobile-first creator hub and editorial home | Always visible |
| /resources/ | Searchable library of guides, PDFs, templates, datasets and checklists | Honest empty state until real resources exist |
| /resources/[slug]/ | Resource landing page and optional download | Only published, verified files |
| /posts/ | All published writing, chronological or curated | Four approved articles initially |
| /posts/[...slug]/ | Existing article routes | Preserve retained paths |
| /field-notes/ | Firsthand visits, conversations, event reports and reviews | Initially summit and HackNC, plus appropriate approved items |
| /lab/ | Experiments and technical investigations | Hide from main nav until populated |
| /toolkit/ | Personally used or clearly labeled researched tools | Hide until populated |
| /series/[slug]/ | Related work across formats | Only real series |
| /links/ | Compact link-in-bio view for campaign traffic | Same data as home; no separate branding |
| /about/ | Minimal personal intro | Footer |
| /collaborate/ | Focused collaboration/contact intake | Functional form or existing verified email |
| /search/ | Pagefind search across published pages | Always available |
| /privacy/ | Plain-language data use and rights/contact | Required before collecting email |
| /newsletter/ | Worth Sharing signup and expectations | Real integration only |
| /newsletter/preferences/ | Token-protected preferences/unsubscribe if not provider-hosted | No public subscriber data |

Keep RSS and sitemap. Existing tag routes may remain if populated and useful; remove empty tag pages. Canonical URLs match existing trailing-slash conventions. Do not publish empty series, lab or toolkit pages in sitemap/navigation. A single hub homepage serves desktop and mobile; /links is optional for social campaign routing and must not duplicate full article text.

## Homepage, in order

1. Compact header: Omoshola or existing wordmark, Explore (or Posts), Resources, search icon, theme switch. Mobile menu uses real buttons and keyboard/focus support. About and collaboration move to footer or Explore menu.
2. Human introduction: existing portrait, H1 “Hi, I’m Omoshola.” One sentence: “Curious about how things work, why they matter, and what we can build from them.” Social links: Instagram (verify exact handle), X, GitHub, LinkedIn, email; only verified links. No credential or company links. Mobile avatar 72–96px, desktop approximately 112px; not a huge hero.
3. Featured / latest discovery: one actual published item, compact image with title, type and one-line benefit. Pin via metadata, not hardcoded duplicate content. Campaign links can target the actual item. Initially use one of the four retained stories, never a fictional Meta review.
4. Worth Sharing: “Useful discoveries, research, resources and things I’m learning — straight to your inbox.” Email-only form, button “Keep me in the loop.” Caption “Occasional emails. Unsubscribe anytime.” Clearly link privacy. No false subscriber counts or publication cadence.
5. Explore: compact accessible 2-column grid on medium screens and 1 or 2 columns on mobile depending on label fit. Resource Library, Field Notes, Writing, Collaborate; add Lab and Toolkit when populated. Each link has short benefit description. No card within card or redundant CTA.
6. Latest: at most 3–5 real items, small thumbnails, type, date, title, useful summary; link to full collection. Do not repeat featured item. Avoid infinite feed.
7. Footer: short identity, About, Contact, Privacy, RSS, social links, copyright. No credentials or corporate plugs.

### Visual rules

Keep exact existing theme tokens: light background #fdfdfd, foreground #282728, accent #006cac, muted #e6e6e6, border #ece9e9; dark background #212737, foreground #eaedf3, accent #ff6b01, muted #343f60bf, border #ab4b08. Reuse current CSS, typography, theme toggle and border conventions. Use photography as editorial accents, not full-screen backgrounds. Aim for calm, compact, generous but not excessive spacing. No gradients, oversized hero, new font packages, arbitrary palette or busy animations. Preserve theme tokens while choosing accessible foreground/background pairings; audit contrast, especially small accent text. Avoid excessive borders, generic icon cards and repeating newsletter CTAs. Social in-app browsers must work without popups or third-party JS dependence.

## Resource library

Filters: topic (dynamic tags, not fixed editorial limits), format (PDF, guide, template, checklist, dataset, code, directory, other), optional search. URL query state; clear filters; stable sorting by latest or curated. Results include title, specific user benefit, format, published/updated date, image if genuine, file size only if measured. Landing page includes who it helps, what is inside, provenance/method, limitations, citations, related items, version and direct download. Downloads open without signup. HTML summary is indexable and accessible. If none exist, say “No downloadable resources published yet. Explore the field notes and writing in the meantime.” No dummy items.

## Writing and field notes

Keep narrative, photos and voice of the four retained stories. Each has a clear title, dates, author, actual photography, share links, related entries and optional newsletter form after body. Distinguish personal observation, opinion and research findings. Field Notes is a filtered view of the same content, not a second copy. Use series only when real multiple related entries exist; optionally show sequence. A gadget unboxing belongs here as a firsthand experience and may link to a future buyer guide only after it exists.

## Minimal About copy

“Hi, I’m Omoshola. I explore ideas, build things, and share what I discover. This site is a collection of experiences, useful resources, experiments and perspectives. If something here helps you learn, build or think differently, it’s doing what I intended.”

Use one original portrait or candid photograph, a contact link and no résumé.

## Collaboration

Copy: “Working on something interesting? I’m open to thoughtful conversations, research, experiments and collaborations.” Fields: name, email, topic, message, optional link. No mandatory account, phone number, attachments or marketing opt-in. Confirmation only after successful delivery/storage. Private inbox and anti-spam. If backend missing, use verified existing email link, not nonfunctional form.

## Analytics and measures

Measure visits to hub, outbound resource clicks, successful download requests where observable, signup starts/confirmed subscriptions, return visits in aggregate, collaboration submissions. No raw emails in analytics. No invasive tracking, fingerprinting, arbitrary follower goals or public dashboard counts. Use existing Vercel analytics with appropriate disclosures and consent where applicable. UTM values are allowlisted and length-limited; avoid collecting arbitrary URL query data. Review monthly: which resources are used, what questions recur, what is worth creating next.
