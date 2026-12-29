import { cp, rename, rm, rmdir, writeFile } from 'node:fs/promises';
import * as path from 'node:path';
import type { Config } from '@react-router/dev/config';
import { profile } from './src/data/profile.ts';
import { projects } from './src/data/projects.ts';

/** Every page with an address; `/404` renders the catch-all route. */
const PAGES = [
  '/',
  '/projects',
  ...projects.map(({ id }) => `/projects/${id}`),
  '/experience',
  '/research',
  '/resume',
  '/404',
];

const sitemap = () => `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${PAGES.filter((page) => page !== '/404')
  .map((page) => `  <url><loc>${profile.siteUrl}${page}</loc></url>`)
  .join('\n')}
</urlset>
`;

export default {
  appDirectory: 'src',
  buildDirectory: 'build',
  ssr: false,
  prerender: PAGES,
  // Cloudflare Pages serves `dist`, so the client build moves there. Each page
  // becomes `name.html` (served at /name, no redirect) rather than
  // `name/index.html` (which Pages redirects to /name/).
  async buildEnd({ reactRouterConfig }) {
    const client = path.join(reactRouterConfig.buildDirectory, 'client');
    const dist = path.resolve('dist');
    await rm(dist, { recursive: true, force: true });
    await cp(client, dist, { recursive: true });
    // Backwards, so /projects/iqbank has moved before /projects is dealt with.
    for (const page of PAGES.slice(1).reverse()) {
      const nested = path.join(dist, page);
      await rename(path.join(nested, 'index.html'), `${nested}.html`);
      // /projects keeps its folder, which holds the project pages.
      await rmdir(nested).catch((error: NodeJS.ErrnoException) => {
        if (error.code !== 'ENOTEMPTY') throw error;
      });
    }
    await rm(path.join(dist, '__spa-fallback.html'), { force: true });
    await writeFile(path.join(dist, 'sitemap.xml'), sitemap());
  },
} satisfies Config;
