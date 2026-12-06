// A short software-renderer soak; counters are WebGL API calls, not GPU memory measurements.
const { chromium } = require(process.env.PLAYWRIGHT_CORE);
(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH, headless: true,
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
  const page = await browser.newPage({ viewport: { width: 1024, height: 720 } });
  await page.addInitScript(() => {
    const counts = { textures: 0, buffers: 0, draws: 0, frames: 0 };
    window.__phase2Counters = counts;
    for (const proto of [WebGLRenderingContext.prototype, WebGL2RenderingContext.prototype]) {
      for (const [name, key, delta] of [['createTexture', 'textures', 1], ['deleteTexture', 'textures', -1], ['createBuffer', 'buffers', 1], ['deleteBuffer', 'buffers', -1], ['drawElements', 'draws', 1], ['drawArrays', 'draws', 1]]) {
        if (!Object.hasOwn(proto, name)) continue;
        const original = proto[name];
        proto[name] = function (...args) { const result = original.apply(this, args); if (delta > 0 || args[0]) counts[key] += delta; return result; };
      }
    }
    function tick() { counts.frames++; requestAnimationFrame(tick); } requestAnimationFrame(tick);
  });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto('http://127.0.0.1:5181/', { waitUntil: 'networkidle' });
  await page.locator('.loading-sequence.dismissed').waitFor();
  await page.waitForTimeout(5000);
  const start = await page.evaluate(() => ({ ...window.__phase2Counters, time: performance.now() }));
  await page.waitForTimeout(60000);
  const end = await page.evaluate(() => ({ ...window.__phase2Counters, time: performance.now() }));
  console.log(JSON.stringify({ start, end, frameRate: (end.frames - start.frames) * 1000 / (end.time - start.time), drawsPerFrame: (end.draws - start.draws) / (end.frames - start.frames), errors }));
  await browser.close();
})().catch(error => { console.error(error); process.exitCode = 1; });
