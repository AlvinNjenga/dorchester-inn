const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.env.GALLERY_PAGE_BASE || 'http://127.0.0.1:5176';
const output = process.env.GALLERY_PAGE_OUTPUT || 'docs/validation/e05-t04';
fs.mkdirSync(output, { recursive: true });

(async () => {
  const browser = await chromium.launch({ executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe', headless: true });
  const results = { views: [], errors: [], warnings: [] };
  try {
    const page = await browser.newPage();
    page.on('pageerror', error => results.errors.push(error.message));
    page.on('console', message => { if (message.type() === 'warning') results.warnings.push(message.text()); });
    for (const width of [390, 768, 1440, 1600]) {
      await page.setViewportSize({ width, height: 1000 });
      await page.goto(`${base}/gallery`);
      const photos = page.getByRole('region', { name: 'Inside our rooms', exact: true });
      await photos.waitFor();
      await page.evaluate(() => document.fonts.ready);
      assert.equal(await page.locator('main h1').textContent(), 'Gallery');
      assert.equal(await page.locator('main h1').count(), 1);
      assert.equal(await photos.getByRole('button', { name: /^Open photograph:/ }).count(), 10);
      const images = photos.locator('img');
      assert.equal(new Set(await images.evaluateAll(nodes => nodes.map(node => node.src))).size, 10);
      for (const image of await images.all()) {
        await image.evaluate(node => scrollTo(0, node.getBoundingClientRect().top + scrollY));
        await image.evaluate(node => node.decode());
        assert(await image.evaluate(node => node.alt.length > 0 && node.naturalWidth === Number(node.getAttribute('width')) && node.naturalHeight === Number(node.getAttribute('height'))));
        assert.equal(await image.getAttribute('loading'), 'lazy');
      }
      const columns = await photos.locator('> div').nth(1).evaluate(node => getComputedStyle(node).gridTemplateColumns.split(' ').length);
      assert.equal(columns, width >= 1024 ? 3 : width >= 768 ? 2 : 1);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.evaluate(() => scrollTo(0, 0));
      await page.screenshot({ path: `${output}/gallery-${width}.png`, fullPage: true });
      const buttons = photos.getByRole('button', { name: /^Open photograph:/ });
      for (let index = 0; index < 10; index++) {
        const button = buttons.nth(index);
        await button.focus();
        await page.keyboard.press(index % 2 ? 'Space' : 'Enter');
        const dialog = page.getByRole('dialog', { name: 'Property photographs', exact: true });
        await dialog.waitFor();
        assert.equal(await page.getByRole('dialog').count(), 1);
        assert(await dialog.locator('figcaption').textContent().then(text => text.endsWith(`Photograph ${index + 1} of 10`)));
        await dialog.locator('img').evaluate(node => node.decode());
        assert.equal(await dialog.locator('img').evaluate(node => getComputedStyle(node).objectFit), 'contain');
        if (index === 0) {
          assert(await dialog.getByRole('button', { name: 'Previous photograph', exact: true }).isDisabled());
          await page.keyboard.press('ArrowLeft');
          assert((await dialog.locator('figcaption').textContent()).endsWith('Photograph 1 of 10'));
          await dialog.getByRole('button', { name: 'Next photograph', exact: true }).click();
          assert((await dialog.locator('figcaption').textContent()).endsWith('Photograph 2 of 10'));
          await page.keyboard.press('ArrowLeft');
          for (let step = 0; step < 8; step++) {
            await page.keyboard.press(step < 4 ? 'Tab' : 'Shift+Tab');
            assert(await dialog.evaluate(node => node.contains(document.activeElement)));
          }
          assert.equal(await page.locator('body').evaluate(node => getComputedStyle(node).pointerEvents), 'none');
          const box = await dialog.boundingBox();
          assert(box.x >= 0 && box.x + box.width <= width + 1 && box.y >= 0 && box.y + box.height <= 1001);
          await page.screenshot({ path: `${output}/lightbox-${width}.png` });
        }
        if (index === 9) {
          assert(await dialog.getByRole('button', { name: 'Next photograph', exact: true }).isDisabled());
          await page.keyboard.press('ArrowRight');
          assert((await dialog.locator('figcaption').textContent()).endsWith('Photograph 10 of 10'));
        }
        if (index % 2) await dialog.getByRole('button', { name: 'Close', exact: true }).click();
        else await page.keyboard.press('Escape');
        await dialog.waitFor({ state: 'hidden' });
        assert(await button.evaluate(node => document.activeElement === node));
      }
      for (const [name, path] of [['Explore our rooms', '/rooms'], ['Request a stay', '/make-a-booking'], ['Contact the team', '/contact']]) {
        await page.locator('main').getByRole('link', { name, exact: true }).click();
        await page.waitForURL(url => url.pathname === path);
        await page.goBack();
        await photos.waitFor();
      }
      await page.getByRole('navigation', { name: 'Breadcrumb', exact: true }).getByRole('link', { name: 'Home', exact: true }).click();
      await page.waitForURL(url => url.pathname === '/');
      await page.locator('main').getByRole('link', { name: 'View gallery', exact: true }).click();
      await photos.waitFor();
      await page.locator('footer').getByRole('link', { name: 'Explore our gallery', exact: true }).click();
      await photos.waitFor();
      if (width < 1024) {
        await page.getByRole('button', { name: 'Open navigation', exact: true }).click();
        await page.locator('#mobile-navigation summary').filter({ hasText: 'Discover' }).click();
        await page.locator('#mobile-navigation').getByRole('link', { name: 'Gallery', exact: true }).click();
        assert(await page.getByRole('button', { name: 'Open navigation', exact: true }).isVisible());
      } else {
        await page.locator('#header-discover-toggle').click();
        await page.locator('#header-discover-links').getByRole('link', { name: 'Gallery', exact: true }).click();
      }
      await page.reload();
      await photos.waitFor();
      results.views.push({ width, columns, uniqueDecodedPhotos: 10, keyboardOpenCloseFocusReturns: 10, navigationAndRefresh: 'pass', overflow: false });
    }
    await page.goto(base);
    await page.locator('main').getByRole('link', { name: 'View gallery', exact: true }).click();
    await page.getByRole('button', { name: 'Open photograph: A look inside our rooms', exact: true }).click();
    await page.getByRole('dialog').waitFor();
    await page.goBack();
    await page.locator('#home-title').waitFor();
    assert.equal(await page.getByRole('dialog').count(), 0);
    assert.notEqual(await page.locator('body').evaluate(node => getComputedStyle(node).pointerEvents), 'none');
    results.routeChangeWithOpenLightbox = 'unmounted and background interaction restored';
    await page.emulateMedia({ reducedMotion: 'reduce' });
    for (const width of [320, 390]) {
      await page.setViewportSize({ width, height: 640 });
      await page.goto(`${base}/gallery`);
      await page.locator('#gallery-photos-title').waitFor();
      await page.evaluate(() => document.documentElement.style.fontSize = '200%');
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await page.getByRole('button', { name: 'Open photograph: A look inside our rooms', exact: true }).click();
      const dialog = page.getByRole('dialog');
      assert.equal(await dialog.evaluate(node => getComputedStyle(node).animationName), 'none');
      assert(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth));
      await dialog.getByRole('button', { name: 'Close', exact: true }).click();
    }
    results.enlargedTextAndReducedMotion = 'pass at 320/390px';
    await page.route('**/*', route => route.request().resourceType() === 'image' ? route.abort() : route.continue());
    await page.goto(`${base}/gallery`);
    const opener = page.getByRole('button', { name: 'Open photograph: A look inside our rooms', exact: true });
    await opener.scrollIntoViewIfNeeded();
    await opener.getByText(/^Photograph unavailable/).waitFor();
    await opener.click();
    await page.getByRole('dialog').getByText(/^Photograph unavailable/).waitFor();
    await page.getByRole('dialog').getByRole('button', { name: 'Next photograph', exact: true }).click();
    assert((await page.getByRole('dialog').locator('figcaption').textContent()).endsWith('Photograph 2 of 10'));
    await page.keyboard.press('Escape');
    assert(await opener.evaluate(node => node === document.activeElement));
    await page.locator('main').getByRole('link', { name: 'Contact the team', exact: true }).click();
    await page.waitForURL(url => url.pathname === '/contact');
    results.imageFailureFallbackAndContact = 'pass';
    assert.deepEqual(results.errors, []);
    assert.deepEqual(results.warnings, []);
    fs.writeFileSync(`${output}/results.json`, JSON.stringify(results, null, 2));
    console.log(JSON.stringify(results));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
