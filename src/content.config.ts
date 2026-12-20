import { defineCollection, reference } from 'astro:content';
import { file, glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ base: './src/content/projects', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    // One line for the index table on /projects, which shows the summary without it.
    focus: z.string().optional(),
    date: z.coerce.date(),
    featured: z.boolean().default(false),
    status: z.enum(['In progress', 'Complete', 'Archived']).optional(),
    // Who did what, so team work is never read as solo work.
    role: z.string().optional(),
    environment: z.string(),
    builtWith: z.array(z.string()),
    evidence: z.string(),
    // z.url() alone also accepts schemes such as javascript:.
    repoUrl: z.url({ protocol: /^https$/ }).optional(),
    draft: z.boolean().default(false),
    // Same shape as the AuditExcerpt component's props.
    auditExcerpt: z
      .object({
        caption: z.string(),
        note: z.string().optional(),
        events: z.array(
          z.object({
            event: z.string(),
            operation: z.string(),
            decision: z.enum(['ALLOW', 'DENY']),
          }),
        ),
      })
      .optional(),
  }),
});

const writing = defineCollection({
  loader: glob({ base: './src/content/writing', pattern: '**/*.{md,mdx}' }),
  schema: z.object({
    title: z.string(),
    type: z.enum(['WRITE-UP', 'BLOG']),
    date: z.coerce.date(),
    summary: z.string(),
    tags: z.array(z.string()),
    // The project's file name, such as acme-agent-identity-lab.
    relatedProject: reference('projects').optional(),
    // Shown above the list on /writing once two or more entries are published.
    featured: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const shelf = defineCollection({
  loader: file('src/content/shelf.yaml'),
  schema: z.strictObject({
    title: z.string(),
    creator: z.string(),
    category: z.enum(['podcast', 'video', 'book']),
    url: z.url({ protocol: /^https$/ }),
    takeaway: z.string(),
  }),
});

export const collections = { projects, writing, shelf };
