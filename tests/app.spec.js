import { test, expect } from '@playwright/test';

test('page loads with title', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('title')).toHaveText('Dummy CI App');
});

test('counter starts at zero', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByTestId('count')).toHaveText('Count: 0');
});

test('increment button increases the count', async ({ page }) => {
  await page.goto('/');
  const button = page.getByTestId('increment');
  await button.click();
  await expect(page.getByTestId('count')).toHaveText('Count: 1');
  await button.click();
  await expect(page.getByTestId('count')).toHaveText('Count: 2');
});
