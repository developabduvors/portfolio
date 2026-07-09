/* Refresh project screenshots: node scripts/screenshots.mjs
   Requires: npm i -D playwright && npx playwright install chromium */
import { chromium } from "playwright";

const targets = [
  { name: "aidevix", url: "https://aidevix.uz/" },
  { name: "econur", url: "https://www.econur.uz/" },
  { name: "odontohub", url: "https://odontohub2.netlify.app/ru/menu" },
];

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });

for (const t of targets) {
  try {
    await page.goto(t.url, { waitUntil: "networkidle", timeout: 45000 });
  } catch {
    console.log(`${t.name}: networkidle timeout, capturing anyway`);
  }
  await page.waitForTimeout(2000);

  // Dismiss known overlays (Aidevix beta modal, cookie banners)
  for (const text of ["Tushundim, davom etaman", "Rad etish"]) {
    try {
      await page.getByText(text, { exact: true }).click({ timeout: 4000 });
      await page.waitForTimeout(2000);
    } catch {
      /* overlay not present */
    }
  }

  await page.screenshot({ path: `public/projects/${t.name}.png` });
  console.log(`${t.name}: saved`);
}

await browser.close();
