/**
 * Step 01 — Home Page UI Tests
 * Route: /
 * URL: https://avihsbuilder.com/
 *
 * Sections covered:
 *  1. Meta / Page title
 *  2. Navbar
 *  3. Hero section
 *  4. Stats bar
 *  5. About Us snippet
 *  6. Projects snippet
 *  7. Why Choose Us
 *  8. Location section
 *  9. CTA section
 * 10. Footer
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/';

test.describe('[@ui] / — Home Page UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Meta ────────────────────────────────────────────────────────────────
  test('page title contains "Avihs Builders"', async ({ page }) => {
    await expect(page).toHaveTitle(/Avihs Builders/i);
  });

  // ── 2. Navbar ──────────────────────────────────────────────────────────────
  test('navbar — logo is visible', async ({ page }) => {
    const logo = page.getByRole('banner').getByRole('link', { name: /avihs builders/i });
    await expect(logo).toBeVisible();
  });

  test('navbar — Home link is present with href "/"', async ({ page }) => {
    const link = page.getByRole('navigation').getByRole('link', { name: 'Home' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/');
  });

  test('navbar — About Us link is present with href "/about"', async ({ page }) => {
    const link = page.getByRole('navigation').getByRole('link', { name: 'About Us' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/about');
  });

  test('navbar — Projects link is present with href "/projects"', async ({ page }) => {
    const link = page.getByRole('navigation').getByRole('link', { name: 'Projects' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/projects');
  });

  test('navbar — Contact link is present with href "/contact"', async ({ page }) => {
    const link = page.getByRole('navigation').getByRole('link', { name: 'Contact' });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/contact');
  });

  test('navbar — theme toggle button is present', async ({ page }) => {
    await expect(
      page.getByRole('button', { name: /toggle day\/night theme/i })
    ).toBeVisible();
  });

  test('navbar — "Enquire Now" CTA is visible in header', async ({ page }) => {
    const cta = page.getByRole('banner').getByRole('link', { name: /enquire now/i });
    await expect(cta).toBeVisible();
    await expect(cta).toHaveAttribute('href', '/contact');
  });

  // ── 3. Hero Section ────────────────────────────────────────────────────────
  test('hero — H1 heading "Shaping Dreams, Building Futures." is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /shaping dreams/i })
    ).toBeVisible();
  });

  test('hero — subtitle paragraph is visible', async ({ page }) => {
    await expect(
      page.getByText(/Premium residential plots in the heart of Angul/i).first()
    ).toBeVisible({ timeout: 10000 });
  });

  test('hero — "Explore Plots" button links to /projects', async ({ page }) => {
    const btn = page.getByRole('link', { name: /explore plots/i });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute('href', '/projects');
  });

  test('hero — "Contact Us" button links to /contact', async ({ page }) => {
    const btn = page.getByRole('link', { name: /contact us/i }).first();
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute('href', '/contact');
  });

  // ── 4. Stats Bar ───────────────────────────────────────────────────────────
  test('stats — "12+" Happy Customers is visible', async ({ page }) => {
    await expect(page.getByText('12+')).toBeVisible();
    await expect(page.getByText(/happy customers/i)).toBeVisible();
  });

  test('stats — "100+" Plots Booked is visible', async ({ page }) => {
    await expect(page.getByText('100+')).toBeVisible();
    await expect(page.getByText(/plots booked/i)).toBeVisible();
  });

  test('stats — "1,600" Sq Ft is visible', async ({ page }) => {
    await expect(page.getByText('1,600', { exact: true }).first()).toBeVisible();
    await expect(page.getByText(/sq ft plots/i)).toBeVisible();
  });

  test('stats — "₹17L" Starting Price is visible', async ({ page }) => {
    await expect(page.getByText('₹17L')).toBeVisible();
    await expect(page.getByText(/starting price/i)).toBeVisible();
  });

  // ── 5. About Us Snippet ────────────────────────────────────────────────────
  test('about snippet — H2 "Welcome to Avihs Builders" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /welcome to avihs builders/i })
    ).toBeVisible();
  });

  test('about snippet — "Learn More About Us" link points to /about', async ({ page }) => {
    const link = page.getByRole('link', { name: /learn more about us/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/about');
  });

  // ── 6. Projects Snippet ────────────────────────────────────────────────────
  test('projects snippet — H2 heading is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /premium plots in the heart of angul/i })
    ).toBeVisible();
  });

  test('projects snippet — "View All" link points to /projects', async ({ page }) => {
    const link = page.getByRole('link', { name: /view all/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/projects');
  });

  test('projects snippet — project card shows "Available" status', async ({ page }) => {
    await expect(page.getByText('Available').first()).toBeVisible();
  });

  test('projects snippet — project card H3 "Avihs Residential Plots" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /avihs residential plots/i })
    ).toBeVisible();
  });

  test('projects snippet — "View Plot Details" link points to /projects', async ({ page }) => {
    const link = page.getByRole('link', { name: /view plot details/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/projects');
  });

  // ── 7. Why Choose Us ───────────────────────────────────────────────────────
  test('why choose us — H2 "Built on Trust, Driven by Excellence" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /built on trust/i })
    ).toBeVisible();
  });

  test('why choose us — Quality Assurance card is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /quality assurance/i })
    ).toBeVisible();
  });

  test('why choose us — Transparent Dealings card is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /transparent dealings/i })
    ).toBeVisible();
  });

  test('why choose us — Customer-Centric card is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /customer-centric/i })
    ).toBeVisible();
  });

  // ── 8. Location Section ────────────────────────────────────────────────────
  test('location — H2 "Culturally Rich & Conveniently Located" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /culturally rich/i })
    ).toBeVisible();
  });

  test('location — bullet list items are visible', async ({ page }) => {
    await expect(page.getByText(/close to educational institutions/i)).toBeVisible();
    await expect(page.getByText(/access to healthcare facilities/i)).toBeVisible();
    await expect(page.getByText(/near cultural landmarks/i)).toBeVisible();
    await expect(page.getByText(/well-connected by road network/i)).toBeVisible();
  });

  test('location — "Get Directions" link points to Google Maps', async ({ page }) => {
    const link = page.getByRole('link', { name: /get directions/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', /maps\.google\.com/i);
  });

  // ── 9. CTA Section ─────────────────────────────────────────────────────────
  test('CTA — H2 "Ready to Find Your Dream Plot?" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /ready to find your dream plot/i })
    ).toBeVisible();
  });

  test('CTA — "Enquire Now" button in CTA section links to /contact', async ({ page }) => {
    // Get the main content area's Enquire Now (not navbar)
    const main = page.locator('main');
    const btn = main.getByRole('link', { name: /enquire now/i });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute('href', '/contact');
  });

  test('CTA — "Know More" button links to /about', async ({ page }) => {
    const btn = page.getByRole('link', { name: /know more/i });
    await expect(btn).toBeVisible();
    await expect(btn).toHaveAttribute('href', '/about');
  });

  // ── 10. Footer ─────────────────────────────────────────────────────────────
  test('footer — "Explore" section links are present', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer.getByRole('link', { name: 'Home' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'About Us' })).toBeVisible();
    await expect(footer.getByRole('link', { name: 'Projects' })).toBeVisible();
    await expect(footer.getByRole('link', { name: /contact us/i })).toBeVisible();
  });

  test('footer — Privacy Policy link is present', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    const link = footer.getByRole('link', { name: /privacy policy/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/privacy-policy');
  });

  test('footer — Terms & Conditions link is present', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    const link = footer.getByRole('link', { name: /terms/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/terms');
  });

  test('footer — copyright text "© 2026 Avihs Builders" is visible', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer).toContainText('© 2026 Avihs Builders');
  });

  test('footer — "Angul, Odisha · India" location text is visible', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await expect(footer).toContainText('Angul, Odisha');
  });
});
