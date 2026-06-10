import { chromium } from 'playwright';
import { mkdir } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const outDir = path.join(__dirname, '..', 'screenshots');
const baseUrl = 'http://localhost:3000';

const pages = [
  { name: 'dashboard', route: '#/' },
  { name: 'transactions', route: '#/transactions' },
  { name: 'budget', route: '#/budget' },
  { name: 'analytics', route: '#/analytics' },
  { name: 'settings', route: '#/settings' },
];

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch();
const context = await browser.newContext({
  viewport: { width: 1440, height: 900 },
  deviceScaleFactor: 1,
});
const page = await context.newPage();

for (const { name, route } of pages) {
  await page.goto(`${baseUrl}/${route}`, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  await page.screenshot({
    path: path.join(outDir, `${name}.png`),
    fullPage: true,
  });
  console.log(`Captured ${name}.png`);
}

await browser.close();
console.log('Done.');
