import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 文章：放在 src/content/blog/，每篇一個 .md 或 .mdx
const blog = defineCollection({
  loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    draft: z.boolean().default(false),
    // 選填：分享預覽圖，站內路徑（放在 public/）或完整網址，建議 1200×630
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

// 作品：放在 src/content/projects/，每個作品一個 .md
const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    date: z.coerce.date(),
    tech: z.array(z.string()).default([]),
    repo: z.string().url().optional(),
    demo: z.string().url().optional(),
    featured: z.boolean().default(false),
    // 選填：分享預覽圖，站內路徑（放在 public/）或完整網址，建議 1200×630
    image: z.string().optional(),
    imageAlt: z.string().optional(),
  }),
});

export const collections = { blog, projects };
