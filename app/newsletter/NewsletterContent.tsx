"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { CheckCircle, Bell, TrendingUp, Clock, Eye, BarChart2, Shield } from "lucide-react";
import { EXTERNAL } from "@/lib/constants";

export function NewsletterContent() {
  const [email, setEmail] = useState("");
  const [email2, setEmail2] = useState("");
  const [gdpr, setGdpr] = useState(false);
  const [gdpr2, setGdpr2] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent, emailVal: string) => {
    e.preventDefault();
    if (!emailVal) return;
    
    setLoading(true);
    setError("");
    
    try {
      const res = await fetch(EXTERNAL.newsletterApi, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: emailVal }),
      });
      
      if (res.ok) {
        setSubmitted(true);
      } else {
        setError("A apărut o eroare. Încearcă din nou.");
      }
    } catch {
      setError("A apărut o eroare de rețea. Încearcă din nou.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+var(--ticker-h)+40px)] pb-20">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <span className="text-text-secondary">Newsletter</span>
      </div>

      {/* ── HERO ── */}
      <section className="text-center mb-16" style={{ background: "radial-gradient(ellipse 80% 60% at 50% 0%,rgba(0,212,255,.06),transparent)", padding: "40px 0 60px" }}>
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <span className="inline-flex items-center gap-2 text-[11px] font-bold tracking-[0.12em] uppercase text-green bg-green-dim border border-green-border px-3.5 py-1.5 rounded-full mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-green" style={{ animation: "pulse-dot 1.5s ease-in-out infinite" }} />
            Gratuit · Fără spam · Te dezabonezi oricând
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-[family-name:var(--font-display)] text-[clamp(28px,6vw,52px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-4 max-w-[700px] mx-auto"
        >
          Ce s-a mișcat pe BVB.
          <br />
          <span className="gradient-text">Explicat în 5 minute.</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-[clamp(15px,2vw,17px)] text-text-muted max-w-[500px] mx-auto leading-[1.7] mb-8"
        >
          Fără reclamă, fără clickbait, fără „analize&rdquo; copiate de pe internet. Doar ce a contat săptămâna asta pe piața română și ce urmează.
        </motion.p>

        {/* ── FORM ── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="max-w-[480px] mx-auto text-left"
        >
          {!submitted ? (
            <div className="bg-bg-card border border-border rounded-2xl p-6">
              <h3 className="font-[family-name:var(--font-display)] text-[17px] font-bold mb-1">Abonează-te gratuit</h3>
              <p className="text-[13px] text-text-muted mb-4 leading-relaxed">Primul email marți dimineața. Dezabonare cu un click, oricând.</p>
              
              <form onSubmit={(e) => handleSubmit(e, email)} className="flex gap-2 mb-3 flex-wrap">
                <input
                  type="email"
                  placeholder="adresa@email.ro"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="flex-1 min-w-[200px] px-4 py-3 bg-bg border border-border rounded-lg text-[15px] text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors"
                />
                <button
                  type="submit"
                  disabled={loading || !gdpr}
                  className="btn-glow px-5 py-3 text-sm font-bold bg-accent text-bg rounded-lg hover:opacity-90 transition-all shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? "Se trimite..." : "Abonează-mă →"}
                </button>
              </form>

              {/* GDPR checkbox */}
              <label className="flex gap-2 items-start text-[11px] text-text-muted leading-snug cursor-pointer mb-4">
                <input
                  type="checkbox"
                  checked={gdpr}
                  onChange={(e) => setGdpr(e.target.checked)}
                  className="mt-0.5 shrink-0 accent-accent"
                />
                <span>Sunt de acord cu <Link href="/legal#gdpr" className="text-accent hover:underline">politica de confidențialitate</Link>. Datele mele sunt folosite exclusiv pentru trimiterea newsletter-ului.</span>
              </label>

              {/* Social proof */}
              <div className="flex items-center gap-2.5 pt-3 border-t border-border text-xs text-text-muted">
                <div className="flex">
                  {["IO", "AM", "RD", "CP"].map((initials, i) => (
                    <div key={initials} className="w-7 h-7 rounded-full border-2 border-bg-card flex items-center justify-center text-[11px] font-bold" style={{ marginRight: i < 3 ? "-8px" : 0, background: ["#1A3A5C", "#1A4A3C", "#3A1A4C", "#4C3A1A"][i], zIndex: 4 - i }}>
                      {initials}
                    </div>
                  ))}
                </div>
                <span>Alătură-te primilor investitori abonați</span>
              </div>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center bg-bg-card border border-border rounded-2xl p-6"
            >
              <CheckCircle size={48} className="text-green mx-auto mb-3" />
              <h3 className="font-[family-name:var(--font-display)] text-xl font-bold mb-2">Ești abonat!</h3>
              <p className="text-[15px] text-text-muted">Verifică inbox-ul pentru emailul de confirmare. Primul newsletter vine marți.</p>
            </motion.div>
          )}

          {error && <p className="text-sm text-[var(--color-red)] mt-3 text-center">{error}</p>}
        </motion.div>
      </section>

      {/* ── TIERS: Free vs Premium ── */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(22px,3vw,32px)] font-extrabold text-text text-center mb-2">Ce primești</h2>
        <p className="text-center text-text-muted text-[15px] mb-8">Gratuit acum · Premium în curând</p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {/* FREE */}
          <div className="bg-bg-card border border-border rounded-2xl p-6 relative">
            <span className="absolute top-5 right-5 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-accent-dim text-accent">GRATUIT</span>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold mb-1.5">GhidBursa Free</h3>
            <div className="font-[family-name:var(--font-display)] text-[28px] font-bold mb-4 leading-none">
              <span className="text-sm text-text-muted align-top">RON</span> 0 <span className="text-[13px] text-text-muted font-medium">/lună</span>
            </div>
            <ul className="space-y-2.5 mb-5">
              {[
                "Rezumat săptămânal BVB — ce s-a mișcat, cât și de ce. Trimis în fiecare marți.",
                "Top dividende lunare — acțiunile cu cel mai mare randament anunțat, cu date de plată.",
                "Alertă Fidelis instant — primești email în ziua în care se deschide o nouă emisiune.",
                "Ghid fiscal lunar — termene ANAF, declarații, actualizări legislative pe scurt.",
                "Acces la toate calculatoarele și ghidurile GhidBursa.",
              ].map((text) => (
                <li key={text} className="flex gap-2.5 items-start text-sm leading-snug">
                  <span className="text-green shrink-0 mt-0.5">✓</span>
                  <span className="text-text-secondary">{text}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => { document.querySelector<HTMLInputElement>('input[type="email"]')?.focus(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="w-full py-3 text-sm font-bold bg-accent text-bg rounded-lg hover:opacity-85 transition-opacity cursor-pointer"
            >
              Abonează-mă gratuit →
            </button>
          </div>

          {/* PREMIUM */}
          <div className="bg-bg-card border border-gold-border rounded-2xl p-6 relative" style={{ background: "linear-gradient(135deg,rgba(255,184,0,.05),rgba(255,255,255,.01))" }}>
            <span className="absolute top-5 right-5 text-[10px] font-bold tracking-wider uppercase px-2.5 py-1 rounded bg-gold text-bg">PREMIUM — ÎN CURÂND</span>
            <h3 className="font-[family-name:var(--font-display)] text-xl font-bold mb-1.5">GhidBursa Pro</h3>
            <div className="font-[family-name:var(--font-display)] text-[28px] font-bold mb-3 leading-none text-gold">
              49 <span className="text-sm text-gold align-top">RON</span><span className="text-[13px] text-text-muted font-medium">/lună</span>
            </div>
            <div className="text-[13px] text-gold leading-relaxed mb-4 p-3 rounded-lg border" style={{ background: "rgba(255,184,0,.06)", borderColor: "rgba(255,184,0,.2)" }}>
              Lansare estimată: T2 2026. Abonații free au prioritate la beta.
            </div>
            <ul className="space-y-2.5 mb-5">
              <li className="flex gap-2.5 items-start text-sm"><span className="text-green shrink-0">✓</span><span className="text-text-secondary">Tot ce include Free, plus:</span></li>
              {[
                "Portofoliu model GhidBursa — alocarea recomandată, actualizată lunar.",
                "Analize profunde — 2 rapoarte lunare pe companii BVB cu recomandare.",
                "Alerte tranzacții — notificări când portofoliul model face o mișcare.",
                "Q&A lunar — sesiune de întrebări și răspunsuri exclusive.",
                "Screener cu filtre avansate și watchlist personal.",
              ].map((text) => (
                <li key={text} className="flex gap-2.5 items-start text-sm opacity-50">
                  <span className="text-gold shrink-0">🔒</span>
                  <span className="text-text-secondary">{text}</span>
                </li>
              ))}
            </ul>
            <button
              onClick={() => { document.querySelector<HTMLInputElement>('input[type="email"]')?.focus(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
              className="w-full py-3 text-sm font-bold rounded-lg border cursor-pointer transition-opacity hover:opacity-85"
              style={{ background: "rgba(255,184,0,.1)", borderColor: "rgba(255,184,0,.3)", color: "var(--color-gold)" }}
            >
              Notifică-mă la lansare →
            </button>
          </div>
        </div>
      </section>

      {/* ── EMAIL PREVIEW ── */}
      <section className="mb-16 max-w-3xl mx-auto">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(22px,3vw,32px)] font-extrabold text-text text-center mb-2">Cum arată un newsletter</h2>
        <p className="text-center text-text-muted text-[15px] mb-6">Preview ediția de marți</p>
        
        <div className="bg-bg-card border border-border rounded-2xl overflow-hidden">
          <div className="flex items-center gap-3 px-5 py-4 border-b border-border">
            <span className="w-2.5 h-2.5 rounded-full bg-green" style={{ animation: "pulse-dot 2s ease-in-out infinite" }} />
            <div>
              <div className="font-[family-name:var(--font-display)] text-[15px] font-bold">BVB Săptămânal #12 · 15 Martie 2026</div>
              <div className="text-xs text-text-muted">De la GhidBursa.ro · 3 min lectură</div>
            </div>
          </div>
          <div className="p-5 text-sm leading-[1.8] text-text-secondary/85">
            <h4 className="font-[family-name:var(--font-display)] text-[17px] font-bold text-text mb-1">Bună ziua,</h4>
            <p className="mb-4">Săptămâna a adus volatilitate ridicată pe BVB, cu BET scăzând 1.2% pe fondul îngrijorărilor privind deficitul bugetar.</p>
            <div className="h-px bg-border my-4" />
            <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-accent mb-2">Mișcările săptămânii — BET</div>
            {[
              { ticker: "BET Index", name: "", val: "‑1.2%", cls: "text-[var(--color-red)]" },
              { ticker: "TLV", name: "Banca Transilvania", val: "+2.4%", cls: "text-green" },
              { ticker: "TGN", name: "Transgaz", val: "+1.8%", cls: "text-green" },
              { ticker: "SNP", name: "OMV Petrom", val: "‑0.9%", cls: "text-[var(--color-red)]" },
              { ticker: "DIGI", name: "Digi Communications", val: "‑3.1%", cls: "text-[var(--color-red)]" },
            ].map((r) => (
              <div key={r.ticker} className="flex justify-between items-center py-1.5 border-b border-border/50 last:border-b-0 text-[13px]">
                <span className="font-bold text-accent">{r.ticker}</span>
                <span className="text-text-muted">{r.name}</span>
                <span className={`font-bold ${r.cls}`}>{r.val}</span>
              </div>
            ))}
            <div className="h-px bg-border my-4" />
            <div className="text-[10px] font-bold tracking-[0.1em] uppercase text-accent mb-2">Dividende anunțate săptămâna aceasta</div>
            <div className="flex justify-between items-center py-1.5 border-b border-border/50 text-[13px]">
              <span className="font-bold text-accent">BRD</span><span className="text-text-muted">~7.2% yield · ex-div. 28 April</span><span className="font-bold text-green">Confirmat</span>
            </div>
            <div className="flex justify-between items-center py-1.5 text-[13px]">
              <span className="font-bold text-accent">SFG</span><span className="text-text-muted">~5.1% yield · ex-div. 15 Mai</span><span className="font-bold text-green">Confirmat</span>
            </div>
            <div className="h-px bg-border my-4" />
            <p className="text-xs text-text-muted mt-2">Până săptămâna viitoare,<br /><strong className="text-text">Echipa GhidBursa.ro</strong></p>
          </div>
        </div>
      </section>

      {/* ── WHY GHIDBURSA ── */}
      <section className="mb-16">
        <h2 className="font-[family-name:var(--font-display)] text-[clamp(22px,3vw,32px)] font-extrabold text-text text-center mb-8">De ce GhidBursa?</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-5xl mx-auto">
          {[
            { icon: <BarChart2 size={24} className="text-accent" />, title: "Focusat exclusiv pe BVB", desc: "Nu primești știri globale pe care le găsești oriunde. Totul e filtrat pentru investitorul român." },
            { icon: <Clock size={24} className="text-accent" />, title: "3 minute, nu 30", desc: "Fiecare ediție e scurtă și la obiect. Dacă nu citești în 3 minute, înseamnă că am inclus prea mult." },
            { icon: <Eye size={24} className="text-accent" />, title: "Fără titluri alarmiste", desc: 'Nu scriem "BVB în colaps!" ca să obținem clicuri. Tonul e calm, analitic și onest.' },
            { icon: <Bell size={24} className="text-accent" />, title: "Alerte Fidelis în timp real", desc: "Fidelis se deschide de 2-3 ori pe an. Primești email instant în ziua lansării." },
            { icon: <TrendingUp size={24} className="text-accent" />, title: "Date + context", desc: 'Orice mișcare de preț vine cu o explicație. Nu doar "TLV +2%" ci de ce, și ce înseamnă.' },
            { icon: <Shield size={24} className="text-accent" />, title: "Zero tracking agresiv", desc: "Nu vândem datele tale. Nu ai reclame în email. Nu îți trimitem mesaje la 3 dimineața." },
          ].map((card) => (
            <div key={card.title} className="bg-bg-card border border-border rounded-xl p-5">
              <div className="mb-3">{card.icon}</div>
              <h4 className="font-[family-name:var(--font-display)] text-[15px] font-bold mb-1.5">{card.title}</h4>
              <p className="text-[13px] text-text-muted leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="text-center py-10">
        <h2 className="font-[family-name:var(--font-display)] text-2xl font-extrabold text-text mb-3">Gata să fii la curent cu BVB?</h2>
        <p className="text-text-muted text-[15px] max-w-[420px] mx-auto leading-[1.7] mb-6">
          Gratuit. Fără card. Te dezabonezi cu un click. Primul email — marți dimineața.
        </p>
        <div className="max-w-[400px] mx-auto">
          <form
            onSubmit={(e) => handleSubmit(e, email2)}
            className="flex gap-2 mb-2"
          >
            <input
              type="email"
              placeholder="adresa@email.ro"
              value={email2}
              onChange={(e) => setEmail2(e.target.value)}
              required
              className="flex-1 px-4 py-3 bg-bg-card border border-border rounded-lg text-[15px] text-text placeholder:text-text-muted focus:border-accent focus:outline-none transition-colors"
            />
            <button
              type="submit"
              disabled={loading || !gdpr2}
              className="btn-glow px-5 py-3 text-sm font-bold bg-accent text-bg rounded-lg hover:opacity-90 transition-all shrink-0 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Abonează-mă →
            </button>
          </form>
          <label className="flex gap-2 items-start text-[11px] text-text-muted leading-snug cursor-pointer">
            <input
              type="checkbox"
              checked={gdpr2}
              onChange={(e) => setGdpr2(e.target.checked)}
              className="mt-0.5 shrink-0 accent-accent"
            />
            <span>Sunt de acord cu <Link href="/legal#gdpr" className="text-accent hover:underline">politica de confidențialitate</Link>. Dezabonare oricând.</span>
          </label>
        </div>
      </section>

      {/* ── Disclosure ── */}
      <div className="mt-8 p-4 rounded-xl border border-border text-[12px] text-text-muted leading-relaxed">
        <strong className="text-text-secondary">Transparență afiliere:</strong> unele butoane către brokeri sunt linkuri afiliate. GhidBursa.ro poate primi un comision dacă deschizi cont prin aceste linkuri, fără cost suplimentar pentru tine. Conținutul este informativ și educațional, nu recomandare personalizată de investiții.
      </div>
    </div>
  );
}
