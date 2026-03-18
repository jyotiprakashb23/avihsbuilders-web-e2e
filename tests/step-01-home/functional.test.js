/**
 * Step 01 — Home Page Functional Tests
 * Route: /
 * URL: https://avihsbuilder.com/
 *
 * Interactions covered:
 *  1. Navbar — logo click
 *  2. Navbar — nav link clicks
 *  3. Navbar — "Enquire Now" CTA click
 *  4. Navbar — theme toggle
 *  5. Hero — "Explore Plots" CTA click
 *  6. Hero — "Contact Us" CTA click
 *  7. About snippet — "Learn More About Us" click
 *  8. Projects snippet — "View All" click
 *  9. Projects snippet — "View Plot Details" click
 * 10. Location — "Get Directions" opens external link
 * 11. CTA section — "Enquire Now" click
 * 12. CTA section — "Know More" click
 * 13. Footer — nav link clicks
 * 14. Footer — Privacy Policy click
 * 15. Footer — Terms & Conditions click
 */

import { test, expect } from '@playwright/test';
const ROUTE = '/';

test.describe('[@functional] / — Home Page Functional', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Navbar — Logo ───────────────────────────────────────────────────────
  test('navbar — logo click stays on / (home)', async ({ page }) => {
    await page.getByRole('banner').getByRole('link', { name: /avihs builders/i }).click();
    await expect(page).toHaveURL('/');
  });

  // ── 2. Navbar — Nav Links ──────────────────────────────────────────────────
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

  test('navbar — "Home" link stays on /', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'Home' }).click();
    await expect(page).toHaveURL('/');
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
    await page.waitForTimeout(300); // allow transition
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

  // ── 5. Hero — "Explore Plots" CTA ─────────────────────────────────────────
  test('hero — "Explore Plots" navigates to /projects', async ({ page }) => {
    await page.getByRole('link', { name: /explore plots/i }).click();
    await expect(page).toHaveURL('/projects');
  });

  // ── 6. Hero — "Contact Us" CTA ─────────────────────────────────────────────
  test('hero — "Contact Us" navigates to /contact', async ({ page }) => {
    await page.getByRole('main').getByRole('link', { name: /contact us/i }).first().click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 7. About Snippet — "Learn More About Us" ──────────────────────────────
  test('about snippet — "Learn More About Us" navigates to /about', async ({ page }) => {
    await page.getByRole('link', { name: /learn more about us/i }).click();
    await expect(page).toHaveURL('/about');
  });

  // ── 8. Projects Snippet — "View All" ──────────────────────────────────────
  test('projects snippet — "View All" navigates to /projects', async ({ page }) => {
    await page.getByRole('link', { name: /view all/i }).click();
    await expect(page).toHaveURL('/projects');
  });

  // ── 9. Projects Snippet — "View Plot Details" ─────────────────────────────
  test('projects snippet — "View Plot Details" navigates to /projects', async ({ page }) => {
    await page.getByRole('link', { name: /view plot details/i }).click();
    await expect(page).toHaveURL('/projects');
  });

  // ── 10. Location — "Get Directions" (external link) ───────────────────────
  test('location — "Get Directions" opens Google Maps in new tab', async ({ page, context }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('link', { name: /get directions/i }).click(),
    ]);
    await newPage.waitForLoadState('domcontentloaded');
    expect(newPage.url()).toMatch(/google\.com/i);
    await newPage.close();
  });

  // ── 11. CTA Section — "Enquire Now" ───────────────────────────────────────
  test('CTA section — "Enquire Now" navigates to /contact', async ({ page }) => {
    const main = page.getByRole('main');
    await main.getByRole('link', { name: /enquire now/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 12. CTA Section — "Know More" ─────────────────────────────────────────
  test('CTA section — "Know More" navigates to /about', async ({ page }) => {
    await page.getByRole('link', { name: /know more/i }).click();
    await expect(page).toHaveURL('/about');
  });

  // ── 13. Footer Nav Links ───────────────────────────────────────────────────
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

  // ── 14. Footer — Privacy Policy ────────────────────────────────────────────
  test('footer — "Privacy Policy" link navigates to /privacy-policy', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /privacy policy/i }).click();
    await expect(page).toHaveURL('/privacy-policy');
  });

  // ── 15. Footer — Terms & Conditions ───────────────────────────────────────
  test('footer — "Terms & Conditions" link navigates to /terms', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /terms/i }).click();
    await expect(page).toHaveURL('/terms');
  });
});
