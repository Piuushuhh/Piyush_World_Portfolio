// Run with: node scripts/phase2-browser.cjs (requires PLAYWRIGHT_CORE and CHROMIUM_PATH).
const { chromium } = require(process.env.PLAYWRIGHT_CORE);
const fs = require('node:fs');
const path = require('node:path');
const assert = require('node:assert/strict');

const output = path.resolve('docs/phase2-screenshots');
fs.mkdirSync(output, { recursive: true });
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => { if (message.type() === 'error') errors.push(message.text()); });
  page.on('response', response => { if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`); });
  await page.goto('http://127.0.0.1:5181/', { waitUntil: 'networkidle' });
  await page.locator('.loading-sequence.dismissed').waitFor({ timeout: 20000 });
  await sleep(3000);
  assert.equal(await page.locator('canvas').count(), 1);
  await page.screenshot({ path: path.join(output, 'overview.png') });
  for (const name of ['Sun', 'Mercury', 'Venus', 'Earth', 'Mars', 'Jupiter', 'Saturn', 'Uranus', 'Neptune']) {
    await page.locator('.destination').filter({ has: page.locator('.destination-name', { hasText: name }) }).click();
    await sleep(2700);
    assert.ok((await page.locator('.location').innerText()).includes(name));
    assert.ok(await page.locator('.portfolio-panel').isVisible());
    await page.screenshot({ path: path.join(output, `${name.toLowerCase()}.png`) });
    console.log(`Destination ${name}: panel and location OK`);
  }
  await page.getByRole('button', { name: 'Reset camera' }).click();
  assert.ok((await page.locator('.location').innerText()).includes('overview'));
  await page.getByRole('button', { name: 'Free flight' }).click();
  await sleep(2700);
  await page.mouse.move(700, 450); await page.mouse.down(); await page.mouse.move(850, 500, { steps: 8 }); await page.mouse.up();
  await page.mouse.wheel(0, -180); await page.keyboard.press('ArrowRight');
  for (const preset of ['high', 'medium', 'low']) {
    await page.getByLabel('Rendering quality').selectOption(preset);
    assert.equal(await page.getByLabel('Rendering quality').inputValue(), preset);
  }
  await page.getByRole('button', { name: 'Pause orbital motion' }).click();
  assert.ok(await page.getByRole('button', { name: 'Resume orbital motion' }).isVisible());
  await page.getByRole('button', { name: 'Resume orbital motion' }).click();
  await page.setViewportSize({ width: 1024, height: 720 });
  await sleep(800);
  assert.deepEqual(await page.locator('canvas').evaluate(c => [c.clientWidth, c.clientHeight]), [1024, 720]);
  console.log('Reset, free-flight input, quality, pause/resume, resize: events accepted');
  await page.locator('canvas').evaluate(c => c.getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
  await page.getByText('3D renderer unavailable').waitFor({ timeout: 10000 });
  assert.ok(await page.getByRole('button', { name: 'Retry 3D scene' }).isVisible());
  console.log('Context loss: fallback and reload retry displayed');
  await page.getByRole('button', { name: 'Retry 3D scene' }).click();
  await page.locator('canvas').waitFor({ timeout: 20000 });
  console.log('Context loss: retry reload recreated canvas');
  const mobile = await browser.newPage({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 2 });
  await mobile.goto('http://127.0.0.1:5181/', { waitUntil: 'networkidle' });
  await mobile.locator('.loading-sequence.dismissed').waitFor({ timeout: 20000 });
  await mobile.getByRole('button', { name: 'Destinations' }).tap();
  await mobile.locator('.destination').filter({ has: mobile.locator('.destination-name', { hasText: 'Earth' }) }).tap();
  await sleep(3000);
  assert.ok(await mobile.locator('.portfolio-panel').isVisible());
  await mobile.screenshot({ path: path.join(output, 'mobile-earth.png') });
  assert.equal(await mobile.evaluate(() => document.documentElement.scrollWidth > innerWidth), false);
  await mobile.getByRole('button', { name: 'Free flight' }).tap();
  await sleep(2700);
  const cdp = await mobile.context().newCDPSession(mobile);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 190, y: 540, id: 0 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: 245, y: 565, id: 0 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  console.log('Emulated mobile: touch directory, Earth panel, touch drag dispatched, no horizontal overflow');
  console.log('Page/console/HTTP errors (excluding expected context-loss messages):', JSON.stringify(errors));
  assert.deepEqual(errors, []);
  await browser.close();
})().catch(error => { console.error(error); process.exitCode = 1; });
