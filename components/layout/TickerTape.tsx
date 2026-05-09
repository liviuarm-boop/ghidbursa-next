"use client";

import { useEffect, useRef, useState, memo } from "react";

/**
 * TradingView Ticker Tape — 20 BVB symbols, matching the original implementation.
 * Uses direct script injection (same as the original HTML) because the
 * react-ts-tradingview-widgets TickerTape component doesn't support
 * largeChartUrl or the exact config we need.
 *
 * Mobile optimization: auto-hides on scroll down, re-shows on scroll up.
 */

const TICKER_SYMBOLS = [
  { proName: "BVB:SNP", title: "SNP" },
  { proName: "BVB:TLV", title: "TLV" },
  { proName: "BVB:H2O", title: "H2O" },
  { proName: "BVB:SNG", title: "SNG" },
  { proName: "BVB:TGN", title: "TGN" },
  { proName: "BVB:TEL", title: "TEL" },
  { proName: "BVB:BRD", title: "BRD" },
  { proName: "BVB:FP",  title: "FP" },
  { proName: "BVB:DIGI", title: "DIGI" },
  { proName: "BVB:ONE", title: "ONE" },
  { proName: "BVB:EL",  title: "EL" },
  { proName: "BVB:M",   title: "MED" },
  { proName: "BVB:SFG", title: "SFG" },
  { proName: "BVB:TTS", title: "TTS" },
  { proName: "BVB:COTE", title: "COTE" },
  { proName: "BVB:AQ",  title: "AQ" },
  { proName: "BVB:WINE", title: "WINE" },
  { proName: "BVB:TRP", title: "TRP" },
  { proName: "BVB:BVB", title: "BVB" },
  { proName: "BVB:ALR", title: "ALR" },
];

function TickerTapeInner() {
  const containerRef = useRef<HTMLDivElement>(null);
  const loadedRef = useRef(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  // TradingView widget injection
  useEffect(() => {
    if (loadedRef.current || !containerRef.current) return;
    loadedRef.current = true;

    const widgetDiv = containerRef.current.querySelector(".tradingview-widget-container__widget");
    if (!widgetDiv) return;

    const script = document.createElement("script");
    script.src = "https://s3.tradingview.com/external-embedding/embed-widget-ticker-tape.js";
    script.async = true;
    script.type = "text/javascript";
    script.textContent = JSON.stringify({
      symbols: TICKER_SYMBOLS,
      showSymbolLogo: true,
      isTransparent: true,
      displayMode: "compact",
      colorTheme: "dark",
      locale: "ro",
    });

    containerRef.current.appendChild(script);
  }, []);

  // Auto-hide on mobile scroll (only on screens < 768px)
  useEffect(() => {
    const THRESHOLD = 60; // px of scroll before hiding
    const handleScroll = () => {
      // Only apply auto-hide on mobile
      if (window.innerWidth >= 768) {
        if (hidden) setHidden(false);
        return;
      }
      const currentY = window.scrollY;
      if (currentY > lastScrollY.current + THRESHOLD) {
        setHidden(true);
      } else if (currentY < lastScrollY.current - 30) {
        setHidden(false);
      }
      lastScrollY.current = currentY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [hidden]);

  return (
    <div
      className="ticker-bar"
      style={{
        position: "sticky",
        top: "var(--nav-h)",
        zIndex: 150,
        height: hidden ? "0px" : "var(--ticker-h, 76px)",
        background: "rgba(8,11,15,0.98)",
        borderBottom: hidden ? "none" : "1px solid var(--color-border, #1E2A38)",
        overflow: "hidden",
        transition: "height 0.35s cubic-bezier(0.16, 1, 0.3, 1), border-bottom 0.2s ease",
        willChange: "height",
      }}
    >
      <div
        ref={containerRef}
        className="tradingview-widget-container"
        style={{ height: "var(--ticker-h, 76px)", width: "100%" }}
      >
        <div
          className="tradingview-widget-container__widget"
          style={{ height: "100%", width: "100%" }}
        />
      </div>
    </div>
  );
}

export const TickerTape = memo(TickerTapeInner);
