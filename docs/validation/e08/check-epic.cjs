const { chromium } = require('C:/Users/alvin/AppData/Local/Temp/dorchester-routing-check/node_modules/playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.env.E08_BASE || 'http://127.0.0.1:4188';
const out = process.env.E08_OUTPUT || 'docs/validation/e08';
(async () => {
  fs.mkdirSync(out, { recursive: true });
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const results = { views: [], journeys: [], validation: [], external: [], errors: [] };
  try {
    const page = await browser.newPage();
    page.on('pageerror', e => results.errors.push(e.message));
    // All external handoffs are intercepted: no live submissions or repeated site reads.
    await page.route('https://dorchesterinnke.com/**', async route => {
      results.external.push(route.request().url());
      await route.fulfill({ contentType: 'text/html', body: '<h1>Intercepted external handoff</h1>' });
    });
    for (const width of [390, 768, 1440, 1600]) {
      await page.setViewportSize({ width, height: 1000 });
      for (const [route, title] of [['/make-a-booking', 'Make a booking'], ['/contact', 'Contact us'], ['/leave-a-review', 'Leave a review']]) {
        await page.goto(base + route); await page.getByRole('heading', { level: 1, name: title, exact: true }).waitFor();
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('main h1').count(), 1);
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        for (const el of await page.locator('main a, main button, main select, main input').all()) {
          await el.focus(); await page.keyboard.press('Tab'); await page.keyboard.press('Shift+Tab');
          assert(await el.evaluate(n => n === document.activeElement && getComputedStyle(n).outlineStyle !== 'none'));
        }
        await page.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0); });
        await page.screenshot({ path: `${out}/${route.slice(1)}-${width}.png`, fullPage: true });
        results.views.push({ route, width, overflow: false, focus: true });
      }
      await page.goto(base); await page.getByRole('link', { name: 'Request a stay', exact: true }).first().click();
      await page.waitForURL(base + '/make-a-booking');
      for (const slug of ['basic-double', 'standard-double', 'deluxe-double']) {
        await page.goto(base + '/rooms/' + slug); await page.getByRole('link', { name: 'Request this room' }).click();
        await page.waitForURL('**/make-a-booking?room=' + slug);
        assert.equal(await page.getByLabel('Room preference').inputValue(), slug);
        await page.getByLabel('Arrival date', { exact: true }).fill('2030-12-10');
        await page.getByLabel('Departure date', { exact: true }).fill('2030-12-12');
        await page.getByRole('button', { name: 'Use these preferences' }).focus(); await page.keyboard.press('Enter');
        await page.getByText('Stay dates:', { exact: false }).waitFor();
        const href = await page.getByRole('link', { name: 'Email a stay request' }).getAttribute('href');
        const mail = new URL(href); assert.equal(mail.pathname, 'info@dorchesterinnke.com');
        assert(mail.searchParams.get('body').includes('Arrival date: 2030-12-10'));
        assert(mail.searchParams.get('body').includes('Departure date: 2030-12-12'));
        await page.reload(); await page.locator('main h1').waitFor();
        assert.equal(await page.getByLabel('Arrival date', { exact: true }).inputValue(), '2030-12-10');
        await page.getByRole('link', { name: 'Open the original booking form' }).click();
        await page.waitForURL('https://dorchesterinnke.com/booking-enquiry/');
      }
      for (const slug of ['lounge', 'massage-chair']) {
        await page.goto(base + '/services'); await page.locator(`main a[href="/services/${slug}"]`).first().click(); await page.waitForURL(base + '/services/' + slug);
      }
      await page.goto(base + '/our-bar'); await page.getByRole('link', { name: 'Check happy-hour status' }).click(); await page.waitForURL(base + '/cocktail-happy-hour');
      await page.locator('footer').getByRole('link', { name: 'Contact us', exact: true }).first().click(); await page.waitForURL(base + '/contact');
      assert.equal(await page.getByRole('link', { name: 'Call for directions', exact: true }).getAttribute('href'), 'tel:+254717411717');
      await page.getByRole('link', { name: 'Open the original contact form' }).click(); await page.waitForURL('https://dorchesterinnke.com/contact-us/');
      await page.goto(base + '/contact'); await page.getByRole('link', { name: 'Request a stay', exact: true }).click(); await page.waitForURL(base + '/make-a-booking');
      await page.locator('footer').getByRole('link', { name: 'Leave a review', exact: true }).click(); await page.waitForURL(base + '/leave-a-review');
      await page.getByRole('heading', { name: 'Share private feedback', exact: true }).waitFor(); assert((await page.locator('main').textContent()).includes('does not publish a public review'));
      await page.getByRole('link', { name: 'Open the private feedback form' }).click(); await page.waitForURL('https://dorchesterinnke.com/reviews/');
      results.journeys.push({ width, homepage: true, rooms: 3, services: 2, happyHour: true, footer: true, externalIntercepted: true, map: 'pending owner verification; phone fallback checked' });
    }
    const cases = [
      ['room=unknown&arrival=2030-02-30&departure=2030-03-02', true],
      ['room=%0D%0ABcc%3Aevil&arrival=2030-12-12&departure=2030-12-10', true],
      ['arrival=2020-01-01&departure=2020-01-02', true],
      ['arrival=2030-12-10', true],
      ['arrival=2030-12-10&departure=2030-12-10', true],
      ['arrival=2032-02-29&departure=2032-03-01', false],
    ];
    for (const [query, invalid] of cases) {
      await page.goto(base + '/make-a-booking?' + query); await page.locator('main h1').waitFor();
      const body = new URL(await page.getByRole('link', { name: 'Email a stay request' }).getAttribute('href')).searchParams.get('body');
      assert.equal((await page.locator('main').textContent()).includes('Invalid dates'), invalid);
      if (invalid) assert(body.includes('Arrival date: \nDeparture date: \n'));
      assert(!body.includes('Bcc:')); results.validation.push({ query, invalid, passed: true });
    }
    for (const route of ['/make-a-booking', '/contact', '/leave-a-review']) {
      await page.setViewportSize({ width: 320, height: 1000 }); await page.goto(base + route); await page.locator('main h1').waitFor();
      await page.addStyleTag({ content: 'html { font-size: 200%; }' });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.screenshot({ path: `${out}/${route.slice(1)}-text-200.png`, fullPage: true });
    }
    assert.deepEqual(results.errors, []);
    fs.writeFileSync(`${out}/results.json`, JSON.stringify(results, null, 2)); console.log(JSON.stringify(results));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });


