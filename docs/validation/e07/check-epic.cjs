const { chromium } = require('C:/Users/alvin/AppData/Local/Temp/dorchester-routing-check/node_modules/playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const base = process.env.E07_BASE || 'http://127.0.0.1:4187';
const out = process.env.E07_OUTPUT || 'docs/validation/e07';
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const result = { views: [], journeys: [], errors: [], warnings: [] };
  try {
    const page = await browser.newPage();
    page.on('pageerror', e => result.errors.push(e.message));
    page.on('console', m => { if (m.type() === 'warning') result.warnings.push(m.text()); });
    for (const width of [390, 768, 1440, 1600]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const [route, title, ticket] of [['/our-bar', 'Our bar', 'E07-T01'], ['/cocktail-happy-hour', 'Cocktail happy hour', 'E07-T04']]) {
        await page.goto(base + route);
        await page.getByRole('heading', { level: 1, name: title, exact: true }).waitFor();
        await page.evaluate(() => document.fonts.ready);
        const main = page.locator('main');
        assert.equal(await main.locator('h1').count(), 1);
        const text = await main.textContent();
        assert(!/Development placeholder|Monday|Thursday|6–9|half price|50%|all drinks/i.test(text));
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        for (const link of await main.getByRole('link').all()) {
          assert(await link.getAttribute('href'));
          await link.focus(); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
          assert(await link.evaluate(n => n === document.activeElement && getComputedStyle(n).outlineStyle !== 'none'));
        }
        if (ticket === 'E07-T04') {
          assert.equal(await main.locator('[data-offer-status]').getAttribute('data-offer-status'), 'unconfirmed');
          assert(await page.getByRole('heading', { name: 'No confirmed happy-hour offer' }).isVisible());
          assert.equal(await page.getByRole('link', { name: 'Call to check an offer' }).getAttribute('href'), 'tel:+254717411717');
          assert.equal(new URL(await page.getByRole('link', { name: 'Email about happy hour' }).getAttribute('href')).searchParams.get('subject'), 'Cocktail happy-hour enquiry');
        }
        await page.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0); });
        await page.screenshot({ path: path.join(out, ticket + '-' + width + '.png'), fullPage: true });
        result.views.push({ ticket, width, overflow: false, keyboardFocus: true });
      }
      await page.getByRole('link', { name: 'Back to Our bar', exact: true }).click();
      await page.waitForURL(base + '/our-bar');
      await page.getByRole('link', { name: 'Check happy-hour status', exact: true }).focus();
      await page.keyboard.press('Enter');
      await page.waitForURL(base + '/cocktail-happy-hour');
      await page.getByRole('heading', { name: 'No confirmed happy-hour offer' }).waitFor();
      assert.equal(await page.locator('main h1').evaluate(n => n === document.activeElement), true);
      await page.goBack();
      await page.getByRole('link', { name: 'Explore the lounge', exact: true }).click();
      await page.waitForURL(base + '/services/lounge');
      await page.getByRole('heading', { level: 1, name: 'Lounge', exact: true }).waitFor();
      await page.goto(base + '/services');
      await page.getByRole('link', { name: 'Explore Our bar', exact: true }).click();
      await page.waitForURL(base + '/our-bar');
      result.journeys.push({ width, barToOffer: true, offerToBar: true, lounge: true, servicesToBar: true });
    }
    // Any visitor-facing bar promotion mention must lead to confirmation, not advertise an active deal.
    for (const route of ['/', '/services']) {
      await page.goto(base + route); await page.locator('main h1').waitFor();
      assert(!/Half price on cocktails during happy hour/.test(await page.locator('main').textContent()));
    }
    for (const route of ['/our-bar', '/cocktail-happy-hour']) {
      await page.setViewportSize({ width: 320, height: 1000 });
      await page.goto(base + route); await page.locator('main h1').waitFor();
      await page.addStyleTag({ content: 'html { font-size: 200%; }' });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.screenshot({ path: path.join(out, route.slice(1) + '-text-200.png'), fullPage: true });
      await page.reload(); await page.locator('main h1').waitFor();
    }
    assert.deepEqual(result.errors, []); assert.deepEqual(result.warnings, []);
    fs.writeFileSync(path.join(out, 'results.json'), JSON.stringify(result, null, 2));
    console.log(JSON.stringify(result));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
