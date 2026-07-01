import { ImageResponse } from "next/og";

export const runtime = "edge";
export const size = { width: 32, height: 32 };
export const contentType = "image/png";

// Favicon tạo động – chữ "W" trên nền xanh thương hiệu.
export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#1b5cf5",
          color: "white",
          fontSize: 22,
          fontWeight: 800,
          borderRadius: 7,
        }}
      >
        W
      </div>
    ),
    { ...size }
  );
}
