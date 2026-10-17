import { test, expect, type Page } from '@playwright/test';

/**
 * Page-level flow for the Canopy Residences concept site.
 * Everything is driven through roles, names and labels so the test
 * describes what a visitor can do, not how the markup is built.
 */

const viewports = [
  { width: 1440, height: 1000, screenshot: 'public/preview.png' },
  { width: 390, height: 844, screenshot: 'docs/mobile-preview.png' },
];

function collectErrors(page: Page) {
  const errors: string[] = [];
  page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
  page.on('console', msg => {
    if (msg.type() === 'error') errors.push(`console: ${msg.text()}`);
  });
  return errors;
}

for (const viewport of viewports) {
  test(`Canopy Residences visitor flow at ${viewport.width}px`, async ({
    page,
  }) => {
    await page.setViewportSize({
      width: viewport.width,
      height: viewport.height,
    });
    const errors = collectErrors(page);
    await page.goto('/');

    // Identity
    await expect(page).toHaveTitle(/Canopy Residences/);
    await expect(
      page.getByRole('heading', { level: 1, name: 'Canopy Residences' }),
    ).toBeVisible();
    await expect(page.locator('html')).toHaveAttribute('data-motion', 'full');

    // Skip link is the first focus stop and targets the main content
    await page.keyboard.press('Tab');
    const skip = page.getByRole('link', { name: 'Skip to content' });
    await expect(skip).toBeFocused();
    await expect(skip).toHaveAttribute('href', '#content');

    // Full-screen menu: toggle, Escape returns focus, link click closes
    const menuButton = page.getByRole('button', { name: 'Menu', exact: true });
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    const siteMenu = page.getByRole('navigation', { name: 'Site menu' });
    await expect(siteMenu).toBeVisible();
    await expect(menuButton).toHaveAttribute(
      'aria-controls',
      (await siteMenu.getAttribute('id')) ?? 'missing-id',
    );
    await page.keyboard.press('Escape');
    await expect(siteMenu).toHaveCount(0);
    await expect(menuButton).toBeFocused();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');

    await menuButton.click();
    await siteMenu.getByRole('link', { name: 'Homes' }).click();
    await expect(siteMenu).toHaveCount(0);

    // Home layouts: accessible tabs with plans and size ranges
    const layouts = page.getByRole('tablist', { name: 'Home layouts' });
    await expect(layouts.getByRole('tab')).toHaveCount(4);
    const twoBed = layouts.getByRole('tab', { name: 'Two bedrooms' });
    await twoBed.click();
    await expect(twoBed).toHaveAttribute('aria-selected', 'true');
    const panel = page.getByRole('tabpanel');
    await expect(panel).toContainText('74–96 m²');
    await expect(
      panel.getByRole('img', { name: /two bedrooms floor plan/i }),
    ).toBeVisible();
    await page.keyboard.press('ArrowRight');
    const threeBed = layouts.getByRole('tab', { name: 'Three bedrooms' });
    await expect(threeBed).toBeFocused();
    await expect(threeBed).toHaveAttribute('aria-selected', 'true');
    await expect(page.getByRole('tabpanel')).toContainText('108–134 m²');
    await layouts.getByRole('tab', { name: 'Garden duplex' }).click();
    await expect(page.getByRole('tabpanel')).toContainText('142–171 m²');

    // Drawings gallery: modal dialog, counter derived from data, wraps
    const opener = page.getByRole('button', { name: 'View the drawings' });
    await opener.click();
    const dialog = page.getByRole('dialog', { name: 'Drawings' });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveAttribute('aria-modal', 'true');
    await expect(dialog).toContainText('01 / 05');
    await dialog.getByRole('button', { name: 'Next drawing' }).click();
    await expect(dialog).toContainText('02 / 05');
    await dialog.getByRole('button', { name: 'Previous drawing' }).click();
    await dialog.getByRole('button', { name: 'Previous drawing' }).click();
    await expect(dialog).toContainText('05 / 05');
    await expect(dialog.getByRole('img')).toHaveJSProperty('complete', true);
    await page.keyboard.press('Escape');
    await expect(dialog).toHaveCount(0);
    await expect(opener).toBeFocused();

    // Neighbourhood map: pins and list stay in sync, description is live
    const area = page.getByRole('region', { name: 'Around Tallow Reach' });
    const description = area.locator('[aria-live="polite"]');
    const kilnPin = area.getByRole('button', { name: 'Show Kiln Market on map' });
    await kilnPin.click();
    await expect(kilnPin).toHaveAttribute('aria-pressed', 'true');
    await expect(description).toContainText('brickworks');
    await area.getByRole('button', { name: /^Saltmarsh Park/ }).click();
    await expect(
      area.getByRole('button', { name: 'Show Saltmarsh Park on map' }),
    ).toHaveAttribute('aria-pressed', 'true');
    await expect(kilnPin).toHaveAttribute('aria-pressed', 'false');
    await expect(description).toContainText('reed beds');

    // Visit request form: native validation, demo-only confirmation, reset
    const submit = page.getByRole('button', { name: 'Request a visit' });
    await submit.click();
    await expect(page.getByRole('status')).toHaveCount(0);
    expect(
      await page
        .getByLabel('First name')
        .evaluate(el => (el as HTMLInputElement).validity.valid),
    ).toBe(false);
    await page.getByLabel('First name').fill('Demo');
    await page.getByLabel('Last name').fill('Visitor');
    await page.getByLabel('Email address').fill('demo@example.com');
    await page
      .getByRole('checkbox', { name: /concept demo/i })
      .check();
    await submit.click();
    const status = page.getByRole('status');
    await expect(status).toContainText('This is a demo');
    await expect(status).toContainText('Nothing was sent or stored');
    await status.getByRole('button', { name: 'Start a new request' }).click();
    await expect(page.getByRole('status')).toHaveCount(0);
    await expect(page.getByLabel('First name')).toHaveValue('');
    await expect(page.getByLabel('First name')).toBeFocused();

    // No horizontal overflow, every image decoded, no errors
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
    const images = page.locator('main img');
    expect(await images.count()).toBeGreaterThan(0);
    expect(
      await images.evaluateAll(list =>
        list.every(i => (i as HTMLImageElement).naturalWidth > 0),
      ),
    ).toBeTruthy();
    expect(errors).toEqual([]);

    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(2600);
    await page.screenshot({ path: viewport.screenshot, fullPage: false });
  });
}

test('reduced motion disables smooth scroll and the intro', async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  const errors = collectErrors(page);
  await page.goto('/');
  await expect(page.locator('html')).toHaveAttribute('data-motion', 'reduced');
  await expect(page.locator('html')).not.toHaveClass(/lenis/);
  // The hero composition is fully drawn immediately, with no tweened styles
  const composition = page.getByRole('img', {
    name: /terraced building beneath a slatted canopy/i,
  });
  await expect(composition).toBeVisible();
  expect(
    await composition.evaluate(
      el => el.querySelectorAll('[style*="transform"], [style*="opacity"]').length,
    ),
  ).toBe(0);
  expect(errors).toEqual([]);
});
