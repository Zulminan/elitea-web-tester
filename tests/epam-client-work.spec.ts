import { test, expect } from '@playwright/test';

test.describe('EPAM Client Work navigation', () => {
  test('opens Client Work from the Services page', async ({ page }) => {
    await page.goto('https://www.epam.com/');

    // Accept cookie consent only if the banner is shown.
    const acceptCookies = page.getByRole('button', { name: /accept all/i });
    if (await acceptCookies.isVisible().catch(() => false)) {
      await acceptCookies.click();
    }

    // The Services menu has a link to its page and a separate expand button.
    await page.getByRole('link', { name: 'Services', exact: true }).last().click();
    await expect(page).toHaveURL(/\/services\/?$/);

    await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
    await expect(page).toHaveURL(/\/services\/client-work\/?$/);
    await expect(page.getByRole('heading', { name: 'Client Work', level: 1 })).toBeVisible();
  });
});
