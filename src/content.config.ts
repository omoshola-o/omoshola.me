import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { blogSchema, resourceSchema } from "./content/schemas";
export const collections = {
  blog: defineCollection({ loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/blog" }), schema: blogSchema }),
  resources: defineCollection({ loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/resources" }), schema: resourceSchema }),
};
