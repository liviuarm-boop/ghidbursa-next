"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { useI18n } from "@/lib/i18n";

/**
 * Floating "Back to Top" button. Appears after scrolling 400px.
 */
export function BackToTop() {
  const [show, setShow] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 400);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      aria-label={t("backToTop")}
      style={{
        position: "fixed",
        bottom: 80,
        right: 20,
        zIndex: 900,
        width: 42,
        height: 42,
        borderRadius: 12,
        border: "1px solid rgba(30,42,56,0.6)",
        background: "rgba(17,24,32,0.9)",
        backdropFilter: "blur(8px)",
        color: "#8A9BB0",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        cursor: "pointer",
        animation: "fadeInUp 0.3s ease",
        transition: "border-color 0.2s, color 0.2s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0,212,255,0.4)";
        e.currentTarget.style.color = "#00D4FF";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(30,42,56,0.6)";
        e.currentTarget.style.color = "#8A9BB0";
      }}
    >
      <ArrowUp size={18} />
    </button>
  );
}
