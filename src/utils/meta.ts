import type { MetaDescriptor } from 'react-router';
import { profile } from '@/data/profile';

/** Every page's title, description, canonical address and link preview. */
export function pageMeta({
  title,
  description,
  path,
  image = 'home',
}: {
  title: string;
  description: string;
  /** Omit on pages that shouldn't be indexed. */
  path?: string;
  /** `public/og/${image}.png` */
  image?: string;
}): MetaDescriptor[] {
  const tags: MetaDescriptor[] = [
    { title },
    { name: 'description', content: description },
  ];
  if (path === undefined) {
    return [...tags, { name: 'robots', content: 'noindex' }];
  }
  const url = `${profile.siteUrl}${path}`;
  return [
    ...tags,
    { tagName: 'link', rel: 'canonical', href: url },
    { property: 'og:type', content: 'website' },
    { property: 'og:site_name', content: profile.name },
    { property: 'og:url', content: url },
    { property: 'og:title', content: title },
    { property: 'og:description', content: description },
    { property: 'og:image', content: `${profile.siteUrl}/og/${image}.png` },
    { property: 'og:image:width', content: '1200' },
    { property: 'og:image:height', content: '630' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ];
}
