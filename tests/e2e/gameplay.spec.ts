import { test, expect } from '@playwright/test';

test.describe('Maths Quest PWA - End-to-End Scenarios', () => {
  
  test.beforeEach(async ({ page }) => {
    // Clear localStorage before each test
    await page.goto('/');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
  });

  test('Onboarding & Dashboard navigation', async ({ page }) => {
    await page.goto('/#/profiles');
    
    // Create new profile Fiona
    await page.click('button:has-text("Add Profile")');
    await page.fill('input[placeholder="e.g. Fiona"]', 'Fiona');
    await page.click('button:has-text("Save")');

    // Verify profile listed
    await expect(page.locator('h3:has-text("Fiona")')).toBeVisible();

    // Select profile
    await page.click('h3:has-text("Fiona")');

    // Verify navigated to Dashboard
    await expect(page.locator('h2:has-text("Hi, Fiona!")')).toBeVisible();
    await expect(page.locator('h3:has-text("Start Journey")')).toBeVisible();
  });

  test('Focus Mode Gameplay execution', async ({ page }) => {
    // Setup profile
    await page.goto('/#/profiles');
    await page.click('button:has-text("Add Profile")');
    await page.fill('input[placeholder="e.g. Fiona"]', 'Fiona');
    await page.click('button:has-text("Save")');
    await page.click('h3:has-text("Fiona")');

    // Start Focus Mode Stage 1
    await page.click('h3:has-text("Start Journey")');
    await page.click('button:has-text("Stage 1")');
    await page.click('button:has-text("Start Quest")');

    // Verify Gameplay layout
    await expect(page.locator('text=Question 1 of 10')).toBeVisible();
    
    // Submit answer (interact with custom keyboard)
    await page.click('button[aria-label="Input key 1"]');
    await expect(page.getByLabel('User Answer draft')).toHaveText('1');
  });

  test('Guest Mode ephemeral play', async ({ page }) => {
    await page.goto('/#/profiles');
    await page.click('button:has-text("Guest Mode")');

    // Navigated directly
    await expect(page.locator('h2:has-text("Fáilte! Welcome, Guest!")')).toBeVisible();
  });
});
