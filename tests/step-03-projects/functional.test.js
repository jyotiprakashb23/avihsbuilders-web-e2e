/**
 * Step 03 — Projects Page Functional Tests
 * Route: /projects
 * URL: https://avihsbuilder.com/projects
 *
 * Interactions covered:
 *  1. Navbar — logo click
 *  2. Navbar — nav link clicks
 *  3. Navbar — "Enquire Now" CTA click
 *  4. Navbar — theme toggle
 *  5. Pricing — "Enquire Now" click
 *  6. Pricing — "Book Site Visit" click
 *  7. Bottom CTA — "Enquire Now" click
 *  8. Footer — nav link clicks
 *  9. Footer — Privacy Policy click
 * 10. Footer — Terms & Conditions click
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/projects';

test.describe('[@functional] /projects — Projects Page Functional', () => {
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

  test('navbar — "Projects" link stays on /projects', async ({ page }) => {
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

  // ── 4. Navbar — Theme Toggle ───────────────────────────────────────────────
  test('theme toggle — data-theme attribute changes on click', async ({ page }) => {
    const html = page.locator('html');
    const initialTheme = await html.getAttribute('data-theme');
    await page.getByRole('button', { name: /toggle day\/night theme/i }).click();
    await page.waitForTimeout(300);
    const newTheme = await html.getAttribute('data-theme');
    expect(newTheme).not.toEqual(initialTheme);
  });

  test('theme toggle — clicking twice returns to original theme', async ({ page }) => {
    const html = page.locator('html');
    const initialTheme = await html.getAttribute('data-theme');
    const btn = page.getByRole('button', { name: /toggle day\/night theme/i });
    await btn.click();
    await page.waitForTimeout(300);
    await btn.click();
    await page.waitForTimeout(300);
    const finalTheme = await html.getAttribute('data-theme');
    expect(finalTheme).toEqual(initialTheme);
  });

  // ── 5. Pricing — "Enquire Now" ────────────────────────────────────────────
  test('pricing — "Enquire Now" navigates to /contact', async ({ page }) => {
    await page.getByRole('main').getByRole('link', { name: /enquire now/i }).first().click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 6. Pricing — "Book Site Visit" ────────────────────────────────────────
  test('pricing — "Book Site Visit" navigates to /contact', async ({ page }) => {
    await page.getByRole('link', { name: /book site visit/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 7. Bottom CTA — "Enquire Now" ─────────────────────────────────────────
  test('bottom CTA — "Enquire Now" navigates to /contact', async ({ page }) => {
    await page.getByRole('main').getByRole('link', { name: /enquire now/i }).last().click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 8. Footer Nav Links ────────────────────────────────────────────────────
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

  test('footer — "Projects" link stays on /projects', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: 'Projects' }).click();
    await expect(page).toHaveURL('/projects');
  });

  test('footer — "Contact Us" link navigates to /contact', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /contact us/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 9. Footer — Privacy Policy ─────────────────────────────────────────────
  test('footer — "Privacy Policy" navigates to /privacy-policy', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /privacy policy/i }).click();
    await expect(page).toHaveURL('/privacy-policy');
  });

  // ── 10. Footer — Terms & Conditions ───────────────────────────────────────
  test('footer — "Terms & Conditions" navigates to /terms', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /terms/i }).click();
    await expect(page).toHaveURL('/terms');
  });
});
