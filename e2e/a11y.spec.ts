import AxeBuilder from '@axe-core/playwright';
import { expect, type Page, test } from '@playwright/test';
import { ALL } from './pages';

async function violations(page: Page) {
  const results = await new AxeBuilder({ page })
    .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
    .analyze();
  return results.violations.map(
    ({ id, nodes }) => `${id}: ${nodes.map((n) => n.target).join(' | ')}`,
  );
}

const overflow = (page: Page) =>
  page.evaluate(() => document.documentElement.scrollWidth - innerWidth);

const openTerminal = (page: Page) =>
  page.getByRole('button', { name: 'Open the terminal' });

for (const colorScheme of ['light', 'dark'] as const) {
  for (const path of ALL) {
    test(`${path} has no WCAG A or AA violations (${colorScheme})`, async ({
      page,
    }) => {
      await page.emulateMedia({ colorScheme, reducedMotion: 'reduce' });
      await page.goto(path);
      expect(await violations(page)).toEqual([]);
    });
  }
}

test('search has no violations', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Search' }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  expect(await violations(page)).toEqual([]);
});

test('the open menu has no violations', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Menu' }).click();
  await expect(page.getByRole('link', { name: 'Research' })).toBeVisible();
  expect(await violations(page)).toEqual([]);
});

test('the terminal has no violations', async ({ page }) => {
  await page.goto('/');
  await openTerminal(page).click();
  await expect(page.getByRole('textbox', { name: 'Command' })).toBeFocused();
  expect(await violations(page)).toEqual([]);
});

test('the search dialog keeps focus, and gives it back on Escape', async ({
  page,
}) => {
  await page.goto('/');
  const opener = page.getByRole('button', { name: 'Search' });
  await opener.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('combobox')).toBeFocused();
  await page.keyboard.type('rust');
  await expect(page.getByRole('option')).toHaveText(['KidneyOS Rust']);
  await page.keyboard.press('Escape');
  await expect(page.getByRole('dialog')).toBeHidden();
  await expect(opener).toBeFocused();
});

test('choosing a result moves focus to the new page’s title', async ({
  page,
}) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Search' }).click();
  await page.keyboard.type('rust');
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL('/projects/kidneyos');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
});

test('the terminal can be left with the keyboard, back to where it opened', async ({
  page,
}) => {
  await page.goto('/projects');
  await openTerminal(page).focus();
  await page.keyboard.press('Enter');
  const prompt = page.getByRole('textbox', { name: 'Command' });
  await expect(prompt).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(openTerminal(page)).toBeFocused();

  await page.keyboard.press('Enter');
  await prompt.fill('cd ../res');
  await prompt.press('Tab');
  await expect(prompt).toHaveValue('cd ../research/');
  await prompt.press('Enter');
  await expect(page).toHaveURL('/research');
  await prompt.fill('exit');
  await prompt.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Research and education',
  );
});

test('the menu closes on Escape and after navigating', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  const menu = page.getByRole('button', { name: 'Menu' });
  const link = page
    .getByRole('navigation', { name: 'Main' })
    .getByRole('link', { name: 'Experience' });
  await menu.click();
  await expect(link).toBeVisible();
  await page.keyboard.press('Escape');
  await expect(link).toBeHidden();
  await expect(menu).toBeFocused();
  await menu.click();
  await link.click();
  await expect(page).toHaveURL('/experience');
  await expect(link).toBeHidden();
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
});

test('the skip button goes straight to the title', async ({
  page,
  browserName,
}) => {
  await page.goto('/projects');
  // Safari only tabs to buttons with Option held.
  await page.keyboard.press(browserName === 'webkit' ? 'Alt+Tab' : 'Tab');
  await expect(
    page.getByRole('button', { name: 'Skip to content' }),
  ).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('heading', { level: 1 })).toBeFocused();
});

test('pages reflow at 320px, with doubled text and with wide spacing', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of ALL) {
    await page.goto(path);
    expect(await overflow(page), path).toBeLessThanOrEqual(0);
    await page.addStyleTag({
      content:
        '* { line-height: 1.5 !important; letter-spacing: .12em !important; word-spacing: .16em !important }',
    });
    expect(await overflow(page), `${path} spaced`).toBeLessThanOrEqual(0);
  }
  await page.setViewportSize({ width: 768, height: 1024 });
  for (const path of ALL) {
    await page.goto(path);
    await page.addStyleTag({ content: 'html { font-size: 200% }' });
    expect(await overflow(page), `${path} at 200%`).toBeLessThanOrEqual(0);
  }
});

/** Whether the page's first canvas changes over a second. */
async function moves(page: Page) {
  const frame = () =>
    page.evaluate(() =>
      [...document.querySelectorAll('canvas')]
        .find((c) => c.offsetParent)
        ?.toDataURL(),
    );
  // Scenes draw their first frame once the page is interactive.
  await page.waitForFunction(() =>
    [...document.querySelectorAll('canvas')]
      .find((c) => c.offsetParent)
      ?.getContext('2d')
      ?.getImageData(0, 0, 300, 150)
      .data.some(Boolean),
  );
  const first = await frame();
  for (let i = 0; i < 10; i++) {
    await page.waitForTimeout(100);
    if ((await frame()) !== first) return true;
  }
  return false;
}

test('animations can be paused, and stay paused', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.goto('/');
  expect(await moves(page)).toBe(true);
  await page.getByRole('button', { name: 'Pause animations' }).click();
  expect(await moves(page)).toBe(false);
  await page.reload();
  await expect(
    page.getByRole('button', { name: 'Play animations' }),
  ).toBeVisible();
  expect(await moves(page)).toBe(false);
});

test('reduced motion stops everything', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  expect(await moves(page)).toBe(false);
  await expect(page.getByRole('button', { name: /animations/ })).toHaveCount(0);
});

test('the theme can be switched, and is remembered', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 });
  await page.emulateMedia({ colorScheme: 'light' });
  await page.goto('/');
  await page.getByRole('button', { name: 'Switch to dark theme' }).click();
  await expect(page.locator('html')).toHaveClass(/dark/);
  await page.reload();
  await expect(page.locator('html')).toHaveClass(/dark/);
});

test('printing the dark theme gives dark text on white, and says whose it is', async ({
  page,
}) => {
  await page.emulateMedia({ colorScheme: 'dark', media: 'print' });
  await page.goto('/experience');
  await expect(page.getByRole('heading', { level: 1 })).toHaveCSS(
    'color',
    'rgb(27, 30, 49)',
  );
  await expect(page.getByText(/lanceli1416@outlook.com, https/)).toBeVisible();
});

test('the search shortcut does nothing in the terminal', async ({ page }) => {
  await page.goto('/');
  await openTerminal(page).click();
  await expect(page.getByRole('textbox', { name: 'Command' })).toBeFocused();
  await page.keyboard.press('Control+k');
  await page.getByRole('button', { name: 'Exit', exact: true }).click();
  await expect(openTerminal(page)).toBeFocused();
  await expect(page.getByRole('dialog')).toHaveCount(0);
});
