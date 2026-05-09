"use client";

import { Globe } from "lucide-react";
import { useI18n } from "@/lib/i18n";

/**
 * Shown to English-language users on article pages that don't have full EN translation.
 * Provides context and a way to switch back to Romanian.
 */
export function LanguageNotice() {
  const { locale, setLocale } = useI18n();
  if (locale !== "en") return null;

  return (
    <div className="mb-8 flex items-start gap-3 p-4 rounded-xl border border-accent-border/40 text-sm"
         style={{ background: "rgba(0,212,255,0.04)" }}>
      <Globe size={16} className="text-accent shrink-0 mt-0.5" />
      <div className="flex-1">
        <span className="font-bold text-accent">English reader: </span>
        <span className="text-text-secondary">
          This article is written in Romanian — it covers topics specific to Romanian investors and the BVB stock exchange.
          All tools (screener, calculators, broker comparison) are fully translated.
        </span>
        {" "}
        <button
          onClick={() => setLocale("ro")}
          className="text-accent font-bold hover:underline cursor-pointer"
        >
          Switch to Romanian →
        </button>
      </div>
    </div>
  );
}
