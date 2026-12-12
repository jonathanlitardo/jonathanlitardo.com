import { getCollection } from 'astro:content';

const WORDS_PER_MINUTE = 200;

// Frontmatter dates parse as UTC midnight, so format in UTC to keep the same day.
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' });

export function formatDate(date: Date): string {
  return dateFormat.format(date);
}

/** Non-draft entries, newest first. */
export async function getPublishedWriting() {
  const entries = await getCollection('writing', ({ data }) => !data.draft);
  return entries.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

/** Estimated from the MDX source. Code counts as words; MDX comments do not. */
export function readingMinutes(body = ''): number {
  const words = body.replace(/\{\/\*[\s\S]*?\*\/\}/g, '').match(/\S*[\p{L}\p{N}]\S*/gu) ?? [];
  return Math.max(1, Math.ceil(words.length / WORDS_PER_MINUTE));
}
