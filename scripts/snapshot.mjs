import { chromium } from "playwright";
import { mkdirSync } from "fs";

const BASE = "http://localhost:3000";
const OUT = "snapshots";
mkdirSync(OUT, { recursive: true });

const pages = [
  { name: "home", url: "/" },
  { name: "projects", url: "/projects" },
  { name: "detail", url: "/projects/dashboard-quan-ly-kho-stocky" },
];

// Cuộn dần xuống cuối trang để kích hoạt animation whileInView của Framer Motion,
// rồi cuộn lại lên đầu trước khi chụp fullPage.
async function autoScroll(page) {
  await page.evaluate(async () => {
    await new Promise((resolve) => {
      let y = 0;
      const step = 400;
      const timer = setInterval(() => {
        window.scrollBy(0, step);
        y += step;
        if (y >= document.body.scrollHeight) {
          clearInterval(timer);
          window.scrollTo(0, 0);
          resolve();
        }
      }, 120);
    });
  });
  await page.waitForTimeout(700);
}

const browser = await chromium.launch();

// Desktop
const desktop = await browser.newContext({ viewport: { width: 1366, height: 900 } });
for (const p of pages) {
  const page = await desktop.newPage();
  await page.goto(BASE + p.url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await autoScroll(page);
  await page.screenshot({ path: `${OUT}/desktop-${p.name}.png`, fullPage: true });
  await page.close();
  console.log("✓ desktop", p.name);
}
await desktop.close();

// Mobile (iPhone-ish)
const mobile = await browser.newContext({
  viewport: { width: 390, height: 844 },
  isMobile: true,
  deviceScaleFactor: 2,
});
for (const p of pages) {
  const page = await mobile.newPage();
  await page.goto(BASE + p.url, { waitUntil: "domcontentloaded", timeout: 60000 });
  await autoScroll(page);
  await page.screenshot({ path: `${OUT}/mobile-${p.name}.png`, fullPage: true });
  await page.close();
  console.log("✓ mobile", p.name);
}
await mobile.close();

await browser.close();
console.log("DONE");
