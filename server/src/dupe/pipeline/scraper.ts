import type { Page } from 'playwright';
import { getBrowser, USER_AGENT, BLOCKED_RESOURCES } from './browser.ts';
import { extractProductDetails } from './extractProduct.ts';
import { PageSnapshot, ProductDetails } from '../types/index.ts';

// Only reads raw values from the DOM; interpreting them is extractProduct.ts's job.
// Avoid named helper functions in the callback: tsx rewrites them in a way that breaks in the browser.
function takeSnapshot(page: Page): Promise<PageSnapshot> {
  return page.evaluate(() => {
    const mainContent = document.querySelector('main') ?? document.body;
    return {
      url: location.href,
      title: document.title,
      heading: document.querySelector('h1')?.innerText.trim() ?? '',
      metaTags: [...document.querySelectorAll('meta')].map((tag) => ({
        property: tag.getAttribute('property'),
        name: tag.getAttribute('name'),
        content: tag.content.trim(),
      })),
      jsonLdBlocks: [...document.querySelectorAll('script[type="application/ld+json"]')].map(
        (script) => script.textContent ?? ''
      ),
      productImageUrl: document.querySelector<HTMLImageElement>('img[src*="product" i]')?.src ?? '',
      paragraphs: [...mainContent.querySelectorAll('p')].map((paragraph) => paragraph.innerText.trim()),
      priceElementText: mainContent.querySelector<HTMLElement>('[class*="price" i]')?.innerText ?? '',
      mainText: mainContent.innerText,
    };
  });
}

export async function scrapeProductDetails(url: string): Promise<ProductDetails> {
  const browser = await getBrowser();
  const context = await browser.newContext({
    userAgent: USER_AGENT,
    locale: 'en-US',
    viewport: { width: 1366, height: 768 },
  });

  try {
    // abort network requests for unnecessary resources
    await context.route('**/*', (route) =>
      BLOCKED_RESOURCES.has(route.request().resourceType())
        ? route.abort()
        : route.continue()
    );

    const page = await context.newPage();
    const response = await page.goto(url, { waitUntil: 'domcontentloaded', timeout: 30_000 });

    // Bot walls / missing pages: fail loudly instead of sending a challenge page to the LLM
    const status = response?.status() ?? 0;
    if (status >= 400) throw new Error(`Page returned HTTP ${status}`);

    // Some pages never go idle, so carry on with whatever has loaded by the timeout
    await page.waitForLoadState('networkidle', { timeout: 5_000 }).catch(() => {});

    return extractProductDetails(await takeSnapshot(page));
  } catch (err) {
    console.error(`Scrape failed for ${url}:`, err instanceof Error ? err.message : err);
    throw new Error('Failed to scrape page', { cause: err });
  } finally {
    await context.close();
  }
}
