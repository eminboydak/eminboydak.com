import { test, expect } from '@playwright/test';

test.describe('projects index', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/projects');
  });

  test('lists both projects and links to their detail pages', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Stancona', exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'AEB Mühendislik', exact: true })).toBeVisible();
    await expect(page.locator('a[href="/projects/stancona"]')).toBeVisible();
    await expect(page.locator('a[href="/projects/aeb-muhendislik"]')).toBeVisible();
  });

  test('personal projects are only a note, not cards', async ({ page }) => {
    await expect(page.getByText(/kişisel projeler/i)).toHaveCount(1);
    await expect(page.getByText(/geliştirme aşamasında/)).toBeVisible();
    await expect(page.getByText('tezgah', { exact: false })).toHaveCount(0);
    await expect(page.getByText('duckTerm', { exact: false })).toHaveCount(0);
  });

  test('no horizontal overflow', async ({ page }) => {
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });

  test('full page screenshot', async ({ page }) => {
    await page.screenshot({ path: 'e2e/shots/projects-full.png', fullPage: true });
  });
});

test.describe('project detail', () => {
  test('story markers and expandable sub-projects', async ({ page }) => {
    await page.goto('/projects/stancona');
    await expect(page.locator('main h1')).toHaveText('Stancona');
    await expect(page.getByText('problem →')).toBeVisible();
    await expect(page.getByText('çözüm →')).toBeVisible();
    await expect(page.getByText('sonuç →')).toBeVisible();

    // sub-projects start collapsed, expand on click
    const first = page.locator('details').first();
    await expect(first.locator('p')).toBeHidden();
    await first.locator('summary').click();
    await expect(first.locator('p')).toBeVisible();
    await expect(first.locator('p')).toContainText('Pazar ve abonelik');

    // back link to index
    await expect(page.locator('a[href="/projects"]').first()).toBeVisible();
  });

  test('EN detail page mirrors TR', async ({ page }) => {
    await page.goto('/en/projects/stancona');
    await expect(page.locator('main h1')).toHaveText('Stancona');
    await expect(page.getByText('solution →')).toBeVisible();
    await expect(page.locator('a[href="/en/projects"]').first()).toBeVisible();
  });

  test('no horizontal overflow on detail', async ({ page }) => {
    await page.goto('/projects/aeb-muhendislik');
    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth > document.documentElement.clientWidth,
    );
    expect(overflow).toBe(false);
  });

  test('detail page screenshot', async ({ page }) => {
    await page.goto('/projects/stancona');
    await page.screenshot({ path: 'e2e/shots/project-detail-full.png', fullPage: true });
  });
});
