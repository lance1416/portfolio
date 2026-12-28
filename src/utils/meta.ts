import type { MetaDescriptor } from 'react-router';
import { profile } from '@/data/profile';

const ORIGIN = 'https://www.lance1416.com';
const IMAGE = `${ORIGIN}/og-image.png`;

/** A page's whole <head>: React Router does not merge a parent route's meta. */
export function pageMeta({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  /** Omit for pages that shouldn't be indexed. */
  path?: string;
}): MetaDescriptor[] {
  const fullTitle = title
    ? `${title} | ${profile.name}`
    : `${profile.name} | ${profile.role}`;
  return [
    { title: fullTitle },
    { name: 'description', content: description },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: fullTitle },
    { property: 'og:description', content: description },
    { property: 'og:image', content: IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    ...(path === undefined
      ? [{ name: 'robots', content: 'noindex' }]
      : [
          { property: 'og:url', content: ORIGIN + path },
          { tagName: 'link', rel: 'canonical', href: ORIGIN + path },
        ]),
  ];
}
