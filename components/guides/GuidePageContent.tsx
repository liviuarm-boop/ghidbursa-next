"use client";

import { motion } from "framer-motion";
import Link from "next/link";

interface GuideData {
  title: string;
  category: string;
  categoryColor: "accent" | "green" | "gold";
  readTime: string;
  sections: { id: string; title: string; content: string }[];
  keyPoints?: string[];
  disclaimer?: string;
}

const tagMap = { accent: "tag-accent", green: "tag-green", gold: "tag-gold" };

export function GuidePageContent({ data }: { data: GuideData }) {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12 items-start pt-4">
        <main>
          <div className="flex items-center gap-2 text-xs text-text-muted mb-6">
            <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
            <span>›</span>
            <Link href="/ghiduri" className="hover:text-accent transition-colors">Ghiduri</Link>
            <span>›</span>
            <span className="text-text-secondary">{data.title}</span>
          </div>

          <span className={`inline-block tag ${tagMap[data.categoryColor]} mb-5`}>{data.category}</span>

          <motion.h1 initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,44px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-text mb-5">
            {data.title}
          </motion.h1>

          <div className="flex items-center gap-5 text-[13px] text-text-muted py-5 border-y border-border mb-10">
            <span>Actualizat: 2026</span>
            <span>{data.readTime}</span>
            <span>Echipa GhidBursa</span>
          </div>

          {data.keyPoints && (
            <div className="bg-accent-dim/30 border border-accent-border/30 rounded-xl p-6 mb-10">
              <h3 className="font-[family-name:var(--font-display)] font-bold text-sm text-accent mb-3">Puncte cheie</h3>
              <ul className="space-y-2">
                {data.keyPoints.map((p) => (
                  <li key={p} className="flex gap-2.5 text-sm text-text-secondary"><span className="text-accent font-bold shrink-0">→</span>{p}</li>
                ))}
              </ul>
            </div>
          )}

          {data.sections.map((sec) => (
            <div key={sec.id}>
              <h2 id={sec.id} className="font-[family-name:var(--font-display)] text-[24px] font-bold text-text pt-8 border-t border-border mt-8 mb-4">{sec.title}</h2>
              <p className="text-base text-text-secondary/85 leading-[1.8] mb-4 whitespace-pre-line">{sec.content}</p>
            </div>
          ))}

          {data.disclaimer && (
            <div className="mt-10 bg-bg-card border border-border rounded-lg p-4 text-xs text-text-muted leading-[1.6]">{data.disclaimer}</div>
          )}

          <div className="mt-10 flex gap-3 flex-wrap">
            <Link href="/ghiduri" className="inline-flex items-center px-5 py-2.5 text-sm font-bold rounded-xl border border-border text-text hover:border-accent-border transition-all">← Toate ghidurile</Link>
            <Link href="/newsletter" className="btn-glow inline-flex items-center px-5 py-2.5 text-sm font-bold bg-accent text-bg rounded-xl hover:bg-accent/90 transition-all">Primește ghiduri noi pe email →</Link>
          </div>
        </main>

        <aside className="hidden lg:flex flex-col gap-6 sticky top-[100px]">
          <div className="bg-bg-card border border-border rounded-2xl p-6">
            <h4 className="font-[family-name:var(--font-display)] text-sm font-bold text-text mb-4">Cuprins</h4>
            <ul className="space-y-2">
              {data.sections.map((s) => (
                <li key={s.id}><a href={`#${s.id}`} className="flex items-center gap-2 text-[13px] text-text-muted hover:text-accent transition-colors"><span className="w-1 h-1 bg-border rounded-full shrink-0" />{s.title}</a></li>
              ))}
            </ul>
          </div>
        </aside>
      </div>
    </div>
  );
}
