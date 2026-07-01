import { ImageResponse } from "next/og";
import { site } from "@/data/site";

export const runtime = "edge";
export const alt = site.brand;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Ảnh hiển thị khi share link website lên Facebook/Zalo. Tạo động, không cần file ảnh.
export default function OgImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "linear-gradient(135deg, #1b5cf5 0%, #19388f 100%)",
          color: "white",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 32 }}>
          <div
            style={{
              width: 64,
              height: 64,
              borderRadius: 16,
              background: "white",
              color: "#1b5cf5",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 40,
              fontWeight: 800,
            }}
          >
            W
          </div>
          <div style={{ fontSize: 36, fontWeight: 700 }}>{site.brand}</div>
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, maxWidth: 900 }}>
          {site.tagline}
        </div>
        <div style={{ marginTop: 28, fontSize: 30, opacity: 0.9 }}>
          Thiết kế · Lập trình · Tối ưu chuyển đổi
        </div>
      </div>
    ),
    { ...size }
  );
}
