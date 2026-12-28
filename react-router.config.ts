import { cp, readdir, rename, rm, rmdir } from 'node:fs/promises';
import * as path from 'node:path';
import type { Config } from '@react-router/dev/config';

/** Every page with an address; `/404` renders the catch-all route. */
const PAGES = ['/', '/experience', '/projects', '/research', '/404'];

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
    for (const page of PAGES.filter((page) => page !== '/')) {
      const nested = path.join(dist, page);
      await rename(path.join(nested, 'index.html'), `${nested}.html`);
      // Keep a folder that also holds public files (public/projects).
      if ((await readdir(nested)).length === 0) await rmdir(nested);
    }
    await rm(path.join(dist, '__spa-fallback.html'), { force: true });
  },
} satisfies Config;
