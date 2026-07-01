# Web Portfolio – Giới thiệu dự án

Website showcase các dự án web đã làm, dùng để giới thiệu sản phẩm qua Facebook Page.

## Công nghệ
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS + Framer Motion
- Dữ liệu tĩnh từ file JSON (không cần database)

## Chạy dự án
```bash
npm install      # cài đặt (chỉ lần đầu)
npm run dev      # chạy ở http://localhost:3000
npm run build    # build production
```

## Cách thêm / sửa dự án
Mở file **`data/projects.json`**, thêm một object mới theo mẫu:

```json
{
  "slug": "ten-du-an-khong-dau",          // đường dẫn URL, viết liền không dấu
  "title": "Tên dự án",
  "shortDesc": "Mô tả ngắn 1 dòng",
  "category": "Landing Page",              // Landing Page | E-commerce | Web App | Website
  "techStack": ["Next.js", "Tailwind CSS"],
  "thumbnail": "https://.../anh.jpg",      // ảnh đại diện
  "images": ["https://.../1.jpg"],          // ảnh trong gallery
  "demoUrl": "https://link-web-that.com",
  "featured": true,                          // true = hiện ở trang chủ
  "year": 2025,
  "client": "Tên khách hàng",
  "problem": "Vấn đề khách gặp phải...",
  "solution": "Giải pháp đã làm...",
  "result": "Kết quả đạt được..."
}
```
Lưu file → web tự cập nhật (khi dev) hoặc deploy lại.

### Ảnh dự án
- Cách 1: dùng link ảnh online (như mẫu).
- Cách 2: bỏ ảnh vào thư mục `public/projects/` rồi tham chiếu `"/projects/ten-anh.jpg"`.

## Sửa thông tin liên hệ / thương hiệu
Mở file **`data/site.ts`** – sửa tên thương hiệu, link Facebook/Messenger, Zalo, SĐT, email.
(Hiện đang để **placeholder**, cần thay bằng thông tin thật.)

Đánh giá khách hàng: sửa file **`data/testimonials.json`**.

## Form liên hệ → Telegram
Form ở cuối trang chủ gửi thông tin về Telegram của bạn.
1. Sao chép `.env.example` thành `.env.local`.
2. Tạo bot qua **@BotFather** lấy `TELEGRAM_BOT_TOKEN`.
3. Lấy `TELEGRAM_CHAT_ID` qua **@userinfobot**.
4. Trên Vercel: thêm 2 biến này trong **Settings → Environment Variables**.

> Chưa cấu hình vẫn chạy được (chế độ demo): form báo gửi thành công và log nội dung ra console.

## Tính năng SEO đã có sẵn
- Ảnh Open Graph **tự tạo động** (đẹp khi share Facebook/Zalo) – không cần upload ảnh.
- Favicon tự tạo, `sitemap.xml`, `robots.txt` tự sinh.
- Khi deploy xong nhớ sửa `url` trong `data/site.ts` thành domain thật để sitemap/OG chính xác.

## Kiểm tra giao diện
```bash
npm run snapshot   # chụp desktop + mobile vào thư mục snapshots/
```

## Deploy
Khuyến nghị **Vercel**: import repo → deploy 1 click, tự có HTTPS.
Sau khi có domain, cập nhật `url` trong `data/site.ts`.
