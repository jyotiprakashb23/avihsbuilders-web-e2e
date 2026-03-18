/**
 * Step 02 — About Page UI Tests
 * Route: /about
 * URL: https://avihsbuilder.com/about
 *
 * Sections covered:
 *  1. Meta / Page title
 *  2. Navbar
 *  3. Hero / Page header
 *  4. Our Story — Who We Are
 *  5. Stats bar
 *  6. Core Values — What Drives Us
 *  7. Team section
 *  8. CTA section
 *  9. Footer
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/about';

test.describe('[@ui] /about — About Page UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Meta ────────────────────────────────────────────────────────────────
  test('page title is "About Us | Avihs Builders"', async ({ page }) => {
    await expect(page).toHaveTitle(/About Us \| Avihs Builders/i);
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
  test('hero — "About Us" label is visible', async ({ page }) => {
    await expect(page.getByText('About Us').first()).toBeVisible();
  });

  test('hero — H1 "Expertly Crafted Spaces for Life" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /expertly crafted spaces for life/i })
    ).toBeVisible();
  });

  // ── 4. Our Story — Who We Are ──────────────────────────────────────────────
  test('our story — "Our Story" label is visible', async ({ page }) => {
    await expect(page.getByText('Our Story')).toBeVisible();
  });

  test('our story — H2 "Who We Are" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /who we are/i })
    ).toBeVisible();
  });

  test('our story — body paragraphs are visible', async ({ page }) => {
    await expect(
      page.getByText(/distinguished real estate developer based in Angul/i)
    ).toBeVisible();
    await expect(
      page.getByText(/technical expertise and a thorough understanding/i)
    ).toBeVisible();
    await expect(
      page.getByText(/integrity, transparency, and the power of a dream home/i)
    ).toBeVisible();
  });

  test('our story — Mission card is visible', async ({ page }) => {
    await expect(page.getByText('Mission')).toBeVisible();
    await expect(
      page.getByText(/deliver premium, thoughtfully developed plots/i)
    ).toBeVisible();
  });

  test('our story — Vision card is visible', async ({ page }) => {
    await expect(page.getByText('Vision')).toBeVisible();
    await expect(
      page.getByText(/most trusted real estate partner/i)
    ).toBeVisible();
  });

  // ── 5. Stats Bar ───────────────────────────────────────────────────────────
  test('stats — "12+" Happy Customers is visible', async ({ page }) => {
    await expect(page.getByText('12+').first()).toBeVisible();
    await expect(page.getByText(/happy customers/i)).toBeVisible();
  });

  test('stats — "100+" Plots Booked is visible', async ({ page }) => {
    await expect(page.getByText('100+').first()).toBeVisible();
    await expect(page.getByText(/plots booked/i)).toBeVisible();
  });

  test('stats — "1" Prime Location is visible', async ({ page }) => {
    await expect(page.getByText(/prime location/i)).toBeVisible();
  });

  test('stats — "3" Core Values is visible', async ({ page }) => {
    await expect(page.getByText(/core values/i).first()).toBeVisible();
  });

  // ── 6. Core Values — What Drives Us ───────────────────────────────────────
  test('core values — "Core Values" label is visible', async ({ page }) => {
    await expect(page.getByText('Core Values').first()).toBeVisible();
  });

  test('core values — H2 "What Drives Us" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /what drives us/i })
    ).toBeVisible();
  });

  test('core values — card 01 "Quality Assurance" is visible', async ({ page }) => {
    await expect(page.getByText('01')).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /quality assurance/i })
    ).toBeVisible();
  });

  test('core values — card 02 "Transparent Dealings" is visible', async ({ page }) => {
    await expect(page.getByText('02', { exact: true })).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /transparent dealings/i })
    ).toBeVisible();
  });

  test('core values — card 03 "Customer-Centric Approach" is visible', async ({ page }) => {
    await expect(page.getByText('03')).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: /customer-centric approach/i })
    ).toBeVisible();
  });

  // ── 7. Team Section ────────────────────────────────────────────────────────
  test('team — "Our Team" label is visible', async ({ page }) => {
    await expect(page.getByText('Our Team', { exact: true })).toBeVisible();
  });

  test('team — H2 "The People Behind Avihs Builders" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /the people behind avihs builders/i })
    ).toBeVisible();
  });

  test('team — Priti Nanda (Project Manager) card is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 4, name: 'Priti Nanda' })).toBeVisible();
    await expect(page.getByText('Project Manager')).toBeVisible();
  });

  test('team — Nick Karter (HR Manager) card is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 4, name: 'Nick Karter' })).toBeVisible();
    await expect(page.getByText('HR Manager')).toBeVisible();
  });

  test('team — Amy Walker (Design Lead) card is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 4, name: 'Amy Walker' })).toBeVisible();
    await expect(page.getByText('Design Lead')).toBeVisible();
  });

  test('team — David Green (Technology Lead) card is visible', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 4, name: 'David Green' })).toBeVisible();
    await expect(page.getByText('Technology Lead')).toBeVisible();
  });

  // ── 8. CTA Section ─────────────────────────────────────────────────────────
  test('CTA — H2 "Ready to work with us?" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /ready to work with us/i })
    ).toBeVisible();
  });

  test('CTA — subtitle paragraph is visible', async ({ page }) => {
    await expect(
      page.getByText(/explore our available plots or get in touch/i)
    ).toBeVisible();
  });

  test('CTA — "Explore Projects" links to /projects', async ({ page }) => {
    const link = page.getByRole('link', { name: /explore projects/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/projects');
  });

  test('CTA — "Contact Us" links to /contact', async ({ page }) => {
    const link = page.getByRole('main').getByRole('link', { name: /contact us/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/contact');
  });

  // ── 9. Footer ──────────────────────────────────────────────────────────────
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
