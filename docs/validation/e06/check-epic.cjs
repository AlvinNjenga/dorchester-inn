const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.env.E06_BASE || 'http://127.0.0.1:5177';
const out = process.env.E06_OUTPUT || 'docs/validation/e06';
const routes = {
  'e06-t01': ['/rooms', 'Rooms'], 'e06-t02': ['/services', 'Services'],
  'e06-t03': ['/about-us', 'About us'],
  'e06-t06': ['/rooms/basic-double', 'Basic Double Room'],
  'e06-t07': ['/rooms/standard-double', 'Standard Double Room'],
  'e06-t08': ['/rooms/deluxe-double', 'Deluxe Double Room'],
  'e06-t09': ['/faqs', 'FAQs'],
  'e06-t10': ['/services/lounge', 'Lounge'],
  'e06-t11': ['/services/massage-chair', 'Massage Chair'],
};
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
      for (const [ticket, [route, title]] of Object.entries(routes)) {
        await page.goto(base + route);
        await page.locator('main h1').waitFor();
        await page.evaluate(() => document.fonts.ready);
        assert.equal(await page.locator('main h1').count(), 1);
        assert.equal(await page.locator('main h1').textContent(), title);
        assert(!await page.locator('main').textContent().then(t => /Development placeholder/.test(t)));
        for (const img of await page.locator('main img').all()) {
          await img.scrollIntoViewIfNeeded();
          await img.evaluate(n => n.decode());
          assert(await img.evaluate(n => n.naturalWidth > 0 && n.alt.length > 0));
        }
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        const first = page.locator('main a').first();
        await first.focus();
        await page.keyboard.press('Tab');
        assert(await page.evaluate(() => getComputedStyle(document.activeElement).outlineStyle !== 'none'));
        await page.evaluate(() => { document.activeElement.blur(); scrollTo(0, 0); });
        await page.screenshot({ path: `${out}/${ticket}-${width}.png`, fullPage: true });
        if (route === '/rooms') {
          for (const [slug, name] of [['basic-double', 'Basic Double Room'], ['standard-double', 'Standard Double Room'], ['deluxe-double', 'Deluxe Double Room']]) {
            assert.equal(await page.getByRole('link', { name: `Request ${name}`, exact: true }).getAttribute('href'), `/make-a-booking?room=${slug}`);
            await page.getByRole('link', { name: `View ${name}`, exact: true }).click();
            await page.waitForURL(base + '/rooms/' + slug);
            await page.getByRole('heading', { level: 1, name, exact: true }).waitFor();
            await page.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Rooms', exact: true }).click();
            await page.getByRole('heading', { name: 'Choose your room' }).waitFor();
          }
        }
        if (route.startsWith('/rooms/')) {
          const slug = route.split('/').pop();
          assert.equal(await page.getByRole('button', { name: /^Open photograph:/ }).count(), 5);
          const thumb = page.getByRole('button', { name: /^Open photograph:/ }).first();
          await thumb.focus(); await page.keyboard.press('Enter');
          await page.getByRole('dialog').waitFor();
          await page.keyboard.press('ArrowRight'); await page.keyboard.press('Escape');
          await page.getByRole('dialog').waitFor({ state: 'hidden' });
          assert(await thumb.evaluate(n => n === document.activeElement));
          const email = new URL(await page.getByRole('link', { name: 'Email a stay request' }).getAttribute('href'));
          assert(email.searchParams.get('subject').includes(title));
          await page.getByRole('link', { name: 'Request this room', exact: true }).click();
          await page.getByRole('heading', { name: 'Request your stay' }).waitFor();
          assert.equal(new URL(page.url()).searchParams.get('room'), slug);
          assert((await page.locator('main').textContent()).includes(title));
          const forwarded = new URL(await page.getByRole('link', { name: 'Email a stay request' }).getAttribute('href'));
          assert(forwarded.searchParams.get('body').includes(title));
          result.journeys.push({ width, slug, preference: true, email: true, lightbox: true });
        }
        if (route === '/faqs') {
          for (const summary of await page.locator('main summary').all()) {
            await summary.focus(); await page.keyboard.press('Enter');
            assert(await summary.evaluate(n => n.parentElement.open));
            await page.keyboard.press('Space');
            assert(!await summary.evaluate(n => n.parentElement.open));
          }
        }
        if (route === '/services') {
          for (const [name, destination] of [['Lounge', '/services/lounge'], ['Massage Chair', '/services/massage-chair'], ['Our bar', '/our-bar']]) {
            await page.getByRole('link', { name: `Explore ${name}`, exact: true }).click();
            await page.waitForURL(base + destination);
            await page.locator('main h1').waitFor();
            assert.equal(new URL(page.url()).pathname, destination);
            await page.goBack(); await page.getByRole('heading', { name: 'Around Dorchester Inn' }).waitFor();
          }
          assert(!/swimming pool/i.test(await page.locator('main').textContent()));
        }
        result.views.push({ ticket, width, title, overflow: false, images: true, focus: true });
      }
    }
    for (const route of ['/rooms/not-a-room', '/services/not-a-service']) {
      await page.goto(base + route); await page.getByRole('heading', { name: /not found/i }).waitFor();
      result.journeys.push({ route, notFound: true });
    }
    await page.goto(base + '/make-a-booking?room=%3Cscript%3E');
    await page.getByRole('heading', { name: 'Request your stay' }).waitFor();
    assert((await page.locator('main').textContent()).includes('couldn’t recognise'));
    assert(!decodeURIComponent(await page.getByRole('link', { name: 'Email a stay request' }).getAttribute('href')).includes('<script>'));
    for (const route of ['/rooms', '/faqs', '/rooms/deluxe-double', '/services/massage-chair']) {
      await page.setViewportSize({ width: 320, height: 1000 });
      await page.goto(base + route); await page.locator('main h1').waitFor();
      await page.addStyleTag({ content: 'html { font-size: 200%; }' });
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.screenshot({ path: `${out}/text-200-${route.replaceAll('/', '-')}.png`, fullPage: true });
    }
    await page.route('**/*', r => r.request().resourceType() === 'image' ? r.abort() : r.continue());
    await page.goto(base + '/rooms/basic-double'); await page.locator('main h1').waitFor();
    await page.getByRole('button', { name: /^Open photograph:/ }).first().click();
    await page.getByRole('dialog').waitFor(); await page.keyboard.press('Escape');
    await page.getByRole('dialog').waitFor({ state: 'hidden' });
    assert(await page.getByRole('link', { name: 'Email a stay request' }).isVisible());
    assert.deepEqual(result.errors, []);
    assert.deepEqual(result.warnings, []);
    fs.writeFileSync(`${out}/results.json`, JSON.stringify(result, null, 2));
    console.log(JSON.stringify({ views: result.views.length, journeys: result.journeys.length, errors: result.errors, warnings: result.warnings }));
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
