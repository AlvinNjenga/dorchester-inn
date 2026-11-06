const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const base = process.env.GALLERY_BASE_URL || 'http://127.0.0.1:5174';
const output = process.env.GALLERY_OUTPUT_DIR || 'docs/validation/e05-t02';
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
      await page.goto(base);
      const gallery = page.getByRole('region', { name: 'Property photographs', exact: true });
      await gallery.waitFor();
      await page.evaluate(() => document.fonts.ready);
      await gallery.scrollIntoViewIfNeeded();
      const next = gallery.getByRole('button', { name: 'Next photographs', exact: true });
      const previous = gallery.getByRole('button', { name: 'Previous photographs', exact: true });
      await page.waitForFunction(() => document.querySelector('[data-slot="carousel-item"]')?.getBoundingClientRect().width > 0);
      assert(await previous.isDisabled());
      if (width < 1024) {
        await next.click();
        await gallery.getByText('Starting photograph 2 of 3', { exact: true }).waitFor();
        if (width < 768) {
          await next.click();
          await gallery.getByText('Starting photograph 3 of 3', { exact: true }).waitFor();
        }
        assert(await next.isDisabled());
        while (await previous.isEnabled()) await previous.click();
      } else assert(await next.isDisabled());
      const opener = gallery.getByRole('button', { name: 'Open photograph: A look inside our rooms', exact: true });
      await page.keyboard.press('Tab');
      await opener.focus();
      assert.equal(await opener.evaluate(node => getComputedStyle(node).outlineStyle), 'solid');
      await page.keyboard.press('Enter');
      const dialog = page.getByRole('dialog', { name: 'Property photographs', exact: true });
      await dialog.waitFor();
      assert(await dialog.evaluate(node => node.contains(document.activeElement)));
      assert.equal(await dialog.getAttribute('aria-modal'), 'true');
      assert(await page.locator('main a[href="/make-a-booking"]').first().evaluate(node => node.closest('[aria-hidden="true"]') !== null));
      assert(await dialog.getByRole('button', { name: 'Previous photograph', exact: true }).isDisabled());
      await page.keyboard.press('ArrowRight');
      await dialog.getByText('Room details — Photograph 2 of 3', { exact: true }).waitFor();
      await dialog.getByRole('button', { name: 'Next photograph', exact: true }).click();
      await dialog.getByText('Double-room photography — Photograph 3 of 3', { exact: true }).waitFor();
      assert(await dialog.getByRole('button', { name: 'Next photograph', exact: true }).isDisabled());
      await page.keyboard.press('ArrowRight');
      assert(await dialog.getByText('Double-room photography — Photograph 3 of 3', { exact: true }).isVisible());
      await page.keyboard.press('ArrowLeft');
      await dialog.getByText('Room details — Photograph 2 of 3', { exact: true }).waitFor();
      await dialog.locator('img').evaluate(node => node.decode());
      assert.equal(await dialog.locator('img').evaluate(node => getComputedStyle(node).objectFit), 'contain');
      for (let i = 0; i < 8; i++) {
        await page.keyboard.press('Tab');
        assert(await dialog.evaluate(node => node.contains(document.activeElement)));
      }
      for (let i = 0; i < 5; i++) {
        await page.keyboard.press('Shift+Tab');
        assert(await dialog.evaluate(node => node.contains(document.activeElement)));
      }
      const box = await dialog.boundingBox();
      assert(box.x >= 0 && box.x + box.width <= width + 1);
      assert(box.y >= 0 && box.y + box.height <= 1001);
      await page.screenshot({ path: `${output}/lightbox-${width}.png` });
      await page.keyboard.press('Escape');
      await dialog.waitFor({ state: 'hidden' });
      assert(await opener.evaluate(node => node === document.activeElement));
      await page.keyboard.press('Space');
      await dialog.waitFor();
      await dialog.getByRole('button', { name: 'Close', exact: true }).click();
      await dialog.waitFor({ state: 'hidden' });
      assert(await opener.evaluate(node => node === document.activeElement));
      assert.equal(await page.locator('#home-feedback-title').count(), 0);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      await gallery.screenshot({ path: `${output}/gallery-${width}.png` });
      results.views.push({ width, navigationBounds: 'pass', keyboardOpenCloseAndArrows: 'pass', focusTrapAndReturn: 'pass', backgroundHidden: true, overflow: false });
    }
    // Exercise actual touch events against Embla, rather than mouse-drag only.
    const touchContext = await browser.newContext({ viewport: { width: 390, height: 900 }, isMobile: true, hasTouch: true });
    const touchPage = await touchContext.newPage();
    await touchPage.goto(base);
    const touchGallery = touchPage.getByRole('region', { name: 'Property photographs', exact: true });
    await touchGallery.scrollIntoViewIfNeeded();
    const photo = touchGallery.getByRole('button', { name: 'Open photograph: A look inside our rooms', exact: true });
    const touchBox = await photo.boundingBox();
    const cdp = await touchContext.newCDPSession(touchPage);
    const x = touchBox.x + touchBox.width - 20, y = touchBox.y + touchBox.height / 2;
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] });
    for (let step = 1; step <= 8; step++) await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x - step * 32, y }] });
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
    await touchGallery.getByText('Starting photograph 2 of 3', { exact: true }).waitFor();
    assert.equal(await touchPage.getByRole('dialog').count(), 0);
    results.emulatedTouchSwipe = 'pass; no accidental modal opening';
    await touchContext.close();
    await page.setViewportSize({ width: 390, height: 640 });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto(base);
    const gallery = page.getByRole('region', { name: 'Property photographs', exact: true });
    await gallery.getByRole('button', { name: 'Next photographs', exact: true }).click();
    const track = gallery.locator('[data-slot="carousel-content"] > div');
    const transform = await track.evaluate(node => getComputedStyle(node).transform);
    await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
    assert.equal(await track.evaluate(node => getComputedStyle(node).transform), transform);
    await gallery.getByRole('button', { name: 'Open photograph: Room details', exact: true }).click();
    const dialog = page.getByRole('dialog');
    assert.equal(await dialog.evaluate(node => getComputedStyle(node).animationName), 'none');
    assert.equal(await page.locator('[data-slot="dialog-overlay"]').evaluate(node => getComputedStyle(node).animationName), 'none');
    await page.evaluate(() => document.documentElement.style.fontSize = '200%');
    assert(await dialog.evaluate(node => node.scrollWidth <= node.clientWidth));
    await page.getByRole('button', { name: 'Close', exact: true }).click();
    results.reducedMotionAndDoubledText = 'pass';
    await page.route('**/*', route => route.request().resourceType() === 'image' ? route.abort() : route.continue());
    await page.reload();
    const failedOpener = page.getByRole('button', { name: 'Open photograph: A look inside our rooms', exact: true });
    await failedOpener.scrollIntoViewIfNeeded();
    await failedOpener.getByText(/^Photograph unavailable/).waitFor();
    await failedOpener.click();
    await page.getByRole('dialog').getByText(/^Photograph unavailable/).waitFor();
    await page.getByRole('button', { name: 'Next photograph', exact: true }).click();
    await page.getByRole('dialog').getByText('Room details — Photograph 2 of 3', { exact: true }).waitFor();
    await page.keyboard.press('Escape');
    assert(await failedOpener.evaluate(node => node === document.activeElement));
    results.imageFailureNavigation = 'pass';
    assert.deepEqual(results.errors, []);
    assert.deepEqual(results.warnings, []);
    fs.writeFileSync(process.env.GALLERY_RESULTS_FILE || `${output}/results.json`, JSON.stringify(results, null, 2));
    console.log(JSON.stringify(results));
  } finally { await browser.close(); }
})().catch(error => { console.error(error); process.exit(1); });
