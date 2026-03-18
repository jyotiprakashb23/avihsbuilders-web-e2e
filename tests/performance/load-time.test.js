/**
 * Performance — Landing Page Load Time Test
 * Measures the time from URL entry to the page being fully loaded,
 * using browser navigation timing API for accuracy.
 */

import { test, expect } from '@playwright/test';

test('landing page (/) — fully loads within 1000ms', async ({ page }) => {
  await page.goto('/', { waitUntil: 'load' });

  // Use browser's own Navigation Timing API — measures from the moment
  // the browser starts the request (like a user hitting Enter on the URL bar)
  const timing = await page.evaluate(() => {
    const t = performance.getEntriesByType('navigation')[0];
    return {
      ttfb: Math.round(t.responseStart - t.requestStart),         // Time to First Byte
      domContentLoaded: Math.round(t.domContentLoadedEventEnd),   // DOM ready
      fullyLoaded: Math.round(t.loadEventEnd),                    // Everything loaded
    };
  });

  console.log(`TTFB:              ${timing.ttfb}ms`);
  console.log(`DOM Content Loaded: ${timing.domContentLoaded}ms`);
  console.log(`Fully Loaded:       ${timing.fullyLoaded}ms`);

  expect(
    timing.fullyLoaded,
    `Landing page fully loaded in ${timing.fullyLoaded}ms — exceeds 1000ms limit`
  ).toBeLessThan(1000);
});
