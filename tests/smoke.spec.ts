import { test, expect } from '@playwright/test';

test('Example Domain page loads', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle('Example Domain');
  console.log('hello world');
});
