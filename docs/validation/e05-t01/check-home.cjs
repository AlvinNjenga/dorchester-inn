const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const results = { views: [], errors: [] };
  try {
    const page = await browser.newPage();
    page.on('pageerror', error => results.errors.push(error.message));
    for (const width of [390, 768, 1440, 1600]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto('http://127.0.0.1:5173/');
      await page.locator('#home-publications-title').waitFor();
      await page.evaluate(() => document.fonts.ready);
      for (const img of await page.locator('main img').all()) {
        await img.scrollIntoViewIfNeeded();
        await img.evaluate(node => node.decode());
      }
      assert.equal(await page.locator('main h1').count(), 1);
      assert.deepEqual(await page.locator('main h2').allTextContents(), [
        'Make yourself at home in Nairobi', 'Find your room for the journey',
        'Take a look inside', 'Find your place to stay', 'Around the guesthouse', 'From the blog',
      ]);
      assert.equal(await page.locator('#home-feedback-title').count(), 0);
      assert.equal(await page.locator('main h3').count(), 6);
      const grid = page.locator('section[aria-labelledby="home-rooms-title"] > div').nth(1);
      const columns = await grid.evaluate(node => getComputedStyle(node).gridTemplateColumns.split(' ').length);
      assert.equal(columns, width >= 1024 ? 3 : width >= 768 ? 2 : 1);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: `docs/validation/e05-t01/home-${width}.png`, fullPage: true });
      const journeys = [
        ['Request a stay', '/make-a-booking'], ['View gallery', '/gallery'],
        ['View all rooms', '/rooms'], ['Explore all services', '/services'], ['Visit the blog', '/blog'],
        ['View Basic Double Room', '/rooms/basic-double'], ['View Standard Double Room', '/rooms/standard-double'],
        ['View Deluxe Double Room', '/rooms/deluxe-double'], ['Explore Lounge', '/services/lounge'],
        ['Explore Massage Chair', '/services/massage-chair'], ['Explore Our bar', '/our-bar'],
      ];
      for (const [name, destination] of journeys) {
        const link = page.locator('main').getByRole('link', { name, exact: true });
        await link.focus();
        await page.keyboard.press('Enter');
        await page.waitForURL(url => url.pathname === destination);
        await page.locator('main h1').waitFor();
        await page.goBack();
        await page.locator('#home-publications-title').waitFor();
      }
      for (const [name, destination] of journeys.slice(1, 5)) {
        await page.locator('main').getByRole('link', { name, exact: true }).click();
        await page.waitForURL(url => url.pathname === destination);
        await page.goBack();
        await page.locator('#home-publications-title').waitFor();
      }
      results.views.push({ width, columns, allImagesDecoded: true, overflow: false, keyboardJourneys: journeys.length, pointerJourneys: 4 });
    }
    await page.setViewportSize({ width: 390, height: 1000 });
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    results.doubledTextNoOverflow = true;
    await page.route('**/*', route => route.request().resourceType() === 'image' ? route.abort() : route.continue());
    await page.reload();
    await page.locator('#home-publications-title').waitFor();
    assert(await page.locator('main').getByRole('link', { name: 'View gallery', exact: true }).isVisible());
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    results.imageFailure = 'section text and actions remain usable without overflow';
    await page.emulateMedia({ reducedMotion: 'reduce' });
    const action = page.locator('main').getByRole('link', { name: 'Visit the blog', exact: true });
    await action.hover();
    assert.equal(await action.evaluate(node => getComputedStyle(node).transitionDuration), '0s');
    results.reducedMotion = 'pass';
    assert.deepEqual(results.errors, []);
    fs.writeFileSync('docs/validation/e05-t01/results.json', JSON.stringify(results, null, 2));
    console.log(JSON.stringify(results));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
