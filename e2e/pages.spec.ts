import { expect, test } from '@playwright/test';
import { ALL, PAGES, PROJECTS } from './pages';

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('every page says what it is', async ({ page }) => {
    const titles = new Set<string>();
    for (const [path, heading] of Object.entries(PAGES)) {
      await page.goto(path);
      await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading);
      const url = `https://www.lance1416.com${path}`;
      await expect(page.locator('link[rel=canonical]')).toHaveAttribute(
        'href',
        url,
      );
      await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
        'content',
        url,
      );
      await expect(page.locator('meta[name=description]')).toHaveAttribute(
        'content',
        /.{50}/,
      );
      titles.add(await page.title());
    }
    expect(titles.size).toBe(Object.keys(PAGES).length);
  });
});

test('every link preview, sitemap entry and header is served', async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get('/sitemap.xml')).text();
  for (const path of Object.keys(PAGES)) {
    await page.goto(path);
    const image = await page
      .locator('meta[property="og:image"]')
      .getAttribute('content');
    const response = await request.get(new URL(image ?? '').pathname);
    expect(response.status(), image ?? path).toBe(200);
    expect(sitemap).toContain(`<loc>https://www.lance1416.com${path}</loc>`);
  }
  const home = await request.get('/');
  expect(home.headers()['x-content-type-options']).toBe('nosniff');
  expect((await request.get('/resume.pdf')).headers()['content-type']).toBe(
    'application/pdf',
  );
});

for (const path of ALL) {
  test(`${path} loads without errors or sideways scroll`, async ({ page }) => {
    const errors: string[] = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => {
      if (message.type() === 'error' && !/status of 404/.test(message.text()))
        errors.push(message.text());
    });
    const response = await page.goto(path);
    expect(response?.status()).toBe(path === '/nope' ? 404 : 200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
    await page.waitForLoadState('networkidle');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - innerWidth,
    );
    expect(overflow).toBeLessThanOrEqual(0);
    // The page clips what sticks out, so look for text that was cut off too.
    const cutOff = await page.evaluate(() =>
      [...document.querySelectorAll('main :is(h1, h2, h3, p, li, dd)')]
        .filter((el) => el.getBoundingClientRect().right > innerWidth + 1)
        .map((el) => el.textContent?.slice(0, 40)),
    );
    expect(cutOff).toEqual([]);
    expect(errors).toEqual([]);
  });
}

test('the first screen of Home has the title, place, stack, résumé and email', async ({
  page,
}) => {
  await page.goto('/');
  for (const target of [
    page.getByRole('heading', { level: 1 }),
    page.getByText('Oxford, UK. TypeScript, Python, Rust'),
    page.getByRole('link', { name: 'Read my résumé' }),
    page.getByRole('link', { name: 'Email me' }),
  ])
    await expect(target).toBeInViewport({ ratio: 1 });
});

test('a project page leads back to the projects, from its top and its end', async ({
  page,
}) => {
  for (const end of ['first', 'last'] as const) {
    await page.goto('/projects/ctws');
    await page.getByRole('link', { name: 'All projects' })[end]().click();
    await expect(page).toHaveURL('/projects');
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(
      'Projects',
    );
  }
});

test('each project on Home opens its own page, which leads to the next', async ({
  page,
}) => {
  for (const [path, title] of Object.entries(PROJECTS)) {
    await page.goto('/');
    await page
      .getByRole('region', { name: 'Projects' })
      .getByRole('link', { name: title, exact: true })
      .click();
    await expect(page).toHaveURL(path);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(title);
  }
  await page.goto('/projects/iqbank');
  await page.getByRole('link', { name: 'CTWS' }).click();
  await expect(page).toHaveURL('/projects/ctws');
});

test('a project opens out of its compartment, and goes back to its shelf', async ({
  page,
}) => {
  await page.goto('/projects');
  // How many times the compartment has opened or closed.
  await page.evaluate(() => {
    const root = document.documentElement;
    root.dataset.moves = '0';
    const start = document.startViewTransition.bind(document);
    document.startViewTransition = (update) => {
      const transition = start(update);
      transition.ready.then(() => {
        const moved = document
          .getAnimations()
          .some(({ effect }) =>
            (effect as KeyframeEffect).pseudoElement?.endsWith('group(lining)'),
          );
        if (moved) root.dataset.moves = `${Number(root.dataset.moves) + 1}`;
      });
      return transition;
    };
  });
  const root = page.locator('html');
  const evogami = page
    .getByRole('main')
    .getByRole('link', { name: 'Evogami', exact: true });

  await evogami.click();
  await expect(page).toHaveURL('/projects/evogami');
  await expect(root).toHaveAttribute('data-moves', '1');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);

  await page.getByRole('link', { name: 'All projects' }).first().click();
  await expect(page).toHaveURL('/projects');
  await expect(root).toHaveAttribute('data-moves', '2');
  await expect(evogami).toBeInViewport();

  // From the end of a page too, where its top is out of sight.
  await evogami.click();
  await page.getByRole('link', { name: 'All projects' }).last().click();
  await expect(page).toHaveURL('/projects');
  await expect(evogami).toBeInViewport();
});

