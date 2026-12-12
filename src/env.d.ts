// @types/node is not installed. This covers the one Node API the site uses, in
// src/pages/about.astro and src/pages/resume.astro at build time.
declare module 'node:fs' {
  export function existsSync(path: string): boolean;
}
