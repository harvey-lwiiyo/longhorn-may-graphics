const { chromium } = require('/opt/node22/lib/node_modules/playwright');
const { spawn } = require('child_process');
const path = require('path');

const posts = [
  { n: 1,  slug: '01-morning-after-mothers-day' },
  { n: 2,  slug: '02-three-parents' },
  { n: 3,  slug: '03-ba-chanda-speaks' },
  { n: 4,  slug: '04-we-are-open' },
  { n: 5,  slug: '05-bwalyas-warning' },
  { n: 6,  slug: '06-freedom-is-a-feeling' },
  { n: 7,  slug: '07-buffett-fun-fact' },
  { n: 8,  slug: '08-dangote-fun-fact' },
  { n: 9,  slug: '09-africa-day' },
  { n: 10, slug: '10-the-tools' },
  { n: 11, slug: '11-one-conversation' },
];

const serveDir = path.resolve(__dirname, 'exports');
const PORT = 7891;
const outDir = serveDir;

function startServer() {
  const srv = spawn('/opt/node22/bin/http-server', [serveDir, '-p', PORT, '--cors', '-c-1'], {
    stdio: ['ignore', 'pipe', 'pipe'],
  });
  return new Promise((resolve) => {
    srv.stdout.on('data', (d) => {
      if (d.toString().includes('Available on')) resolve(srv);
    });
    setTimeout(() => resolve(srv), 1500);
  });
}

(async () => {
  console.log('Starting local server on port', PORT);
  const server = await startServer();

  const browser = await chromium.launch();
  const context = await browser.newContext({
    viewport: { width: 1080, height: 1080 },
    deviceScaleFactor: 2,
  });

  for (const post of posts) {
    const page = await context.newPage();
    page.on('pageerror', err => console.error('  JS Error:', err.message.slice(0, 120)));
    const url = `http://localhost:${PORT}/render.html?p=${post.n}`;
    await page.goto(url, { waitUntil: 'networkidle', timeout: 15000 });
    await page.waitForTimeout(2000);

    const el = await page.$('#post-root');
    if (!el) { console.error('  ERROR: #post-root missing for post', post.n); await page.close(); continue; }

    const childCount = await page.evaluate(() => document.getElementById('post-root').children.length);
    if (childCount === 0) {
      console.error('  WARNING: post-root empty for post', post.n, '— waiting more');
      await page.waitForTimeout(3000);
    }

    const outPath = path.join(outDir, post.slug + '.png');
    await el.screenshot({ path: outPath, omitBackground: false });
    console.log('✓', post.slug + '.png');
    await page.close();
  }

  await browser.close();
  server.kill();
  console.log('\nAll done! PNGs in exports/');
})();
