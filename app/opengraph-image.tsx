import { ImageResponse } from "next/og";

export const dynamic = "force-static";
export const alt = "GhidBursa.ro — Brokeri BVB, Screener Live, Ghiduri";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "#080B0F",
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif",
          position: "relative",
        }}
      >
        {/* Accent glow top-right */}
        <div
          style={{
            position: "absolute",
            top: -100,
            right: -100,
            width: 500,
            height: 500,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,212,255,0.15) 0%, transparent 70%)",
          }}
        />
        {/* Green glow bottom-left */}
        <div
          style={{
            position: "absolute",
            bottom: -80,
            left: -80,
            width: 400,
            height: 400,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(0,255,148,0.08) 0%, transparent 70%)",
          }}
        />

        {/* Logo dot + name */}
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 24 }}>
          <div style={{ width: 18, height: 18, borderRadius: "50%", background: "#00D4FF" }} />
          <span style={{ fontSize: 48, fontWeight: 800, color: "#E8EDF3" }}>
            Ghid<span style={{ color: "#00D4FF" }}>Bursa</span>.ro
          </span>
        </div>

        {/* Tagline */}
        <div style={{ fontSize: 26, color: "#A0ADB8", marginBottom: 48, textAlign: "center", maxWidth: 700 }}>
          Brokeri BVB · Screener Live · Ghiduri Fidelis & Dividende
        </div>

        {/* Stats row */}
        <div style={{ display: "flex", gap: 40 }}>
          {[
            { num: "21", label: "Acțiuni BVB" },
            { num: "5", label: "Brokeri analizați" },
            { num: "0%", label: "Comision XTB" },
            { num: "100%", label: "Gratuit" },
          ].map((s) => (
            <div key={s.num} style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
              <span style={{ fontSize: 34, fontWeight: 800, color: "#00D4FF" }}>{s.num}</span>
              <span style={{ fontSize: 14, color: "#5A6A7D", marginTop: 4 }}>{s.label}</span>
            </div>
          ))}
        </div>

        {/* Bottom URL */}
        <div
          style={{
            position: "absolute",
            bottom: 36,
            fontSize: 16,
            color: "#3A4A5A",
            letterSpacing: "0.08em",
          }}
        >
          ghidbursa.ro
        </div>
      </div>
    ),
    { ...size }
  );
}
