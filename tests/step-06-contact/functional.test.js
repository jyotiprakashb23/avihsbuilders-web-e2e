/**
 * Step 06 — Contact Page Functional Tests
 * Route: /contact
 * URL: https://avihsbuilder.com/contact
 *
 * Interactions covered:
 *  1. Navbar — logo & nav link clicks
 *  2. Navbar — theme toggle
 *  3. Form — field input & typing
 *  4. Form — required field validation (submit with empty fields)
 *  5. Form — Privacy Policy disclaimer link
 *  6. Sidebar — location link (Google Maps, new tab)
 *  7. Sidebar — phone link (tel:)
 *  8. Sidebar — email link (mailto:)
 *  9. Footer — nav link clicks
 */

import { test, expect } from '@playwright/test';

const ROUTE = '/contact';

test.describe('[@functional] /contact — Contact Page Functional', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto(ROUTE);
  });

  // ── 1. Navbar ──────────────────────────────────────────────────────────────
  test('navbar — logo click navigates to /', async ({ page }) => {
    await page.getByRole('banner').getByRole('link', { name: /avihs builders/i }).click();
    await expect(page).toHaveURL('/');
  });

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

  test('navbar — "Contact" link stays on /contact', async ({ page }) => {
    await page.getByRole('navigation').getByRole('link', { name: 'Contact' }).click();
    await expect(page).toHaveURL('/contact');
  });

  test('navbar — "Enquire Now" CTA stays on /contact', async ({ page }) => {
    await page.getByRole('banner').getByRole('link', { name: /enquire now/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  // ── 2. Theme Toggle ────────────────────────────────────────────────────────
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

  // ── 3. Form — Field Interaction ────────────────────────────────────────────
  test('form — can type into Full Name field', async ({ page }) => {
    const input = page.getByPlaceholder('Your full name');
    await input.fill('Test User');
    await expect(input).toHaveValue('Test User');
  });

  test('form — can type into Phone Number field', async ({ page }) => {
    const input = page.getByPlaceholder('+91 XXXXX XXXXX');
    await input.fill('9876543210');
    await expect(input).toHaveValue('9876543210');
  });

  test('form — can type into Email Address field', async ({ page }) => {
    const input = page.getByPlaceholder('your@email.com');
    await input.fill('test@example.com');
    await expect(input).toHaveValue('test@example.com');
  });

  test('form — can type into Message field', async ({ page }) => {
    const input = page.getByPlaceholder('Tell us about your requirements...');
    await input.fill('I am interested in a residential plot.');
    await expect(input).toHaveValue('I am interested in a residential plot.');
  });

  // ── 4. Form — Required Field Validation ───────────────────────────────────
  test('form — submitting empty form triggers validation on Full Name', async ({ page }) => {
    await page.getByRole('button', { name: /send enquiry/i }).click();
    const nameInput = page.getByPlaceholder('Your full name');
    const validationMessage = await nameInput.evaluate(el => el.validationMessage);
    expect(validationMessage).not.toBe('');
  });

  test('form — submitting with only Full Name triggers validation on Phone', async ({ page }) => {
    await page.getByPlaceholder('Your full name').fill('Test User');
    await page.getByRole('button', { name: /send enquiry/i }).click();
    const phoneInput = page.getByPlaceholder('+91 XXXXX XXXXX');
    const validationMessage = await phoneInput.evaluate(el => el.validationMessage);
    expect(validationMessage).not.toBe('');
  });

  // ── 5. Form — Privacy Policy Disclaimer Link ───────────────────────────────
  test('form — Privacy Policy disclaimer link navigates to /privacy-policy', async ({ page }) => {
    await page.getByRole('main').getByRole('link', { name: /privacy policy/i }).click();
    await expect(page).toHaveURL('/privacy-policy');
  });

  // ── 6. Sidebar — Location Link (Google Maps) ───────────────────────────────
  test('sidebar — location link opens Google Maps in new tab', async ({ page, context }) => {
    const [newPage] = await Promise.all([
      context.waitForEvent('page'),
      page.getByRole('link', { name: /angul district/i }).click(),
    ]);
    await newPage.waitForLoadState('domcontentloaded');
    expect(newPage.url()).toMatch(/google\.com\/maps/i);
    await newPage.close();
  });

  // ── 7. Sidebar — Phone Link ────────────────────────────────────────────────
  test('sidebar — phone link has correct tel: href', async ({ page }) => {
    const link = page.getByRole('link', { name: /phone/i });
    await expect(link).toHaveAttribute('href', 'tel:+919437077455');
  });

  // ── 8. Sidebar — Email Link ────────────────────────────────────────────────
  test('sidebar — email link has correct mailto: href', async ({ page }) => {
    const link = page.getByRole('link', { name: /email/i });
    await expect(link).toHaveAttribute('href', 'mailto:info@avihsbuilders.com');
  });

  // ── 9. Footer Nav Links ────────────────────────────────────────────────────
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

  test('footer — "Contact Us" link stays on /contact', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /contact us/i }).click();
    await expect(page).toHaveURL('/contact');
  });

  test('footer — "Privacy Policy" navigates to /privacy-policy', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /privacy policy/i }).click();
    await expect(page).toHaveURL('/privacy-policy');
  });

  test('footer — "Terms & Conditions" navigates to /terms', async ({ page }) => {
    const footer = page.locator('footer, [role="contentinfo"]');
    await footer.getByRole('link', { name: /terms/i }).click();
    await expect(page).toHaveURL('/terms');
  });
});
