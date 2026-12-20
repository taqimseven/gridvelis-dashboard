import { ImageResponse } from "next/og";
export const size = { width: 64, height: 64 };
export const contentType = "image/png";
export default function Icon() {
  const tile = (color: string) => (
    <div style={{ width: 14, height: 14, borderRadius: 3, background: color }} />
  );
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", background: "#3874d7", borderRadius: 15, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 5, transform: "rotate(-5deg)" }}>
        <div style={{ display: "flex", gap: 5 }}>{tile("#ffffff")}{tile("#a6c9ff")}</div>
        <div style={{ display: "flex", gap: 5 }}>{tile("#d0e3ff")}{tile("#ffffff")}</div>
      </div>
    </div>, size
  );
}
