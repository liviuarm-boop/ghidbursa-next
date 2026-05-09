"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Mail, Shield, BookOpen, ExternalLink } from "lucide-react";
import { EXTERNAL } from "@/lib/constants";
import { useI18n } from "@/lib/i18n";

export function DespreContent() {
  const { locale } = useI18n();
  const ro = locale !== "en";

  const cards = ro
    ? [
        { icon: BookOpen, title: "Educație", desc: "Ghiduri complete, actualizate, în limba română. De la începători la avansați." },
        { icon: Shield, title: "Independență", desc: "Recenziile reflectă experiența reală. Nu scriem articole plătite." },
        { icon: Mail, title: "Transparență", desc: "Link-urile de afiliere sunt marcate clar. Explicăm cum ne finanțăm." },
      ]
    : [
        { icon: BookOpen, title: "Education", desc: "Comprehensive, up-to-date guides for the Romanian market. From beginners to advanced investors." },
        { icon: Shield, title: "Independence", desc: "Our reviews reflect real experience. We don't write paid articles." },
        { icon: Mail, title: "Transparency", desc: "Affiliate links are clearly marked. We explain how we fund the platform." },
      ];

  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">
          {ro ? "Acasă" : "Home"}
        </Link>
        <span>›</span>
        <span className="text-text-secondary">{ro ? "Despre noi" : "About us"}</span>
      </div>

      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-2xl mb-12">
        <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-5">
          {ro ? "Despre " : "About "}<span className="gradient-text">GhidBursa.ro</span>
        </h1>
        <p className="text-base text-text-secondary leading-[1.8] mb-4">
          {ro
            ? "GhidBursa.ro este o platformă independentă de educație financiară dedicată investitorilor români. Oferim ghiduri practice, comparații de brokeri, instrumente gratuite și știri relevante pentru investitorii de pe Bursa de Valori București (BVB)."
            : "GhidBursa.ro is an independent financial education platform for Romanian investors. We provide practical guides, broker comparisons, free tools and relevant analysis for investors on the Bucharest Stock Exchange (BVB)."}
        </p>
        <p className="text-base text-text-secondary leading-[1.8]">
          {ro
            ? "Nu suntem consultanți financiari autorizați. Nu oferim sfaturi personalizate de investiții. Tot conținutul este informativ și educațional."
            : "We are not licensed financial advisors. We do not provide personalized investment advice. All content is informational and educational."}
        </p>
      </motion.div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
        {cards.map(item => (
          <motion.div key={item.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="premium-card p-6">
            <item.icon size={24} className="text-accent mb-4" />
            <h3 className="font-[family-name:var(--font-display)] font-bold text-text mb-2">{item.title}</h3>
            <p className="text-sm text-text-secondary leading-[1.6]">{item.desc}</p>
          </motion.div>
        ))}
      </div>

      <div className="max-w-2xl space-y-8">
        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mb-3">
            {ro ? "Cum ne finanțăm?" : "How do we fund ourselves?"}
          </h2>
          <p className="text-base text-text-secondary leading-[1.8]">
            {ro
              ? "GhidBursa.ro folosește link-uri de afiliere pentru XTB și Plus500. Dacă deschizi un cont prin link-ul nostru, putem primi un comision — fără cost suplimentar pentru tine. Aceasta nu influențează recenziile sau recomandările noastre. Trading 212, Interactive Brokers și eToro sunt recenzate editorial, fără afiliere."
              : "GhidBursa.ro uses affiliate links for XTB and Plus500. If you open an account through our link, we may receive a commission — at no extra cost to you. This does not influence our reviews or recommendations. Trading 212, Interactive Brokers and eToro are reviewed editorially, without affiliate relationships."}
          </p>
        </div>

        <div>
          <h2 className="font-[family-name:var(--font-display)] text-xl font-bold text-text mb-3">
            {ro ? "Contact" : "Contact"}
          </h2>
          <div className="bg-bg-card border border-border rounded-xl p-6">
            <p className="text-sm text-text-secondary mb-3">
              {ro ? "Pentru întrebări, sugestii sau colaborări:" : "For questions, suggestions or partnerships:"}
            </p>
            <a href="mailto:contact@ghidbursa.ro" className="inline-flex items-center gap-2 text-accent font-bold hover:underline">
              <Mail size={16} /> contact@ghidbursa.ro
            </a>
            <div className="mt-4">
              <a href={EXTERNAL.telegram} target="_blank" rel="noopener" className="inline-flex items-center gap-2 text-sm text-text-muted hover:text-accent transition-colors">
                <ExternalLink size={14} /> Telegram: @GhidBursa
              </a>
            </div>
          </div>
        </div>

        <div className="bg-bg-card border border-border rounded-lg p-4 text-xs text-text-muted leading-[1.6]">
          <strong>{ro ? "Disclaimer:" : "Disclaimer:"}</strong>{" "}
          {ro
            ? "Conținutul GhidBursa.ro este informativ și nu constituie consultanță financiară. Investițiile implică riscuri, inclusiv pierderea capitalului. Verificați informațiile înainte de a lua decizii de investiție."
            : "GhidBursa.ro content is informational and does not constitute financial advice. Investing involves risks, including loss of capital. Verify information before making investment decisions."}
        </div>
      </div>
    </div>
  );
}
