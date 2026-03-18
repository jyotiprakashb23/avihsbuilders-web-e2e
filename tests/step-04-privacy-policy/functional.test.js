/**
 * Step 04 — Privacy Policy Page Functional Tests
 * Route: /privacy-policy
 * URL: https://avihsbuilder.com/privacy-policy
 *
 * Interactions covered:
 *  1. Navbar — logo click
 *  2. Navbar — nav link clicks
 *  3. Navbar — "Enquire Now" CTA click
 *  4. Navbar — theme toggle
 *  5. Footer — nav link clicks
 *  6. Footer — Privacy Policy click (self-link)
 *  7. Footer — Terms & Conditions click
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/privacy-policy';

test.describe('[@functional] /privacy-policy — Privacy Policy Page Functional', () => {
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

  // [BUG] Night mode contrast check — text must remain readable after toggle
  test('[BUG] theme toggle — body text is not readable in night mode (contrast failure)', async ({ page }) => {
    await page.getByRole('button', { name: /toggle day\/night theme/i }).click();
    await page.waitForTimeout(300);

    // Sample the H2 "Introduction" heading color after toggle
    const heading = page.getByRole('heading', { level: 2, name: /introduction/i });
    const color = await heading.evaluate(el => getComputedStyle(el).color);
    const bgColor = await page.evaluate(() => getComputedStyle(document.body).backgroundColor);

    // Parse rgb values
    const parse = (rgb) => rgb.match(/\d+/g).map(Number);
    const [r, g, b] = parse(color);
    const [br, bg, bb] = parse(bgColor);

    // Relative luminance formula (WCAG)
    const lum = (c) => { const s = c / 255; return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4); };
    const textLum = 0.2126 * lum(r) + 0.7152 * lum(g) + 0.0722 * lum(b);
    const bgLum   = 0.2126 * lum(br) + 0.7152 * lum(bg) + 0.0722 * lum(bb);
    const lighter = Math.max(textLum, bgLum);
    const darker  = Math.min(textLum, bgLum);
    const contrastRatio = (lighter + 0.05) / (darker + 0.05);

    // WCAG AA requires minimum 4.5:1 for normal text
    expect(contrastRatio, `Contrast ratio in night mode is ${contrastRatio.toFixed(2)}:1 — fails WCAG AA (4.5:1 required)`).toBeGreaterThanOrEqual(4.5);
  });

  // ── 5. Footer Nav Links ────────────────────────────────────────────────────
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

  // ── 6. Footer — Privacy Policy (self-link) ─────────────────────────────────
  test('footer — "Privacy Policy" link stays on /privacy-policy', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /privacy policy/i }).click();
    await expect(page).toHaveURL('/privacy-policy');
  });

  // ── 7. Footer — Terms & Conditions ────────────────────────────────────────
  test('footer — "Terms & Conditions" navigates to /terms', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /terms/i }).click();
    await expect(page).toHaveURL('/terms');
  });
});
