import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#f1ede4",
          color: "#171614",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "ui-monospace, Menlo, Consolas, monospace",
          fontSize: 380,
          fontWeight: 700,
          letterSpacing: -16,
          lineHeight: 1,
        }}
      >
        R
      </div>
    ),
    { ...size },
  );
}
