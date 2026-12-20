export const SITE_NAME = 'Jonathan Litardo';

type JsonLdNode = Record<string, unknown>;
export type JsonLd = JsonLdNode | JsonLdNode[];

// Same URLs as docs/DESIGN-SPEC.md.
const PROFILES = [
  'https://github.com/jonathanlitardo',
  'https://www.linkedin.com/in/jonathan-litardo',
  'https://huggingface.co/jonathanlitardo',
  'https://www.youtube.com/@jonathan-litardo',
  'https://x.com/jslitardo',
];

/**
 * JSON for a `<script type="application/ld+json">` block. JSON.stringify leaves `<` as is, so a
 * title containing `</script>` would end the block early. Escaped, it parses to the same string.
 */
export function serializeJsonLd(data: JsonLd): string {
  return JSON.stringify(data).replace(
    /[<>&\u2028\u2029]/g,
    (char) => `\\u${char.charCodeAt(0).toString(16).padStart(4, '0')}`,
  );
}

function person(site: URL): JsonLdNode {
  return {
    '@type': 'Person',
    '@id': new URL('/#person', site).href,
    name: SITE_NAME,
    url: new URL('/', site).href,
  };
}

/** Who runs the site, and the site itself. For the home page. */
export function siteJsonLd(site: URL): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        ...person(site),
        description:
          'Cybersecurity student working on cloud security architecture, AI and agentic security, IAM permission testing, and detection engineering.',
        knowsAbout: [
          'Cloud security architecture',
          'AI and agentic security',
          'IAM permission testing',
          'Detection engineering',
        ],
        sameAs: PROFILES,
      },
      {
        '@type': 'WebSite',
        '@id': new URL('/#website', site).href,
        name: SITE_NAME,
        url: new URL('/', site).href,
        inLanguage: 'en',
        publisher: { '@id': new URL('/#person', site).href },
      },
    ],
  };
}

interface Article {
  type: 'TechArticle' | 'BlogPosting';
  headline: string;
  description: string;
  datePublished: Date;
  /** Canonical URL of the page. */
  url: URL;
}

/** A published project or write-up. */
export function articleJsonLd({ type, headline, description, datePublished, url }: Article): JsonLdNode {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    headline,
    description,
    datePublished: datePublished.toISOString(),
    author: person(url),
    url: url.href,
  };
}
