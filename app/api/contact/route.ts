import { NextResponse } from "next/server";

// API nhận liên hệ từ form và gửi thông báo về Telegram.
// Cần đặt 2 biến môi trường (xem .env.example):
//   TELEGRAM_BOT_TOKEN  – token bot lấy từ @BotFather
//   TELEGRAM_CHAT_ID    – chat id của bạn (hoặc group)
// Nếu chưa cấu hình, API vẫn trả về thành công (chế độ demo) và log ra console.

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const name = String(body.name ?? "").trim();
    const contact = String(body.contact ?? "").trim();
    const message = String(body.message ?? "").trim();

    if (!name || !contact) {
      return NextResponse.json(
        { ok: false, error: "Vui lòng nhập tên và thông tin liên hệ." },
        { status: 400 }
      );
    }

    const token = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = process.env.TELEGRAM_CHAT_ID;

    const text =
      `🔔 *Liên hệ mới từ website*\n\n` +
      `👤 *Tên:* ${name}\n` +
      `📞 *Liên hệ:* ${contact}\n` +
      `💬 *Nội dung:* ${message || "(không có)"}`;

    if (token && chatId) {
      const tgRes = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ chat_id: chatId, text, parse_mode: "Markdown" }),
      });
      if (!tgRes.ok) {
        const detail = await tgRes.text();
        console.error("Telegram error:", detail);
        return NextResponse.json(
          { ok: false, error: "Không gửi được tin nhắn, vui lòng thử lại." },
          { status: 502 }
        );
      }
    } else {
      // Chưa cấu hình Telegram – chế độ demo, chỉ log để dev kiểm tra.
      console.log("[contact:demo] Chưa cấu hình Telegram. Nội dung:\n" + text);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { ok: false, error: "Có lỗi xảy ra, vui lòng thử lại sau." },
      { status: 500 }
    );
  }
}
