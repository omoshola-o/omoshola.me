import { z } from "astro/zod";
const text = z.string().trim().min(1);
const slug = text.regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const localPath = text.regex(/^\/(?!\/)[^?#]*$/).refine(p => !p.split('/').includes('..'), "No traversal");
const httpUrl = z.string().url().refine(u => /^https?:\/\//.test(u), "HTTP(S) URL required");
export const sourceSchema = z.object({
  id: slug, title: text, author: text, url: httpUrl,
  published: z.coerce.date().optional(), accessed: z.coerce.date(), locator: text,
});
export const coverSchema = z.object({ path: localPath, alt: text, attribution: text.optional() });
export const blogSchema = z.object({
  title: text, description: text, pubDatetime: z.coerce.date(), modDatetime: z.coerce.date().optional(),
  tags: z.array(text).default([]), featured: z.boolean().default(false), discoveryPinned: z.boolean().default(false), draft: z.boolean().default(false),
  ogImage: localPath.optional(),
  kind: z.enum(["article", "field-note", "review", "experiment", "perspective"]).default("article"),
  summary: text.optional(), cover: coverSchema.optional(),
  series: z.object({ slug, order: z.number().int().positive() }).optional(),
  related: z.array(text).default([]), evidence: z.array(slug).default([]),
  sources: z.array(sourceSchema).default([]), disclosure: text.optional(), updatedReason: text.optional(),
});
export const artifactSchema = z.object({
  path: localPath.refine(p => /^\/downloads\/[a-z0-9-]+\/[a-zA-Z0-9.-]+\//.test(p), "Use /downloads/<slug>/<version>/file"),
  mime: z.enum(["application/pdf", "text/csv", "text/plain", "application/json", "application/zip", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"]),
  bytes: z.number().int().positive(), checksum: text.regex(/^[a-f0-9]{64}$/), accessibility: text,
});
export const resourceSchema = z.object({
  slug, title: text, summary: text, tags: z.array(text).min(1),
  format: z.enum(["pdf", "guide", "template", "checklist", "dataset", "code", "directory", "other"]),
  published: z.coerce.date(), updated: z.coerce.date().optional(), version: text.regex(/^[a-zA-Z0-9.-]+$/),
  audience: text, artifacts: z.array(artifactSchema).min(1), sources: z.array(sourceSchema).min(1),
  limitations: text, license: text, related: z.array(text).default([]), cover: coverSchema.optional(),
  disclosure: text.optional(), updatedReason: text.optional(),
  draft: z.boolean().default(true), featured: z.boolean().default(false), discoveryPinned: z.boolean().default(false),
});
