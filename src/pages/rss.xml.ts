import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { SITE_NAME } from '../lib/seo';
import { getPublishedWriting } from '../lib/writing';

export const GET: APIRoute = async ({ site }) => {
  const projects = await getCollection('projects', ({ data }) => !data.draft);
  const writing = await getPublishedWriting();

  // Trailing slashes match the canonical URLs.
  const items = [
    ...projects.map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.date,
      link: `/projects/${id}/`,
      categories: data.builtWith,
    })),
    ...writing.map(({ id, data }) => ({
      title: data.title,
      description: data.summary,
      pubDate: data.date,
      link: `/writing/${id}/`,
      categories: data.tags,
    })),
  ].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());

  return rss({
    title: SITE_NAME,
    description:
      'Projects and writing published on jonathanlitardo.com by Jonathan Litardo, a cybersecurity student.',
    site: new URL('/', site),
    items,
    customData: '<language>en</language>',
  });
};