test('a small picture opens in the large frame, without moving the page', async ({
  page,
}) => {
  await page.goto('/projects/evogami');
  const large = page.locator('figure .frame img:not([aria-hidden])');
  const small = page.getByRole('list', { name: 'Pictures' });
  await expect(small.getByRole('button')).toHaveCount(4);
  const star = small.getByRole('button', { name: /ninja star/ });
  await star.scrollIntoViewIfNeeded();
  const before = await star.boundingBox();
  await star.press('Enter');
  await expect(large).toHaveAttribute('alt', /ninja star/);
  await expect(star).toHaveAttribute('aria-current', 'true');
  await expect(page.locator('figure figcaption')).toContainText('ninja star');
  await expect
    .poll(() => large.evaluate((img: HTMLImageElement) => img.naturalWidth))
    .toBeGreaterThan(0);
  expect(await star.boundingBox()).toEqual(before);
});

test('a project’s pictures take turns, until paused or one is picked', async ({
  page,
}) => {
  await page.clock.install();
  await page.goto('/projects/evogami');
  const small = page.getByRole('list', { name: 'Pictures' });
  const shown = small.locator('[aria-current]');
  const title = /title screen/;
  const frog = /frog/;
  const wait = async () => {
    // Long enough for the page to notice where it's been scrolled to.
    await page.waitForTimeout(300);
    await page.clock.runFor(6500);
  };
  await expect(shown).toHaveAccessibleName(title);
  await page.locator('figure .frame').first().scrollIntoViewIfNeeded();
  await page.locator('figure figcaption').first().scrollIntoViewIfNeeded();
  await wait();
  await expect(shown).toHaveAccessibleName(frog);

  await page.getByRole('button', { name: 'Pause pictures' }).click();
  await wait();
  await expect(shown).toHaveAccessibleName(frog);

  await page.getByRole('button', { name: 'Play pictures' }).click();
  await wait();
  await expect(shown).toHaveAccessibleName(/crab/);

  await small.getByRole('button', { name: title }).click();
  await page.mouse.move(0, 0);
  await wait();
  await expect(shown).toHaveAccessibleName(title);
});

test('Evogami’s music plays when asked, one track at a time', async ({
  page,
}) => {
  const asked: string[] = [];
  page.on('request', (r) => {
    if (r.url().includes('/audio/')) asked.push(r.url());
  });
  await page.goto('/projects/evogami');
  const music = page.getByRole('list', { name: 'Music' });
  await music.scrollIntoViewIfNeeded();
  expect(asked).toEqual([]);

  // From where the slider was put, even before anything is downloaded.
  const menu = music.getByRole('slider', { name: /Menu theme/ });
  await menu.fill('30');
  await music.getByRole('button', { name: 'Play Menu theme' }).click();
  await expect(
    music.getByRole('button', { name: 'Pause Menu theme' }),
  ).toBeVisible();
  await expect
    .poll(async () => Number(await menu.inputValue()))
    .toBeGreaterThan(30);

  await music.getByRole('button', { name: 'Play Level theme' }).click();
  await expect(
    music.getByRole('button', { name: 'Pause Level theme' }),
  ).toBeVisible();
  await expect(
    music.getByRole('button', { name: 'Play Menu theme' }),
  ).toBeVisible();

  const level = music.getByRole('slider', { name: /Level theme/ });
  await expect
    .poll(async () => Number(await level.inputValue()))
    .toBeGreaterThan(0);
  await level.fill('60');
  await expect
    .poll(async () => Number(await level.inputValue()))
    .toBeGreaterThan(60);
});

test('pictures stay still under reduced motion', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.clock.install();
  await page.goto('/projects/evogami');
  await page.locator('figure figcaption').first().scrollIntoViewIfNeeded();
  await page.waitForTimeout(300);
  await page.clock.runFor(20_000);
  await expect(page.locator('figure figcaption').first()).toHaveText(
    /title screen/,
  );
  await expect(page.getByRole('button', { name: /pictures/ })).toHaveCount(0);
});

