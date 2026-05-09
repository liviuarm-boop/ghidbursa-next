"use client";

import Link from "next/link";
import { useI18n } from "@/lib/i18n";


export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-border bg-bg-raised backdrop-blur-md">
      <div className="section-inner py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Col 1: Branding */}
          <div className="flex flex-col gap-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-xl font-bold font-[family-name:var(--font-display)] w-fit"
            >
              <span className="text-text">
                Ghid<span className="text-accent">Bursa</span>.ro
              </span>
            </Link>
            <p className="text-sm text-text-secondary leading-relaxed max-w-xs">
              {t("footer.tagline")}
            </p>
            <div className="flex items-center gap-4">
              <a href="https://t.me/ghidbursa" target="_blank" rel="noopener noreferrer" className="btn-glow inline-flex items-center gap-2 px-4 py-2 text-xs font-bold bg-accent text-bg rounded-lg hover:bg-accent/90 transition-all">
                Telegram
              </a>
            </div>
          </div>

          {/* Col 2: Sitemap */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-text mb-2">{t("footer.nav")}</h4>
            <div className="flex flex-col gap-2.5">
              <Link href="/screener" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.screener")}</Link>
              <Link href="/brokeri" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.brokeri")}</Link>
              <Link href="/ghiduri" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.ghiduri")}</Link>
              <Link href="/calculatoare" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.calculatoare")}</Link>
              <Link href="/fear-greed" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.sentiment")}</Link>
            </div>
          </div>

          {/* Col 3: Legal */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-text mb-2">{t("footer.legal")}</h4>
            <div className="flex flex-col gap-2.5">
              <Link href="/legal#termeni" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.termeni")}</Link>
              <Link href="/legal#disclaimer" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.disclaimer")}</Link>
              <Link href="/despre-noi" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.contact")}</Link>
              <Link href="/unsubscribe" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.unsubscribe")}</Link>
            </div>
          </div>

          {/* Col 4: Support */}
          <div className="flex flex-col gap-4">
            <h4 className="text-xs font-bold uppercase tracking-widest text-text mb-2">{t("footer.support")}</h4>
            <div className="flex flex-col gap-2.5">
              <Link href="/newsletter" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.newsletter")}</Link>
              <Link href="/glosar" className="text-sm text-text-secondary hover:text-accent transition-colors">{t("footer.glosar")}</Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row sm:items-center justify-between gap-6">
          <span className="text-xs text-text-muted">© 2026 GhidBursa.ro</span>
          <p className="text-xs text-text-muted leading-relaxed max-w-2xl text-center sm:text-right">
            {t("footer.riskDisclaimer")}
          </p>
        </div>
      </div>
    </footer>
  );
}
