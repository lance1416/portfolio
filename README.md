# Sinan Li's portfolio

The source of [lance1416.com](https://www.lance1416.com): projects, experience
and research, on a pixel-art desk where each object is a project.

## Running it

Needs Node 24 or later and pnpm.

```bash
pnpm install
pnpm dev
```

| Script           | What it does                                                 |
| ---------------- | ------------------------------------------------------------ |
| `pnpm dev`       | Development server                                           |
| `pnpm build`     | Type-check, then write the static site to `dist`             |
| `pnpm preview`   | Serve `dist` by Cloudflare Pages' rules                      |
| `pnpm check`     | Lint, format and sort imports, fixing what it can            |
| `pnpm test:run`  | Unit tests                                                   |
| `pnpm test:e2e`  | Browser and accessibility tests against the build            |
| `pnpm og-images` | Retake the link-preview images (with `pnpm preview` running) |

## How it works

- **React Router in framework mode** renders every page to HTML at build time,
  so pages work without JavaScript. `react-router.config.ts` lists the pages,
  and writes the sitemap.
- **Content is data.** Projects, jobs, education and awards are typed arrays in
  `src/data/`. A new project also needs a pixel scene and a preview image.
- **Pixel scenes** are small canvas programs in `src/scene/`, drawn by
  `PixelScene`. They stop when off screen, when paused in the header, and under
  reduced motion.
- **Styles** are Tailwind 4, with the colours and type sizes in `src/index.css`.
- **The terminal** (`src/terminal/`) serves the same data as a small shell.

Cloudflare Pages builds and deploys every push. Nothing checks it on the way:
Git hooks lint each commit, and type-check and run the unit tests before a push.
Run the browser tests yourself with `pnpm test:e2e`; when Playwright is new or
updated, `pnpm exec playwright install` gets its browsers first. Commits follow
[Conventional Commits](https://www.conventionalcommits.org/).
