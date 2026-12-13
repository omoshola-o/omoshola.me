# Migration contract

## Exact allowlist (4)

- `src/content/blog/2025/the-night-i-told-my-friends-about-ifa-and-ai.md` — preserve current URL and body
- `src/content/blog/2025/judging-at-hacknc-2025.md` — preserve current URL and body
- `src/content/blog/2025/ieee-encs-leadership-summit-duke.md` — preserve current URL and body
- `src/content/blog/2025/garp-charlotte-ai-risk-governance.md` — preserve current URL and body

## Delete permanently from active project (15)

- `src/content/blog/2025/credit-invisible-crisis.mdx`
- `src/content/blog/2025/building-a-payment-system-that-proves-finality.mdx`
- `src/content/blog/2025/explainable-ai-financial-regulation.mdx`
- `src/content/blog/2025/building-a-memory-system-for-ai-agents.mdx`
- `src/content/blog/2025/risk-intelligence-systems.mdx`
- `src/content/blog/2025/building-cortex-a-web-cartographer-for-ai-agents.mdx`
- `src/content/blog/2024/rethinking-supply-chain-planning-with-probabilistic-ai.mdx`
- `src/content/blog/2026/too-central-to-fail-supply-chain-network-risk.mdx`
- `src/content/blog/2026/supply-chain-ai-trust-gap.mdx`
- `src/content/blog/2026/verity-the-truth-engine-underneath-xap.mdx`
- `src/content/blog/2026/agentic-memory-what-your-agent-can-do-now-part-3.mdx`
- `src/content/blog/2026/agentic-memory-what-your-agent-can-do-now-part-2.mdx`
- `src/content/blog/2026/agentic-memory-what-your-agent-can-do-now-part-1.mdx`
- `src/content/blog/2026/agentic-memory-what-your-agent-can-do-now-part-4.mdx`
- `src/content/blog/2026/xap-protocol-agent-settlement.mdx`

Do not archive or convert to drafts. Remove references from homepage, tags, related posts, RSS, sitemap, Pagefind, metadata, hardcoded cards, navigation and build caches. Remove credentials route and CV data after dependency audit. Search source for deleted slugs; no public matches except intentional 410 rules. Return 410 for removed URLs where supported, otherwise real 404; do not redirect unrelated articles to home. Preserve retained URLs, existing backlinks, titles and published dates. Clean generated dist, .astro and .vercel output using project-scoped paths, rebuild and inspect deployment artifact. Historical Git, ZIP and external caches are outside active deletion; no history rewrite without authorization.

## Photo inventory — preserve all 20 originals

- `public/omoshola-working-alt.jpg`
- `public/omoshola-thinking.jpg`
- `public/omoshola-avatar.jpg`
- `public/omoshola-headshot.jpeg`
- `public/omoshola-desk.jpg`
- `public/omoshola-working.jpg`
- `public/omoshola-focus.jpg`
- `public/omoshola-portrait-2026.png`
- `public/assets/hacknc/IMG_5169.jpg`
- `public/assets/hacknc/IMG_5168.jpg`
- `public/assets/hacknc/IMG_5170.jpg`
- `public/assets/friends-gathering/IMG_2123.jpg`
- `public/assets/garp-charlotte/IMG_4710.jpg`
- `public/assets/garp-charlotte/IMG_4713.jpg`
- `public/assets/garp-charlotte/IMG_4712.jpg`
- `public/assets/ieee-summit/IMG_4513.jpg`
- `public/assets/ieee-summit/IMG_4505.jpg`
- `public/assets/ieee-summit/IMG_4510.jpg`
- `public/assets/ieee-summit/IMG_4522.jpg`
- `public/assets/ieee-summit/IMG_4519.jpg`

Use avatar/headshot/portrait for homepage and About; use working, desk, thinking and focus photos as contextual personal editorial accents. Event photos remain tied to actual events: IEEE, HackNC, friends gathering and GARP. Check EXIF/privacy before public reuse, generate optimized derivatives with dimensions, responsive srcset, meaningful alt text and lazy loading below fold. Keep originals unchanged, never crop destructively, avoid loading every image on home. Make a photo manifest with original path, derivative, subject, consent/rights status, context and placements; avoid assigning unrelated event pictures to new claims. Audit each original remains present after deletion.
