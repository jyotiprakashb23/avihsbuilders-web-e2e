/**
 * Step 03 — Projects Page UI Tests
 * Route: /projects
 * URL: https://avihsbuilder.com/projects
 *
 * Sections covered:
 *  1. Meta / Page title
 *  2. Navbar
 *  3. Hero / Page header
 *  4. Project card — Avihs Residential Plots
 *     a. Tags & heading
 *     b. About This Project
 *     c. Key Features
 *     d. Pricing sidebar
 *     e. Amenities
 *  5. Why Invest in Angul section
 *  6. Bottom CTA
 *  7. Footer
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/projects';

test.describe('[@ui] /projects — Projects Page UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Meta ────────────────────────────────────────────────────────────────
  test('page title is "Projects | Avihs Builders"', async ({ page }) => {
    await expect(page).toHaveTitle(/Projects \| Avihs Builders/i);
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
  test('hero — "Projects" label is visible', async ({ page }) => {
    await expect(page.getByText('Projects').first()).toBeVisible();
  });

  test('hero — H1 "Our Plotted Developments" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /our plotted developments/i })
    ).toBeVisible();
  });

  test('hero — subtitle paragraph is visible', async ({ page }) => {
    await expect(
      page.getByText(/premium plots designed for quality living and smart investment/i)
    ).toBeVisible();
  });

  // ── 4a. Project Card — Tags & Heading ─────────────────────────────────────
  test('project card — "Available Now" tag is visible', async ({ page }) => {
    await expect(page.getByText('Available Now')).toBeVisible();
  });

  test('project card — "Residential Plots" tag is visible', async ({ page }) => {
    await expect(page.getByText('Residential Plots', { exact: true })).toBeVisible();
  });

  test('project card — H2 "Avihs Residential Plots" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /avihs residential plots/i })
    ).toBeVisible();
  });

  test('project card — location "Angul District, Odisha, India" is visible', async ({ page }) => {
    await expect(page.getByText('Angul District, Odisha, India')).toBeVisible();
  });

  // ── 4b. About This Project ─────────────────────────────────────────────────
  test('project card — H3 "About This Project" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /about this project/i })
    ).toBeVisible();
  });

  test('project card — about paragraphs are visible', async ({ page }) => {
    await expect(
      page.getByText(/thoughtfully developed premium residential plots/i)
    ).toBeVisible();
    await expect(
      page.getByText(/cultural hub of Odisha/i)
    ).toBeVisible();
    await expect(
      page.getByText(/ideal for building your dream home/i)
    ).toBeVisible();
  });

  // ── 4c. Key Features ───────────────────────────────────────────────────────
  test('project card — H3 "Key Features" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /key features/i })
    ).toBeVisible();
  });

  test('project card — all 6 key features are visible', async ({ page }) => {
    await expect(page.getByText(/prime location in Angul District/i)).toBeVisible();
    await expect(page.getByText(/well-planned layout with wide internal roads/i)).toBeVisible();
    await expect(page.getByText(/access to schools, hospitals & markets/i)).toBeVisible();
    await expect(page.getByText(/close to cultural landmarks of Odisha/i)).toBeVisible();
    await expect(page.getByText(/clear legal titles/i)).toBeVisible();
    await expect(page.getByText(/flexible payment options available/i)).toBeVisible();
  });

  // ── 4d. Pricing Sidebar ────────────────────────────────────────────────────
  test('pricing — "Starting From" label is visible', async ({ page }) => {
    await expect(page.getByText('Starting From')).toBeVisible();
  });

  test('pricing — "₹17 Lakhs" price is visible', async ({ page }) => {
    await expect(page.getByText('₹17 Lakhs')).toBeVisible();
  });

  test('pricing — "All-inclusive pricing. No hidden charges." is visible', async ({ page }) => {
    await expect(page.getByText(/all-inclusive pricing/i)).toBeVisible();
  });

  test('pricing — plot details are visible', async ({ page }) => {
    await expect(page.getByText('Plot Size')).toBeVisible();
    await expect(page.getByText(/~1,600 sq ft/i)).toBeVisible();
    await expect(page.getByText('Type')).toBeVisible();
    await expect(page.getByText('Residential').first()).toBeVisible();
    await expect(page.getByText('Status')).toBeVisible();
    await expect(page.getByText('Available').first()).toBeVisible();
  });

  test('pricing — "Enquire Now" button links to /contact', async ({ page }) => {
    const main = page.getByRole('main');
    const links = main.getByRole('link', { name: /enquire now/i });
    await expect(links.first()).toBeVisible();
    await expect(links.first()).toHaveAttribute('href', '/contact');
  });

  test('pricing — "Book Site Visit" button links to /contact', async ({ page }) => {
    const link = page.getByRole('link', { name: /book site visit/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/contact');
  });

  // ── 4e. Amenities ──────────────────────────────────────────────────────────
  test('amenities — H4 "Amenities" heading is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 4, name: /amenities/i })
    ).toBeVisible();
  });

  test('amenities — all 6 amenity items are visible', async ({ page }) => {
    await expect(page.getByText('Wide Internal Roads', { exact: true })).toBeVisible();
    await expect(page.getByText('Street Lighting', { exact: true })).toBeVisible();
    await expect(page.getByText('Secure Perimeter', { exact: true })).toBeVisible();
    await expect(page.getByText('Public Transport', { exact: true })).toBeVisible();
    await expect(page.getByText('Green Landscaping', { exact: true })).toBeVisible();
    await expect(page.getByText('Drainage System', { exact: true })).toBeVisible();
  });

  // ── 5. Why Invest Section ──────────────────────────────────────────────────
  test('why invest — "Investment Edge" label is visible', async ({ page }) => {
    await expect(page.getByText('Investment Edge')).toBeVisible();
  });

  test('why invest — H2 "Why Invest in Angul, Odisha?" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /why invest in angul/i })
    ).toBeVisible();
  });

  test('why invest — "Growing District" card is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /growing district/i })
    ).toBeVisible();
    await expect(page.getByText(/rapidly developing industrial and cultural hub/i)).toBeVisible();
  });

  test('why invest — "Appreciating Values" card is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /appreciating values/i })
    ).toBeVisible();
    await expect(page.getByText(/consistent property value appreciation/i)).toBeVisible();
  });

  test('why invest — "Clear Documentation" card is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /clear documentation/i })
    ).toBeVisible();
    await expect(page.getByText(/clear title deeds/i)).toBeVisible();
  });

  test('why invest — "Flexible Payment" card is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /flexible payment/i })
    ).toBeVisible();
    await expect(page.getByText(/customized payment plans/i)).toBeVisible();
  });

  // ── 6. Bottom CTA ──────────────────────────────────────────────────────────
  test('bottom CTA — H2 "Interested in this project?" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 2, name: /interested in this project/i })
    ).toBeVisible();
  });

  test('bottom CTA — subtitle paragraph is visible', async ({ page }) => {
    await expect(
      page.getByText(/book a site visit or send an enquiry/i)
    ).toBeVisible();
  });

  test('bottom CTA — "Enquire Now" button links to /contact', async ({ page }) => {
    const link = page.getByRole('main').getByRole('link', { name: /enquire now/i }).last();
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/contact');
  });

  // ── 7. Footer ──────────────────────────────────────────────────────────────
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
