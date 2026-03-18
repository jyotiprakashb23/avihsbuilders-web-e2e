/**
 * TEMPLATE — Functional Test
 * Route: /ROUTE_HERE
 * Step: XX
 *
 * HOW TO USE:
 *  1. Copy this file to tests/step-XX-routename/functional.test.js
 *  2. Replace ROUTE_HERE and interaction checks below
 *  3. Run: npx playwright test tests/step-XX-routename/functional.test.js
 */

import { test, expect } from '@playwright/test';

// ─── Config ──────────────────────────────────────────────────────────────────
const ROUTE = '/ROUTE_HERE';

test.describe('[@functional] /ROUTE_HERE — Functional', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Navigation Links ────────────────────────────────────────────────────
  test('navbar — Home link navigates to /', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL('/');
  });

  test('navbar — About Us link navigates to /about', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'About Us' }).click();
    await expect(page).toHaveURL('/about');
  });

  test('navbar — Projects link navigates to /projects', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL('/projects');
  });

  test('navbar — Contact link navigates to /contact', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('/contact');
  });

  test('navbar — Enquire Now CTA navigates to /contact', async ({ page }) => {
    const header = page.locator('header, [role="banner"]');
    await header.getByRole('link', { name: /enquire now/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 2. Theme Toggle ────────────────────────────────────────────────────────
  test('theme toggle — switches theme on click', async ({ page }) => {
    const html = page.locator('html');
    const before = await html.getAttribute('class') || await html.getAttribute('data-theme') || '';
    await page.getByRole('button', { name: /toggle day\/night theme/i }).click();
    const after = await html.getAttribute('class') || await html.getAttribute('data-theme') || '';
    expect(before).not.toEqual(after);
  });

  // ── 3. Route-Specific Interactions ────────────────────────────────────────
  // TODO: add interactions specific to this route

  // ── 4. Footer Links ────────────────────────────────────────────────────────
  test('footer — Privacy Policy link navigates to /privacy-policy', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /privacy policy/i }).click();
    await expect(page).toHaveURL('/privacy-policy');
  });

  test('footer — Terms link navigates to /terms', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /terms/i }).click();
    await expect(page).toHaveURL('/terms');
  });
});
