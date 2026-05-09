"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { EXTERNAL } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

export function NewsletterSection() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setErrorMsg(t("nl.errorInvalid"));
      setStatus("error");
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch(EXTERNAL.newsletterApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus("success");
      } else {
        setErrorMsg(data.error || t("nl.errorGeneric"));
        setStatus("error");
      }
    } catch {
      setErrorMsg(t("nl.errorConnection"));
      setStatus("error");
    }
  }

  return (
    <section className="py-[var(--spacing-section)]">
      <div className="section-inner">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative bg-gradient-to-br from-accent-dim/40 to-green-dim/20 border border-accent-border rounded-3xl overflow-hidden"
        >
          {/* Decorative orb */}
          <div className="absolute -top-10 -right-10 w-[200px] h-[200px] rounded-full bg-gradient-to-br from-green/10 to-transparent pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-10 items-center p-[clamp(32px,4vw,56px)]">
            {/* Left: Form */}
            <div>
              <span className="tag tag-green mb-3.5">{t("nl.badge")}</span>
              <h2 className="font-[family-name:var(--font-display)] text-[clamp(22px,3vw,36px)] font-extrabold leading-[1.15] tracking-[-0.02em] text-text mb-3">
                {t("nl.title1")}
                <br />
                {t("nl.title2")}
              </h2>
              <p className="text-[15px] text-text-secondary leading-[1.7] mb-6 max-w-[440px]">
                {t("nl.subtitle")}
              </p>

              {status === "success" ? (
                <div className="text-green text-sm font-semibold flex items-center gap-2">
                  <span>✓</span> {t("nl.success")}
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex gap-2 flex-wrap" id="nl-form-home">
                  <label htmlFor="nl-email-home" className="sr-only">
                    {t("nl.placeholder")}
                  </label>
                  <input
                    id="nl-email-home"
                    type="email"
                    placeholder={t("nl.placeholder")}
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    className="flex-1 min-w-[220px] bg-bg/60 border border-border rounded-xl text-text px-4 py-3 text-[15px] font-[family-name:var(--font-body)] outline-none focus:border-accent transition-colors placeholder:text-text-muted"
                  />
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="inline-flex items-center justify-center px-6 py-3 text-sm font-bold rounded-xl bg-accent text-bg hover:bg-accent/90 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
                    id="nl-btn-home"
                  >
                    {status === "sending" ? t("nl.sending") : t("nl.submit")}
                  </button>
                </form>
              )}

              {status === "error" && (
                <p className="text-red text-xs mt-2">{errorMsg}</p>
              )}

              <div className="flex gap-2 flex-wrap mt-4">
                <span className="tag tag-accent">{t("nl.tag1")}</span>
                <span className="tag tag-gold">{t("nl.tag2")}</span>
                <span className="tag tag-green">{t("nl.tag3")}</span>
              </div>
            </div>

            {/* Right: Stats */}
            <div className="hidden md:flex flex-col gap-5 min-w-[200px]">
              {[
                { num: t("nl.stat1num"), label: t("nl.stat1label") },
                { num: t("nl.stat2num"), label: t("nl.stat2label") },
                { num: t("nl.stat3num"), label: t("nl.stat3label") },
              ].map((stat) => (
                <div key={stat.label} className="flex flex-col gap-1">
                  <span className="font-[family-name:var(--font-display)] text-[28px] font-extrabold text-text leading-none">
                    {stat.num}
                  </span>
                  <span className="text-xs text-text-muted">{stat.label}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
