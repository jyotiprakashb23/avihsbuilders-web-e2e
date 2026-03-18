/**
 * Step 05 — Terms & Conditions Page UI Tests
 * Route: /terms
 * URL: https://avihsbuilder.com/terms
 *
 * Sections covered:
 *  1. Meta / Page title
 *  2. Navbar
 *  3. Hero / Page header
 *  4. Content sections (Use of Website → Contact)
 *  5. Footer
 *
 * Known content bug (report to developer):
 *  - "Use of Website" section references "avihsbuilders.com" (with an 's')
 *    but the actual domain is "avihsbuilder.com" (without 's').
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/terms';

test.describe('[@ui] /terms — Terms & Conditions Page UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Meta ────────────────────────────────────────────────────────────────
  test('page title is "Terms & Conditions | Avihs Builders"', async ({ page }) => {
    await expect(page).toHaveTitle(/Terms & Conditions \| Avihs Builders/i);
  });

  // ── 2. Navbar ──────────────────────────────────────────────────────────────
  test('navbar — logo is visible', async ({ page }) => {
    await expect(
      page.getByRole('banner').getByRole('link', { name: /avihs builders/i })
    ).toBeVisible();
  });

  test('navbar — Home link present with href "/"', async ({ page }) => {
    const link = page.getByRole('navigation').getByRole('link', { name: 'Home' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/');
  });

  test('navbar — About Us link present with href "/about"', async ({ page }) => {
    const link = page.getByRole('navigation').getByRole('link', { name: 'About Us' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/about');
  });

  test('navbar — Projects link present with href "/projects"', async ({ page }) => {
    const link = page.getByRole('navigation').getByRole('link', { name: 'Projects' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/projects');
  });

  test('navbar — Contact link present with href "/contact"', async ({ page }) => {
    const link = page.getByRole('navigation').getByRole('link', { name: 'Contact' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/contact');
  });

  test('navbar — theme toggle button is present', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: /toggle day\/night theme/i })
    ).toBeVisible();
  });

  test('navbar — "Enquire Now" CTA links to /contact', async ({ page }) => {
    const cta = page.getByRole('banner').getByRole('link', { name: /enquire now/i });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', '/contact');
  });

  // ── 3. Hero / Page Header ──────────────────────────────────────────────────
  test('hero — "Legal" label is visible', async ({ page }) => {
    await expect(page.getByText('Legal').first()).toBeVisible();
  });

  test('hero — H1 "Terms & Conditions" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /terms & conditions/i })
    ).toBeVisible();
  });

  test('hero — "Last updated: March 2026" is visible', async ({ page }) => {
    await expect(page.getByText(/last updated: march 2026/i)).toBeVisible();
  });

  // ── 4. Content Sections ────────────────────────────────────────────────────
  test('content — H2 "Use of Website" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /use of website/i })).toBeVisible();
    await expect(page.getByText(/informational purposes only/i)).toBeVisible();
  });

  // BUG: This test documents the incorrect domain name in the Terms copy.
  // The text says "avihsbuilders.com" but should be "avihsbuilder.com".
  test('[BUG] "Use of Website" section contains incorrect domain "avihsbuilders.com"', async ({ page }) => {
    const section = page.getByRole('heading', { level: 2, name: /use of website/i });
    const paragraph = section.locator('..').locator('p');
    await expect(paragraph).toContainText('avihsbuilders.com');
  });

  test('content — H2 "Property Information" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /property information/i })).toBeVisible();
    await expect(page.getByText(/subject to change without notice/i)).toBeVisible();
  });

  test('content — H2 "No Guarantee" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /no guarantee/i })).toBeVisible();
    await expect(page.getByText(/makes no warranties/i)).toBeVisible();
  });

  test('content — H2 "Intellectual Property" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /intellectual property/i })).toBeVisible();
    await expect(page.getByText(/logos, trademarks, and images/i)).toBeVisible();
  });

  test('content — H2 "Limitation of Liability" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /limitation of liability/i })).toBeVisible();
    await expect(page.getByText(/not be liable for any direct, indirect/i)).toBeVisible();
  });

  test('content — H2 "Third-Party Links" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /third-party links/i })).toBeVisible();
    await expect(page.getByText(/not responsible for the content/i)).toBeVisible();
  });

  test('content — H2 "Governing Law" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /governing law/i })).toBeVisible();
    await expect(page.getByText(/laws of India/i)).toBeVisible();
    await expect(page.getByText(/jurisdiction of courts in Odisha/i)).toBeVisible();
  });

  test('content — H2 "Changes to Terms" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /changes to terms/i })).toBeVisible();
    await expect(page.getByText(/right to update these Terms at any time/i)).toBeVisible();
  });

  test('content — H2 "Contact" section is visible', async ({ page }) => {
    await expect(
      page.getByRole('main').getByRole('heading', { level: 2, name: /contact/i })
    ).toBeVisible();
    await expect(page.getByText(/queries regarding these Terms/i)).toBeVisible();
  });

  // ── 5. Footer ──────────────────────────────────────────────────────────────
  test('footer — explore nav links are present', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Projects' })).toBeVisible();
    await expect(footer.getByRole('link', { name: /contact us/i })).toBeVisible();
  });

  test('footer — Privacy Policy link present with href "/privacy-policy"', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    const link = footer.getByRole('link', { name: /privacy policy/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/privacy-policy');
  });

  test('footer — Terms & Conditions link present with href "/terms"', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    const link = footer.getByRole('link', { name: /terms/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/terms');
  });

  test('footer — copyright "© 2026 Avihs Builders" is visible', async ({ page }) => {
    await expect(
      page.locator('footer, [role="contentinfo"]')
    ).toContainText('© 2026 Avihs Builders');
  });
});
