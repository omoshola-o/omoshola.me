# omoshola.me

Omoshola's personal discovery hub: firsthand stories, writing and a resource library. Built on the existing Astro 5, Tailwind 4, TypeScript, MD/MDX, Vercel and Pagefind foundation.

Use Node 22.18+ (22.x).

```sh
npm ci
npm run lint
npm run content:check
npm test
npm run build
npm run preview
```

Open http://127.0.0.1:4321. The preview serves the actual Vercel build artifact, including Pagefind, and cannot send email. Run `npm run test:http` against it. Development editing uses `npm run dev`.

- [Implementation report and remaining launch gates](docs/IMPLEMENTATION-REPORT.md)
- [Exact configuration, deployment and rollback](docs/OPERATIONS.md)
- [Contact, Outlook scheduling and discovery](docs/CONTACT-AND-DISCOVERY.md)
- [Architecture decisions](docs/DECISIONS.md)
- [Editorial publishing and corrections](docs/EDITORIAL-WORKFLOW.md)
- [Changed-file inventory](docs/CHANGED-FILES.md)
- [Photo inventory, reuse and exclusions](docs/PHOTOGRAPHY.md)
- [Owner's product/engineering contract](docs/contract/START-HERE.md)

No downloadable resources or subscribers are invented. Signup is hidden until configured; contact uses the verified existing email. All twenty original photos are preserved; three are excluded from reuse at the owner's request. Only four approved articles remain in active source/output.

Original writing license: CC BY 4.0. Original code license: MIT, as stated by the previous project README. Photo/third-party rights require separate owner review; no new rights are inferred.
