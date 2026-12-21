import { test, expect } from '@playwright/test';

test.describe('EPAM Client Work navigation', () => {
  test('navigates from Services to Client Work', async ({ page }) => {
    await page.goto('https://www.epam.com/');

    const cookieAcceptButton = page.getByRole('button', { name: /accept all/i });
    if (await cookieAcceptButton.isVisible().catch(() => false)) {
      await cookieAcceptButton.click();
    }

    await page.getByRole('link', { name: 'Services', exact: true }).last().click();
    await expect(page).toHaveURL(/\/services$/);

    await page.getByRole('link', { name: 'Explore Our Client Work', exact: true }).click({ force: true });
    await expect(page).toHaveURL(/\/services\/client-work$/);
    await expect(page.getByRole('heading', { name: 'Client Work', exact: true })).toBeVisible();
  });
});
