/**
 * TEMPLATE — UI Test
 * Route: /ROUTE_HERE
 * Step: XX
 *
 * HOW TO USE:
 *  1. Copy this file to tests/step-XX-routename/ui.test.js
 *  2. Replace ROUTE_HERE, PAGE_TITLE, and section checks below
 *  3. Run: npx playwright test tests/step-XX-routename/ui.test.js
 */

const { test, expect } = require('@playwright/test');

// ─── Config ──────────────────────────────────────────────────────────────────
const ROUTE = '/ROUTE_HERE';
const PAGE_TITLE_PATTERN = /Expected Page Title/i;

test.describe('[@ui] /ROUTE_HERE — UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Meta & Page ─────────────────────────────────────────────────────────
  test('page title matches', async ({ page }) => {
    await expect(page).toHaveTitle(PAGE_TITLE_PATTERN);
  });

  // ── 2. Navbar ──────────────────────────────────────────────────────────────
  test('navbar — logo is visible', async ({ page }) => {
    const logo = page.getByRole('link', { name: /avihs builders/i }).first();
    await expect(logo).toBeVisible();
  });

  test('navbar — all nav links present', async ({ page }) => {
    const nav = page.getByRole('navigation');
    await expect(nav.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Projects' })).toBeVisible();
    await expect(nav.getByRole('link', { name: 'Contact' })).toBeVisible();
  });

  test('navbar — theme toggle button is present', async ({ page }) => {
    await expect(page.getByRole('button', { name: /toggle day\/night theme/i })).toBeVisible();
  });

  test('navbar — enquire now CTA is present', async ({ page }) => {
    const header = page.locator('header, [role="banner"]');
    await expect(header.getByRole('link', { name: /enquire now/i })).toBeVisible();
  });

  // ── 3. Hero / Main Section ─────────────────────────────────────────────────
  test('hero — heading is visible', async ({ page }) => {
    // TODO: replace with actual heading text for this route
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  });

  // ── 4. Sections ────────────────────────────────────────────────────────────
  // TODO: add section-specific checks here

  // ── 5. Footer ──────────────────────────────────────────────────────────────
  test('footer — copyright text is visible', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer).toContainText('Avihs Builders');
  });

  test('footer — privacy policy link exists', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer.getByRole('link', { name: /privacy policy/i })).toBeVisible();
  });

  test('footer — terms & conditions link exists', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer.getByRole('link', { name: /terms/i })).toBeVisible();
  });
});
