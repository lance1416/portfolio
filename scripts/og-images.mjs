// Photographs the top of the built site's pages into public/og/, the 1200×630
// link-preview cards. Run `pnpm build && pnpm preview` first, then
//   pnpm og-images [origin]
import { mkdirSync } from 'node:fs';
import { chromium } from '@playwright/test';

const ORIGIN = process.argv[2] ?? 'http://127.0.0.1:4173';
const PAGES = {
  home: '/',
  iqbank: '/projects/iqbank',
  ctws: '/projects/ctws',
  kidneyos: '/projects/kidneyos',
  evogami: '/projects/evogami',
};

mkdirSync('public/og', { recursive: true });
const browser = await chromium.launch({
  channel: process.env.PLAYWRIGHT_CHANNEL,
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  reducedMotion: 'reduce',
});
for (const [name, path] of Object.entries(PAGES)) {
  await page.goto(ORIGIN + path);
  // Only the wall and the desk, filling the card: no navigation or buttons.
  await page.addStyleTag({
    content: `
      nav, footer, header :has(> .btn), header :has(> [href="/projects"]) { display: none !important; }
      main header { height: 630px; display: flex; flex-direction: column; }
      main header > :has(> .container-page) { flex: 1; display: flex; }
      main header .container-page { padding-top: 48px; }
      main header .container-page:has(> h1) { display: flex; flex-direction: column; }
      main header .container-page > :last-child { margin-top: auto; }
      main header h1 { font-size: 80px; }
      main header .lead { font-size: 26px; }
    `,
  });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: `public/og/${name}.png` });
}
await browser.close();
console.log(`wrote ${Object.keys(PAGES).length} images to public/og/`);
