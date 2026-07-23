import { test, expect } from '@playwright/test';

test('EPAM - open Services menu and verify Client Work page', async ({ page }) => {
  await page.goto('https://www.epam.com/');

  // Open the Services menu from the header navigation.
  await page.getByRole('link', { name: /^Services$/ }).hover();

  // Click the client work link from the Services menu.
  await page.getByRole('link', { name: 'Explore Our Client Work' }).click();

  // Verify the Client Work text is visible on the destination page.
  await expect(page.getByText('Client Work', { exact: true })).toBeVisible();
});
