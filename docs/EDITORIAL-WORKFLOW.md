# Publishing and corrections

The mandatory constitution is [04-EDITORIAL.md](contract/04-EDITORIAL.md). This workflow implements it; it does not authorize publication. The current launch allows exactly the four retained stories. New articles require an explicit owner-approved allowlist update; do not loosen the validator to republish removed work.

## Brief and evidence ledger (private)

Before a new artifact or story, record the question, intended reader, actual usefulness, firsthand evidence, source list, claim ledger (claim / primary evidence / method / caveat / supported or uncertain), deliverable, limitations, disclosure, privacy/rights review, social destination, owner approval and review date. Never create a PDF merely to fill the library, invent an experience or publish to maintain cadence.

For firsthand reports include dated context and what was actually observed. Reviews require model/version, duration, test conditions and purchase/loan/sponsorship disclosure. Experiments require hypothesis, exact versions, protocol, baseline, real logs/results, failures and reproduction instructions. Research requires primary sources, claim-level citations, method and reproducible evidence. Mark interpretation and uncertainty explicitly.

## Resource package

Create one real resource only after the owner has approved the subject and rights. Store metadata/content in src/content/resources/<slug>.md or .mdx. Required fields are enforced by src/content/schemas.ts: slug, title, specific summary, dynamic topic tags, format, published date, version, audience, artifact records, provenance sources, limitations and license. Draft defaults true.

Place the actual approved files in public/downloads/<slug>/<version>/. Each artifact requires relative public path, allowlisted MIME, exact measured bytes, SHA-256 checksum and an accessibility note. Source records require ID, title, author/organization, HTTP(S) URL, publication date when known, access date and locator. Page body supplies meaningful purpose, contents, method and instructions; ResourceLayout adds audience, limitations, license, sources and direct downloads.

Allowed initial types: PDF, CSV, plain text, JSON, ZIP and XLSX. The validator checks path/version, existence, extension/signature, bytes/checksum and basic secret patterns; it is not an antivirus or proof of accessibility/rights. Before publication, scan actual files with the owner's security tools, inspect ZIP contents (no traversal/executables/macros), remove sensitive metadata, independently open/recalculate/reproduce and review the accessible HTML summary. PDFs need readable/selectable content and structure; do not claim accessible PDF merely because an HTML page exists.

Measure with wc -c, verify with shasum -a 256, check file MIME/signature with file, and test the download in a private preview without signing up. Related IDs use blog IDs such as 2025/judging-at-hacknc-2025 or resources/<slug>. Drafts and future dates stay out of routes, lists, feeds, search and metadata.

## Verification and approval

Run npm run content:check, npm run lint, npm test, npm run build, node scripts/content-check.mjs --built, and npm run preview. Review sources at the actual publication date, not an old access date. Check direct file sizes/checksums, internal and external links, mobile, both themes, keyboard and search. Every substantial claim needs real supporting evidence or must be narrowed. The owner gives final editorial and deployment approval. There is no automatic publishing endpoint.

## Corrections

Set updated date and updatedReason; explain material corrections publicly. Increment resource version and checksum when the file changes. Keep old approved version URLs unless privacy/safety requires withdrawal. Never silently substitute a changed file under an immutable cache URL. Withdraw unreliable materials rather than preserve a misleading download. The four retained stories keep their bodies until owner-approved corrections are explicitly authorized; contextual notes identify their current evidence limits.

## Monthly review

If approved analytics are available, inspect real resource use and aggregate visits, recurrent inbox questions and useful next questions. No cadence, subscriber count or inferred audience demand is assumed. Never merge personal newsletter consent with unrelated business marketing.
