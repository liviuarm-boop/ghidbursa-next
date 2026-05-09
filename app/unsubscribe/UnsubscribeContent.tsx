"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Mail, XCircle } from "lucide-react";
import { EXTERNAL } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

export function UnsubscribeContent() {
  const { locale } = useI18n();
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const ro = locale !== "en";

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setLoading(true);
    setError("");

    try {
      const res = await fetch(EXTERNAL.unsubscribeApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (res.ok) {
        setSuccess(true);
      } else {
        const data = await res.json().catch(() => ({}));
        setError(
          data?.message ||
          (ro
            ? "A apărut o eroare. Adresa poate că nu există în baza de date."
            : "An error occurred. The address may not exist in our database.")
        );
      }
    } catch {
      setError(
        ro
          ? "Eroare de conexiune. Încearcă din nou."
          : "Connection error. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+var(--ticker-h)+40px)] pb-20">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">
          {ro ? "Acasă" : "Home"}
        </Link>
        <span>›</span>
        <span className="text-text-secondary">
          {ro ? "Dezabonare" : "Unsubscribe"}
        </span>
      </div>

      <div className="max-w-lg mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="w-16 h-16 rounded-2xl bg-bg-card border border-border flex items-center justify-center mx-auto mb-5">
            <Mail size={28} className="text-text-muted" />
          </div>
          <h1 className="font-[family-name:var(--font-display)] text-[clamp(24px,4vw,36px)] font-extrabold text-text mb-3">
            {ro ? "Dezabonare newsletter" : "Unsubscribe from newsletter"}
          </h1>
          <p className="text-text-secondary leading-[1.7]">
            {ro
              ? "Introdu adresa de email cu care ești abonat și te vom scoate din lista noastră instant."
              : "Enter the email address you subscribed with and we'll remove you from our list instantly."}
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {!success ? (
            <motion.div
              key="form"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="bg-bg-card border border-border rounded-2xl p-8"
            >
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold tracking-[0.08em] uppercase text-text-muted mb-2">
                    {ro ? "Adresa de email" : "Email address"}
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={ro ? "adresa@email.ro" : "your@email.com"}
                    required
                    className="w-full px-4 py-3 bg-bg border border-border rounded-xl text-[15px] text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors"
                  />
                </div>

                {error && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-red-dim/10 border border-red-dim text-sm text-[var(--color-red)]">
                    <XCircle size={16} className="shrink-0 mt-0.5" />
                    <span>{error}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading || !email}
                  className="w-full py-3.5 text-sm font-bold bg-accent text-bg rounded-xl hover:opacity-90 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading
                    ? (ro ? "Se procesează..." : "Processing...")
                    : (ro ? "Dezabonează-mă →" : "Unsubscribe me →")}
                </button>
              </form>

              <div className="mt-6 pt-6 border-t border-border text-center">
                <p className="text-xs text-text-muted leading-relaxed">
                  {ro
                    ? "Alternativ, apasă pe linkul de dezabonare din orice email primit de la noi."
                    : "Alternatively, click the unsubscribe link in any email you received from us."}
                </p>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="success"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-bg-card border border-green-border rounded-2xl p-8 text-center"
            >
              <CheckCircle size={52} className="text-green mx-auto mb-4" />
              <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mb-2">
                {ro ? "Dezabonat cu succes!" : "Successfully unsubscribed!"}
              </h2>
              <p className="text-text-secondary leading-[1.7] mb-6">
                {ro
                  ? `Adresa ${email} a fost eliminată din lista noastră. Nu vei mai primi emailuri de la GhidBursa.ro.`
                  : `The address ${email} has been removed from our list. You will no longer receive emails from GhidBursa.ro.`}
              </p>
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold border border-border rounded-xl hover:border-accent-border transition-colors"
              >
                {ro ? "← Înapoi acasă" : "← Back home"}
              </Link>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-8 text-center">
          <p className="text-xs text-text-muted">
            {ro
              ? "Ai revenit? Te poți "
              : "Changed your mind? You can "}
            <Link href="/newsletter" className="text-accent hover:underline font-bold">
              {ro ? "reabona oricând" : "resubscribe anytime"}
            </Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
