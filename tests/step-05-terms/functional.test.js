/**
 * Step 05 — Terms & Conditions Page Functional Tests
 * Route: /terms
 * URL: https://avihsbuilder.com/terms
 *
 * Interactions covered:
 *  1. Navbar — logo click
 *  2. Navbar — nav link clicks
 *  3. Navbar — "Enquire Now" CTA click
 *  4. Footer — nav link clicks
 *  5. Footer — Privacy Policy click
 *  6. Footer — Terms & Conditions click (self-link)
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/terms';

test.describe('[@functional] /terms — Terms & Conditions Page Functional', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Navbar — Logo ───────────────────────────────────────────────────────
  test('navbar — logo click navigates to /', async ({ page }) => {
    await page.getByRole('banner').getByRole('link', { name: /avihs builders/i }).click();
    await expect(page).toHaveURL('/');
  });

  // ── 2. Navbar — Nav Links ──────────────────────────────────────────────────
  test('navbar — "Home" link navigates to /', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL('/');
  });

  test('navbar — "About Us" link navigates to /about', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'About Us' }).click();
    await expect(page).toHaveURL('/about');
  });

  test('navbar — "Projects" link navigates to /projects', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL('/projects');
  });

  test('navbar — "Contact" link navigates to /contact', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 3. Navbar — Enquire Now CTA ────────────────────────────────────────────
  test('navbar — "Enquire Now" CTA navigates to /contact', async ({ page }) => {
    await page.getByRole('banner').getByRole('link', { name: /enquire now/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 4. Footer Nav Links ────────────────────────────────────────────────────
  test('footer — "Home" link navigates to /', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL('/');
  });

  test('footer — "About Us" link navigates to /about', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: 'About Us' }).click();
    await expect(page).toHaveURL('/about');
  });

  test('footer — "Projects" link navigates to /projects', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL('/projects');
  });

  test('footer — "Contact Us" link navigates to /contact', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /contact us/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 6. Footer — Privacy Policy ─────────────────────────────────────────────
  test('footer — "Privacy Policy" navigates to /privacy-policy', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /privacy policy/i }).click();
    await expect(page).toHaveURL('/privacy-policy');
  });

  // ── 7. Footer — Terms & Conditions (self-link) ────────────────────────────
  test('footer — "Terms & Conditions" stays on /terms', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /terms/i }).click();
    await expect(page).toHaveURL('/terms');
  });
});
