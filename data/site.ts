// =============================================================
//  CẤU HÌNH CHUNG CỦA WEBSITE
//  -> Đây là nơi bạn sửa thông tin thương hiệu & liên hệ.
//  -> Tất cả đang để PLACEHOLDER, thay bằng thông tin thật của bạn.
// =============================================================

export const site = {
  // Tên thương hiệu hiển thị ở header, footer, tiêu đề trang
  brand: "WebCraft Studio",
  tagline: "Xây dựng Web App & Landing Page cho doanh nghiệp của bạn",
  description:
    "Chúng tôi thiết kế và phát triển website, web app, landing page chuyên nghiệp – chuẩn SEO, tối ưu mobile, tốc độ cao. Xem các dự án thực tế bên dưới.",

  // URL chính thức của website (dùng cho SEO / Open Graph). Đổi sau khi deploy.
  url: "https://webcraft-portfolio-xi.vercel.app",

  // Ảnh hiển thị khi share link lên Facebook (Open Graph). Đặt trong /public.
  ogImage: "/og-image.png",

  // ---------------- THÔNG TIN LIÊN HỆ ----------------
  contact: {
    // Link tới Facebook Page của bạn
    facebookPage: "https://www.facebook.com/profile.php?id=61591710084262",
    // Link mở chat Messenger trực tiếp (m.me/<id-hoặc-username>)
    messenger: "https://m.me/61591710084262",
    // Số điện thoại (dùng cho nút Gọi). Định dạng quốc tế không dấu cách.
    phone: "+84932360257",
    // Số hiển thị cho người dùng đọc
    phoneDisplay: "0932 360 257",
    // Link mở chat Zalo (zalo.me/<số điện thoại>)
    zalo: "https://zalo.me/0932360257",
    // Email nhận liên hệ
    email: "lebaoltt@gmail.com",
  },

  // Mạng xã hội hiển thị ở footer
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61591710084262",
    tiktok: "",
    youtube: "",
  },
};

export type Site = typeof site;