test('code is in GitHub’s colours, for the theme that’s on', async ({
  page,
}) => {
  for (const [colorScheme, keyword] of [
    ['light', 'rgb(207, 34, 46)'],
    ['dark', 'rgb(255, 123, 114)'],
  ] as const) {
    await page.emulateMedia({ colorScheme });
    await page.goto('/projects/kidneyos');
    await expect(page.locator('pre')).toContainText('fn timer_wakes_sleeper()');
    await expect(page.locator('pre span', { hasText: /^\s*fn$/ })).toHaveCSS(
      'color',
      keyword,
    );
  }
});

test('the résumé opens as a page, with the PDF to download', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('link', { name: 'Read my résumé' }).click();
  await expect(page).toHaveURL('/resume');
  await expect(
    page.getByRole('article').getByRole('heading', { level: 2 }),
  ).toHaveText(['Experience', 'Projects', 'Education', 'Technical skills']);
  const download = page.waitForEvent('download');
  await page.getByRole('link', { name: 'Download PDF' }).click();
  expect((await download).suggestedFilename()).toBe('Sinan-Li-resume.pdf');
});

test('Back returns to the same place on the page', async ({ page }) => {
  await page.goto('/');
  const link = page
    .getByRole('region', { name: 'Projects' })
    .getByRole('link', { name: 'Evogami' });
  await link.scrollIntoViewIfNeeded();
  expect(await page.evaluate(() => scrollY)).toBeGreaterThan(200);
  await link.click();
  await expect(page).toHaveURL('/projects/evogami');
  await expect.poll(() => page.evaluate(() => scrollY)).toBe(0);
  await page.goBack();
  await expect(page).toHaveURL('/');
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(200);
});

test('an object on Experience’s desk leads to its job', async ({ page }) => {
  await page.goto('/experience');
  for (const name of ['Fabrial Labs', 'University of Toronto', 'IQBank']) {
    await page
      .locator('main header')
      .getByRole('link', { name, exact: true })
      .click();
    const job = page.getByRole('heading', { level: 2, name });
    await expect(job).toBeInViewport();
    await expect(page.locator('li:focus')).toContainText(name);
  }
});

test('the cabinet has every project, and its drawers open', async ({
  page,
}) => {
  await page.goto('/projects');
  const main = page.getByRole('main');
  const code = main.getByRole('link', { name: 'View UofTinder code' });
  await expect(code).toBeHidden();
  await main.getByRole('heading', { name: 'UofTinder' }).click();
  await expect(code).toBeVisible();
  for (const [path, title] of Object.entries(PROJECTS))
    await expect(
      main.getByRole('link', { name: title, exact: true }),
    ).toHaveAttribute('href', path);
  await main.getByRole('link', { name: 'KidneyOS', exact: true }).click();
  await expect(page).toHaveURL('/projects/kidneyos');
});

test('the cat hides in seven places, then moves into the footer', async ({
  page,
}) => {
  const footerCat = page
    .locator('footer')
    .getByRole('button', { name: 'Pet the cat' });
  const places = [
    '/',
    '/projects',
    '/projects/ctws',
    '/projects/kidneyos',
    '/projects/evogami',
    '/research',
    '/nope',
  ];
  for (const [i, path] of places.entries()) {
    await page.goto(path);
    await expect(footerCat).toHaveCount(0);
    await page
      .getByRole('main')
      .getByRole('button', { name: 'Pet the cat' })
      .click();
    await expect(
      page.getByText(`You found Yuyuan: ${i + 1} of 7 found.`),
    ).toBeAttached();
  }
  await page.goto('/research');
  await expect(footerCat).toBeVisible();
});

test('an object on the desk shows its project’s name, and opens it', async ({
  page,
  isMobile,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  const desk = page.locator('main header');
  for (const [path, title] of Object.entries(PROJECTS)) {
    const link = desk.getByRole('link', { name: title, exact: true });
    const name = link.getByText(title);
    await expect(name).toHaveCSS('opacity', '0');
    await link.focus();
    await page.keyboard.press('Shift');
    await expect(name).toHaveCSS('opacity', '1');
    await link.blur();
    if (!isMobile) {
      await link.hover({ position: { x: 8, y: 40 } });
      await expect(name).toHaveCSS('opacity', '1');
    }
    await link.click({ position: { x: 8, y: 40 } });
    await expect(page).toHaveURL(path);
    await page.goto('/');
  }
});
