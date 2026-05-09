"use client";

import { useState, useEffect } from "react";
import { useI18n } from "@/lib/i18n";

/**
 * Minimal GDPR cookie consent banner.
 * Stores preference in localStorage ("cookie-consent").
 * Dark-themed, slides up from bottom.
 */
export function CookieConsent() {
  const [visible, setVisible] = useState(false);
  const { t } = useI18n();

  useEffect(() => {
    const consent = localStorage.getItem("cookie-consent");
    if (!consent) {
      // Small delay so it doesn't flash on first paint
      const timer = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(timer);
    }
  }, []);

  const accept = (value: "all" | "essential") => {
    localStorage.setItem("cookie-consent", value);
    setVisible(false);
  };

  if (!visible) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 9999,
        padding: "16px",
        animation: "slideUp 0.4s cubic-bezier(0.16,1,0.3,1)",
      }}
    >
      <div
        style={{
          maxWidth: 680,
          margin: "0 auto",
          background: "rgba(17,24,32,0.97)",
          backdropFilter: "blur(16px)",
          border: "1px solid rgba(30,42,56,0.8)",
          borderRadius: 16,
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          gap: 16,
          flexWrap: "wrap" as const,
        }}
      >
        <div style={{ flex: 1, minWidth: 200 }}>
          <p
            style={{
              fontSize: 13,
              color: "#F0F4F8",
              margin: 0,
              lineHeight: 1.5,
            }}
          >
            {t("cookie.message")}{" "}
            <a
              href="/legal"
              style={{ color: "#00D4FF", textDecoration: "underline" }}
            >
              {t("cookie.privacy")}
            </a>
          </p>
        </div>
        <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
          <button
            onClick={() => accept("essential")}
            style={{
              padding: "8px 16px",
              fontSize: 12,
              fontWeight: 700,
              borderRadius: 10,
              border: "1px solid rgba(30,42,56,0.8)",
              background: "transparent",
              color: "#8A9BB0",
              cursor: "pointer",
            }}
          >
            {t("cookie.essential")}
          </button>
          <button
            onClick={() => accept("all")}
            style={{
              padding: "8px 16px",
              fontSize: 12,
              fontWeight: 700,
              borderRadius: 10,
              border: "none",
              background: "#00D4FF",
              color: "#080B0F",
              cursor: "pointer",
            }}
          >
            {t("cookie.accept")}
          </button>
        </div>
      </div>
    </div>
  );
}
