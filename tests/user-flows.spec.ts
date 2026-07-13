import { test, expect } from '@playwright/test';

test('homepage loads and navigation works', async ({ page }) => {
  await page.goto('/');
  
  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/EduVerse/);
  
  // Click on the Assessment link in navigation
  await page.click('nav >> text=home.assessment');
  
  // Expect URL to change
  await expect(page).toHaveURL(/.*assessment/);
});
