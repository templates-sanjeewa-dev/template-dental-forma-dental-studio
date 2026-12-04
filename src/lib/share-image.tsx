import { ImageResponse } from "next/og";
import { site } from "@/config/site";

export function shareImage() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", background: "#F8F7F3", color: "#193C32", padding: 72, fontFamily: "sans-serif" }}>
      <div style={{ display: "flex", flexDirection: "column", width: 720, paddingRight: 40 }}>
        <div style={{ display: "flex", fontSize: 58, fontWeight: 700, letterSpacing: "-3px" }}>{site.wordmark}<span style={{ color: "#577D68" }}>.</span></div>
        <div style={{ fontSize: 20, letterSpacing: 4, fontWeight: 600, marginTop: 5 }}>{site.descriptor}</div>
        <div style={{ display: "flex", flexDirection: "column", fontSize: 64, fontWeight: 700, letterSpacing: "-2px", lineHeight: 1.12, marginTop: 54 }}>
          <span>Good dentistry.</span><span style={{ color: "#466B55" }}>Better experiences.</span>
        </div>
        <div style={{ fontSize: 22, marginTop: 40, color: "#526058" }}>{site.isDemo ? "PORTFOLIO DEMONSTRATION • FICTIONAL PRACTICE" : site.tagline}</div>
      </div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", width: 310, height: 390, borderRadius: "160px 160px 18px 18px", background: "#DFE8DE" }}>
        <svg width="220" height="220" viewBox="0 0 160 160" fill="none">
          <path d="M12 65a68 68 0 0 1 136 0v8H12Z" fill="#577D68"/>
          <path d="M12 87h136a68 68 0 0 1-136 0Z" fill="#193C32"/>
          <path d="M48 101q32 32 64 0" stroke="#F8F7F3" strokeWidth="4" strokeLinecap="round"/>
        </svg>
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}
