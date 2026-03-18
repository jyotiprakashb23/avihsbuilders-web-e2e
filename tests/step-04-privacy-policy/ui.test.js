/**
 * Step 04 — Privacy Policy Page UI Tests
 * Route: /privacy-policy
 * URL: https://avihsbuilder.com/privacy-policy
 *
 * Sections covered:
 *  1. Meta / Page title
 *  2. Navbar
 *  3. Hero / Page header
 *  4. Content sections (Introduction → Contact)
 *  5. Footer
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/privacy-policy';

test.describe('[@ui] /privacy-policy — Privacy Policy Page UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Meta ────────────────────────────────────────────────────────────────
  test('page title is "Privacy Policy | Avihs Builders"', async ({ page }) => {
    await expect(page).toHaveTitle(/Privacy Policy \| Avihs Builders/i);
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

  test('hero — H1 "Privacy Policy" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /privacy policy/i })
    ).toBeVisible();
  });

  test('hero — "Last updated: March 2026" is visible', async ({ page }) => {
    await expect(page.getByText(/last updated: march 2026/i)).toBeVisible();
  });

  // ── 4. Content Sections ────────────────────────────────────────────────────
  test('content — H2 "Introduction" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /introduction/i })).toBeVisible();
    await expect(page.getByText(/committed to protecting your personal information/i)).toBeVisible();
  });

  test('content — H2 "Information We Collect" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /information we collect/i })).toBeVisible();
    await expect(page.getByText(/name, phone number, and email address/i)).toBeVisible();
    await expect(page.getByText(/location data/i)).toBeVisible();
    await expect(page.getByText(/browser and device information/i)).toBeVisible();
  });

  test('content — H2 "How We Use Your Information" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /how we use your information/i })).toBeVisible();
    await expect(page.getByText(/respond to enquiries/i)).toBeVisible();
    await expect(page.getByText(/improve our website and services/i)).toBeVisible();
    await expect(page.getByText(/send relevant updates/i)).toBeVisible();
  });

  test('content — H2 "Data Sharing" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /data sharing/i })).toBeVisible();
    await expect(page.getByText(/do not sell or share your personal data/i)).toBeVisible();
  });

  test('content — H2 "Cookies" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /cookies/i })).toBeVisible();
    await expect(page.getByText(/improve your browsing experience/i)).toBeVisible();
  });

  test('content — H2 "Data Security" is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /data security/i })).toBeVisible();
    await expect(page.getByText(/appropriate technical measures/i)).toBeVisible();
  });

  test('content — H2 "Your Rights" with all 4 rights is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 2, name: /your rights/i })).toBeVisible();
    await expect(page.getByText(/access the personal data we hold/i)).toBeVisible();
    await expect(page.getByText(/request correction of inaccurate data/i)).toBeVisible();
    await expect(page.getByText(/request deletion of your personal data/i)).toBeVisible();
    await expect(page.getByText(/withdraw consent at any time/i)).toBeVisible();
  });

  test('content — H2 "Contact" section is visible', async ({ page }) => {
    await expect(
      page.getByRole('main').getByRole('heading', { level: 2, name: /contact/i })
    ).toBeVisible();
    await expect(page.getByText(/privacy-related queries/i)).toBeVisible();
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
