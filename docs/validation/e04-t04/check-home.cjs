const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const views = [];
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    for (const width of [390, 768, 1440, 1600]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('http://127.0.0.1:5173/');
      await page.getByRole('heading', { level: 1, name: 'Private rooms. A Nairobi welcome.' }).waitFor();
      await page.evaluate(() => document.fonts.ready);
      const hero = page.locator('section[aria-labelledby="home-title"]');
      const strip = page.getByRole('region', { name: 'Guesthouse amenities', exact: true });
      assert.equal(await page.locator('main h1').count(), 1);
      assert.equal(await page.locator('main input, main select, main form').count(), 0);
      assert((await hero.textContent()).includes('Availability and your booking are confirmed by staff.'));
      assert.equal(await hero.locator('img').getAttribute('fetchpriority'), 'high');
      assert.equal(await hero.locator('img').getAttribute('loading'), 'eager');
      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(node => node.decode());
        assert(await image.evaluate(node => node.naturalWidth > 0));
      }
      const heroBox = await hero.boundingBox();
      const stripBox = await strip.boundingBox();
      const ctaBox = await hero.getByRole('link', { name: 'Request a stay', exact: true }).boundingBox();
      assert.equal(Math.round(heroBox.width), width);
      assert(Math.abs(heroBox.y + heroBox.height - stripBox.y - 48) < 2);
      assert(ctaBox.y + ctaBox.height < stripBox.y);
      assert.equal(await strip.locator('> div').evaluate(node => getComputedStyle(node).gridTemplateColumns.split(' ').length), width >= 1024 ? 4 : 2);
      assert.equal(await strip.locator('svg[aria-hidden="true"]').count(), 4);
      assert.equal(await strip.locator('a, button, [tabindex]').count(), 0);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      const levels = await page.locator('main :is(h1,h2,h3)').evaluateAll(nodes => nodes.map(node => Number(node.tagName[1])));
      assert.deepEqual(levels, [1, 2, 2]);
      await page.mouse.click(width - 5, 300);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.screenshot({ path: `docs/validation/e04-t04/home-${width}.png`, fullPage: true });
      for (const [name, destination, title] of [
        ['Request a stay', '/make-a-booking', 'Make a booking'],
        ['Explore our services', '/services', 'Services'],
        ['Explore our rooms', '/rooms', 'Rooms'],
      ]) {
        const link = page.locator('main').getByRole('link', { name, exact: true });
        await link.focus();
        await page.keyboard.press('Enter');
        await page.waitForURL(url => url.pathname === destination);
        await page.getByRole('heading', { level: 1, name: title, exact: true }).waitFor();
        await page.goBack();
        await page.locator('#home-title').waitFor();
      }
      await hero.getByRole('link', { name: 'Request a stay', exact: true }).click();
      await page.waitForURL(url => url.pathname === '/make-a-booking');
      await page.goBack();
      await hero.waitFor();
      assert.equal(await hero.getByRole('link', { name: /^Call / }).getAttribute('href'), 'tel:+254717411717');
      views.push({ width, heroHeight: Math.round(heroBox.height), amenityColumns: width >= 1024 ? 4 : 2, overlapPx: 48, headingOrder: 'pass', allImagesDecoded: true, keyboardJourneys: 3, pointerBookingJourney: true, overflow: false });
    }
    await page.setViewportSize({ width: 390, height: 1000 });
    await page.goto('http://127.0.0.1:5173/');
    await page.locator('#home-title').waitFor();
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.locator('#home-title').evaluate(node => node.textContent = 'Private rooms for backpackers and budget travellers visiting Dorchester Inn in Nairobi');
    const strip = await page.getByRole('region', { name: 'Guesthouse amenities' }).boundingBox();
    const cta = await page.locator('main').getByRole('link', { name: 'Request a stay', exact: true }).boundingBox();
    assert(cta.y + cta.height < strip.y);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    await page.goto('http://127.0.0.1:5173/');
    await page.route('**/standard-double-room-hero.jpg*', route => route.request().resourceType() === 'image' ? route.abort() : route.continue());
    await page.reload();
    await page.locator('#home-title').waitFor();
    assert.equal(await page.locator('section[aria-labelledby="home-title"]').evaluate(node => getComputedStyle(node).backgroundColor), 'rgb(13, 25, 41)');
    assert(await page.locator('main').getByRole('link', { name: 'Request a stay', exact: true }).isVisible());
    await page.unroute('**/standard-double-room-hero.jpg*');
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const link = page.locator('main').getByRole('link', { name: 'Request a stay', exact: true });
    await link.hover();
    assert.equal(await link.evaluate(node => getComputedStyle(node).transitionDuration), '0s');
    for (const width of [320, 1024]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('http://127.0.0.1:4173/');
      await page.locator('#home-title').waitFor();
      for (const image of await page.locator('main img').all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(node => node.decode());
      }
      assert.equal(await page.getByRole('complementary', { name: 'Development tools' }).count(), 0);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    }
    assert.deepEqual(errors, []);
    fs.writeFileSync('docs/validation/e04-t04/results.json', JSON.stringify({ views, doubledTextAndLongHeadingNoOverflow: true, heroImageFailureFallback: 'navy surface and usable CTA', reducedMotion: 'pass', productionPreview: { widths: [320, 1024], allImagesDecoded: true, overflow: false, developmentToolsExcluded: true }, pageErrors: errors }, null, 2));
    console.log('Homepage: four widths, hero/overlap/images, 12 keyboard and 4 pointer journeys, enlarged/long text, image failure and reduced motion passed.');
  } finally {
    await browser.close();
  }
})().catch(error => { console.error(error); process.exit(1); });
