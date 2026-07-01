import { chromium } from "playwright";
import { mkdirSync } from "fs";

const OUT = "snapshots/apps";
mkdirSync(OUT, { recursive: true });

const targets = [
  { name: "aurora-home", url: "http://localhost:3001/" },
  { name: "aurora-products", url: "http://localhost:3001/products" },
  { name: "eduvn-home", url: "http://localhost:3002/" },
  { name: "stocky-overview", url: "http://localhost:3003/" },
  { name: "saveur-home", url: "http://localhost:3004/" },
  { name: "saveur-menu", url: "http://localhost:3004/menu" },
];

async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const timer = setInterval(() => {
        window.scrollBy(0, 500);
        y += 500;
        if (y >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 120);
    });
  });
  await page.waitForTimeout(800);
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: 1366, height: 900 } });

for (const t of targets) {
  try {
    const page = await ctx.newPage();
    await page.goto(t.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await autoScroll(page);
    await page.screenshot({ path: `${OUT}/${t.name}.png`, fullPage: true });
    await page.close();
    console.log("OK", t.name);
  } catch (e) {
    console.log("FAIL", t.name, e.message);
  }
}

await browser.close();
console.log("DONE");
