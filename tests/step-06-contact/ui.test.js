/**
 * Step 06 — Contact Page UI Tests
 * Route: /contact
 * URL: https://avihsbuilder.com/contact
 *
 * Sections covered:
 *  1. Meta / Page title
 *  2. Navbar
 *  3. Hero / Page header
 *  4. Contact form fields & labels
 *  5. Contact info sidebar (location, phone, email)
 *  6. What Happens Next steps
 *  7. Footer
 *
 * Known bugs (report to developer):
 *  [BUG-1] Page title is "Avihs Builders — Premium Plots in Angul, Odisha"
 *           instead of "Contact | Avihs Builders" — inconsistent with all other pages.
 *  [BUG-2] Email address shown as "info@avihsbuilders.com" (with 's') —
 *           likely should be "info@avihsbuilder.com" to match actual domain.
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/contact';

test.describe('[@ui] /contact — Contact Page UI', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Meta ────────────────────────────────────────────────────────────────
  // [BUG-1] Title does not follow the "Page | Avihs Builders" pattern
  test('[BUG] page title does not include "Contact"', async ({ page }) => {
    await expect(page).not.toHaveTitle(/contact/i);
  });

  test('[BUG] page title should be "Contact | Avihs Builders" but is not', async ({ page }) => {
    await expect(page).toHaveTitle('Avihs Builders — Premium Plots in Angul, Odisha');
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
  test('hero — "Contact" label is visible', async ({ page }) => {
    await expect(page.getByText('Contact').first()).toBeVisible();
  });

  test('hero — H1 "Connect With Us Today" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 1, name: /connect with us today/i })
    ).toBeVisible();
  });

  // ── 4. Contact Form ────────────────────────────────────────────────────────
  test('form — subtitle paragraph is visible', async ({ page }) => {
    await expect(
      page.getByText(/fill out the form below and our team will be in touch within 24 hours/i)
    ).toBeVisible();
  });

  test('form — "Full Name" label and input are visible', async ({ page }) => {
    await expect(page.getByText('Full Name *')).toBeVisible();
    await expect(page.getByPlaceholder('Your full name')).toBeVisible();
  });

  test('form — "Phone Number" label and input are visible', async ({ page }) => {
    await expect(page.getByText('Phone Number *')).toBeVisible();
    await expect(page.getByPlaceholder('+91 XXXXX XXXXX')).toBeVisible();
  });

  test('form — "Email Address" label and input are visible', async ({ page }) => {
    await expect(page.getByText('Email Address')).toBeVisible();
    await expect(page.getByPlaceholder('your@email.com')).toBeVisible();
  });

  test('form — "Message / Query" label and textarea are visible', async ({ page }) => {
    await expect(page.getByText('Message / Query')).toBeVisible();
    await expect(page.getByPlaceholder('Tell us about your requirements...')).toBeVisible();
  });

  test('form — "Send Enquiry" button is visible', async ({ page }) => {
    await expect(page.getByRole('button', { name: /send enquiry/i })).toBeVisible();
  });

  test('form — Privacy Policy disclaimer link is present', async ({ page }) => {
    await expect(page.getByText(/by submitting, you agree to our/i)).toBeVisible();
    const link = page.getByRole('main').getByRole('link', { name: /privacy policy/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', '/privacy-policy');
  });

  // ── 5. Contact Info Sidebar ────────────────────────────────────────────────
  test('sidebar — H3 "Our Location" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /our location/i })
    ).toBeVisible();
  });

  test('sidebar — location "Angul District, Odisha, India" links to Google Maps', async ({ page }) => {
    const link = page.getByRole('link', { name: /angul district/i });
    await expect(link).toBeVisible();
    await expect(link).toHaveAttribute('href', /google\.com\/maps/i);
  });

  test('sidebar — H3 "Get In Touch" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 3, name: /get in touch/i })
    ).toBeVisible();
  });

  test('sidebar — phone number is visible with tel: link', async ({ page }) => {
    await expect(page.getByText('+91 94370 77455')).toBeVisible();
    const link = page.getByRole('link', { name: /phone/i });
    await expect(link).toHaveAttribute('href', 'tel:+919437077455');
  });

  // [BUG-2] Email uses "avihsbuilders.com" (with 's') — likely wrong domain
  test('[BUG] email address uses "avihsbuilders.com" instead of "avihsbuilder.com"', async ({ page }) => {
    await expect(page.getByText('info@avihsbuilders.com')).toBeVisible();
    const link = page.getByRole('link', { name: /email/i });
    await expect(link).toHaveAttribute('href', 'mailto:info@avihsbuilders.com');
  });

  // ── 6. What Happens Next ───────────────────────────────────────────────────
  test('next steps — H4 "What Happens Next?" is visible', async ({ page }) => {
    await expect(
      page.getByRole('heading', { level: 4, name: /what happens next/i })
    ).toBeVisible();
  });

  test('next steps — all 4 steps are visible', async ({ page }) => {
    await expect(page.getByText(/we receive your enquiry/i)).toBeVisible();
    await expect(page.getByText(/our team contacts you within 24 hours/i)).toBeVisible();
    await expect(page.getByText(/we schedule a site visit/i)).toBeVisible();
    await expect(page.getByText(/you proceed with documentation and registration/i)).toBeVisible();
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
