import { chromium } from "playwright";
import { mkdirSync } from "fs";
import { dirname } from "path";

// Chụp ảnh thật từ các app đang chạy -> lưu vào public/projects/<slug>/
// Dùng khung nhìn 1280x854 (tỉ lệ 3:2) để ảnh đẹp như screenshot website thật.
const W = 1280, H = 854;

const targets = [
  // Aurora
  { out: "public/projects/shop-thoi-trang-aurora/1-home.png", url: "http://localhost:3001/", scrollY: 0 },
  { out: "public/projects/shop-thoi-trang-aurora/2-products.png", url: "http://localhost:3001/products", scrollY: 0 },
  { out: "public/projects/shop-thoi-trang-aurora/3-detail.png", url: "http://localhost:3001/products/dam-du-tiec-sang-trong", scrollY: 0 },
  // EduVN
  { out: "public/projects/landing-page-khoa-hoc-eduvn/1-hero.png", url: "http://localhost:3002/", scrollY: 0 },
  { out: "public/projects/landing-page-khoa-hoc-eduvn/2-courses.png", url: "http://localhost:3002/", scrollY: 1500 },
  // Stocky
  { out: "public/projects/dashboard-quan-ly-kho-stocky/1-overview.png", url: "http://localhost:3003/", scrollY: 0 },
  { out: "public/projects/dashboard-quan-ly-kho-stocky/2-products.png", url: "http://localhost:3003/products", scrollY: 0 },
  { out: "public/projects/dashboard-quan-ly-kho-stocky/3-reports.png", url: "http://localhost:3003/reports", scrollY: 0 },
  // Saveur
  { out: "public/projects/website-gioi-thieu-nha-hang-saveur/1-home.png", url: "http://localhost:3004/", scrollY: 0 },
  { out: "public/projects/website-gioi-thieu-nha-hang-saveur/2-menu.png", url: "http://localhost:3004/menu", scrollY: 0 },
];

async function waitForImages(page) {
  try {
    await page.waitForFunction(
      () => {
        const imgs = Array.from(document.images);
        if (imgs.length === 0) return true;
        return imgs.every((img) => img.complete && img.naturalWidth > 0);
      },
      { timeout: 12000 }
    );
  } catch {
    // hết thời gian chờ vẫn chụp – tốt nhất có thể
  }
}

const browser = await chromium.launch();
const ctx = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1.25 });

for (const t of targets) {
  try {
    const page = await ctx.newPage();
    await page.goto(t.url, { waitUntil: "domcontentloaded", timeout: 60000 });
    await waitForImages(page);
    if (t.scrollY) {
      await page.evaluate((y) => window.scrollTo(0, y), t.scrollY);
      await page.waitForTimeout(1200);
      await waitForImages(page);
    }
    await page.waitForTimeout(800);
    mkdirSync(dirname(t.out), { recursive: true });
    await page.screenshot({ path: t.out }); // viewport only (không fullPage)
    await page.close();
    console.log("OK", t.out);
  } catch (e) {
    console.log("FAIL", t.out, e.message);
  }
}

await browser.close();
console.log("DONE");
