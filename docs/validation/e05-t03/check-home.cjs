const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.env.HOME_BASE_URL || 'http://127.0.0.1:5175';
const before = process.argv.includes('--before');
const output = process.env.HOME_OUTPUT_DIR || 'docs/validation/e05-t03';
fs.mkdirSync(output, { recursive: true });

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const results = { views: [], errors: [] };
  try {
    const page = await browser.newPage();
    page.on('pageerror', error => results.errors.push(error.message));
    for (const width of [390, 768, 1440, 1600]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(base);
      await page.locator('#home-publications-title').waitFor();
      await page.evaluate(() => document.fonts.ready);
      for (const image of await page.locator('main img').all()) {
        // Scroll vertically only: scrolling an off-screen slide into view also
        // moves the overflow viewport horizontally, outside Embla's state.
        await image.evaluate(node => scrollTo(0, node.getBoundingClientRect().top + scrollY));
        await image.evaluate(node => node.decode());
      }
      const metrics = await page.evaluate(() => {
        const box = node => { const b = node.getBoundingClientRect(); return { x: b.x, y: b.y + scrollY, width: b.width, height: b.height }; };
        return {
          width: innerWidth, height: document.documentElement.scrollHeight,
          overflow: document.documentElement.scrollWidth > innerWidth,
          sections: [...document.querySelectorAll('main > section, main > div')].map(node => ({
            title: node.querySelector('h1,h2')?.textContent || 'Hero and amenities', ...box(node),
          })),
          imageCrops: [...document.querySelectorAll('main img')].map(node => ({ alt: node.alt, fit: getComputedStyle(node).objectFit, position: getComputedStyle(node).objectPosition, ...box(node) })),
        };
      });
      assert.equal(metrics.overflow, false);
      await page.mouse.click(width - 2, 300);
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: `${output}/${before ? 'before' : 'home'}-${width}.png`, fullPage: true });
      if (!before) {
        await page.locator('section[aria-labelledby="home-title"]').screenshot({ path: `${output}/hero-${width}.png` });
        await page.locator('section[aria-labelledby="home-services-title"]').screenshot({ path: `${output}/services-${width}.png` });
      }
      results.views.push(metrics);
      if (!before) {
        assert.equal(await page.locator('main h1').count(), 1);
        assert.equal(await page.locator('#home-feedback-title').count(), 0);
        assert.equal(await page.locator('main h3').count(), 6);
        assert.deepEqual(await page.locator('main h2').allTextContents(), [
          'Make yourself at home in Nairobi', 'Find your room for the journey', 'Take a look inside',
          'Find your place to stay', 'Around the guesthouse', 'From the blog',
        ]);
        const journeys = [
          ['Request a stay', '/make-a-booking'], ['View gallery', '/gallery'], ['View all rooms', '/rooms'],
          ['Explore all services', '/services'], ['Visit the blog', '/blog'], ['Explore Our bar', '/our-bar'],
          ['View Basic Double Room', '/rooms/basic-double'], ['View Standard Double Room', '/rooms/standard-double'],
          ['View Deluxe Double Room', '/rooms/deluxe-double'], ['Explore Lounge', '/services/lounge'],
          ['Explore Massage Chair', '/services/massage-chair'],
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
        for (const [name, destination] of journeys.slice(0, 6)) {
          await page.locator('main').getByRole('link', { name, exact: true }).click();
          await page.waitForURL(url => url.pathname === destination);
          await page.goBack();
          await page.locator('#home-publications-title').waitFor();
        }
        metrics.keyboardJourneys = journeys.length;
        metrics.pointerJourneys = 6;
      }
    }
    if (!before) {
      results.fixtureViews = [];
      if (process.env.HOME_PRODUCTION !== 'true') {
        for (const width of [390, 1440]) {
          await page.setViewportSize({ width, height: 1000 });
          for (const state of ['loading', 'empty', 'error']) {
            await page.goto(`${base}/__home-sample/${state}`);
            const publications = page.getByRole('region', { name: 'From the blog', exact: true });
            await publications.waitFor();
            await publications.getByRole('status').waitFor();
            if (state === 'error') assert(await publications.getByText('Recent articles are unavailable right now. You can still visit the blog.', { exact: true }).isVisible());
            assert.equal(await page.locator('main').getAttribute('aria-busy'), 'false');
            assert.equal(await page.locator('main h1').textContent(), 'Private rooms. A Nairobi welcome.');
            const geometry = await page.locator('main > section, main > div').evaluateAll(nodes => nodes.slice(0, 5).map(node => ({ y: node.getBoundingClientRect().top + scrollY, height: node.getBoundingClientRect().height })));
            const reference = results.views.find(view => view.width === width).sections.slice(0, 5);
            geometry.forEach((box, index) => { assert(Math.abs(box.y - reference[index].y) < 2); assert(Math.abs(box.height - reference[index].height) < 2); });
            assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
            await page.evaluate(() => document.activeElement instanceof HTMLElement && document.activeElement.blur());
            await publications.evaluate(node => scrollTo(0, node.getBoundingClientRect().top + scrollY));
            await page.screenshot({ path: `${output}/news-${state}-${width}.png` });
            for (const name of ['Request a stay', 'Explore all services', 'Visit the blog']) {
              const link = page.locator('main').getByRole('link', { name, exact: true });
              await link.focus();
              await page.keyboard.press('Enter');
              await page.waitForURL(url => !url.pathname.startsWith('/__home-sample/'));
              await page.locator('main h1').waitFor();
              await page.goBack();
              await page.locator('#home-publications-title').waitFor();
            }
            // Gallery remains interactive while news is loading or broken.
            await page.getByRole('button', { name: 'Open photograph: A look inside our rooms', exact: true }).click();
            await page.getByRole('dialog').waitFor();
            await page.keyboard.press('Escape');
            await page.getByRole('dialog').waitFor({ state: 'hidden' });
            results.fixtureViews.push({ width, state, otherSectionsUnchanged: true, keyboardJourneys: 3, galleryUsable: true });
          }
        }
        await page.goto(`${base}/__home-sample/invalid`);
        await page.getByRole('heading', { name: /not found/i }).waitFor();
        results.invalidFixture = '404 recovery';
      } else {
        await page.goto(`${base}/__home-sample/loading`);
        await page.getByRole('heading', { name: /not found/i }).waitFor();
        assert.equal(await page.getByText('Development-only news resilience preview', { exact: false }).count(), 0);
        results.productionFixtureExcluded = true;
      }
      results.enlargedText = [];
      for (const width of [320, 375, 390]) {
        await page.setViewportSize({ width, height: 900 });
        await page.goto(base);
        await page.locator('#home-publications-title').waitFor();
        await page.evaluate(() => document.documentElement.style.fontSize = '200%');
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        // Stress real text containers without publishing invented copy.
        await page.locator('#home-rooms-title').evaluate(node => node.textContent = 'Find your room for a longer visit to Dorchester Inn in Nairobi');
        assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
        await page.locator('section[aria-labelledby="home-rooms-title"]').evaluate(node => scrollTo(0, node.getBoundingClientRect().top + scrollY));
        await page.screenshot({ path: `${output}/text-200-${width}.png` });
        results.enlargedText.push({ width, doubledRootText: true, longHeadingNoOverflow: true });
      }
      await page.route('**/*', route => route.request().resourceType() === 'image' ? route.abort() : route.continue());
      await page.goto(base);
      await page.locator('#home-publications-title').waitFor();
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      for (const [name, destination] of [['Request a stay', '/make-a-booking'], ['View all rooms', '/rooms'], ['Explore all services', '/services'], ['Visit the blog', '/blog']]) {
        await page.locator('main').getByRole('link', { name, exact: true }).click();
        await page.waitForURL(url => url.pathname === destination);
        await page.goBack();
        await page.locator('#home-publications-title').waitFor();
      }
      await page.screenshot({ path: `${output}/images-unavailable.png`, fullPage: true });
      results.imageFailureJourneys = 4;
      await page.unroute('**/*');
      await page.emulateMedia({ reducedMotion: 'reduce' });
      await page.goto(base);
      await page.locator('#home-title').waitFor();
      const action = page.locator('main').getByRole('link', { name: 'Request a stay', exact: true });
      await action.hover();
      assert.equal(await action.evaluate(node => getComputedStyle(node).transitionDuration), '0s');
      results.reducedMotionActions = 'pass';
      assert.deepEqual(results.errors, []);
    }
    fs.writeFileSync(process.env.HOME_RESULTS_FILE || `${output}/${before ? 'baseline' : 'results'}.json`, JSON.stringify(results, null, 2));
    console.log(JSON.stringify(results.views.map(({width, height, overflow}) => ({width, height, overflow}))));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
