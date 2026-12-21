import { test, expect } from '@playwright/test';

test('navigate from Services to EPAM Client Work', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  // Cookie consent is optional and only handled when it is shown.
  const acceptCookies = page.getByRole('button', { name: 'Accept All' });
  if (await acceptCookies.isVisible().catch(() => false)) {
    await acceptCookies.click();
  }

  // Open Services navigation and follow its Client Work link.
  await page.getByRole('button', { name: 'Expand: Services' }).click();
  await page.getByRole('link', { name: 'Client Work', exact: true }).click();

  await expect(page).toHaveURL(/\/services\/client-work\/?$/);
  await expect(page.getByRole('heading', { name: 'Client Work', exact: true })).toBeVisible();
});
