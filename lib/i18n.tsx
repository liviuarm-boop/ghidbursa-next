"use client";

import { createContext, useContext, useState, useCallback, useEffect, type ReactNode } from "react";

export type Locale = "ro" | "en";

// ══════════════════════════════════════════════
// Translation dictionary — full site coverage
// ══════════════════════════════════════════════
const translations: Record<string, Record<Locale, string>> = {
  // ── Navigation ──
  "guides.subtitle": {
    ro: "De la primii pași la strategii avansate — tot ce trebuie să știi despre BVB, dividende, impozitare și instrumente financiare.",
    en: "From first steps to advanced strategies — everything you need to know about BVB, dividends, taxation and financial instruments.",
  },
  "guides.newsletterTitle": { ro: "Vrei să primești ghiduri noi pe email?", en: "Want to receive new guides by email?" },
  "guides.newsletterDesc": { ro: "Abonează-te gratuit și primești notificări când publicăm ghiduri noi.", en: "Subscribe for free and receive notifications when we publish new guides." },
  "nav.brokeri": { ro: "Brokeri", en: "Brokers" },
  "nav.ghiduri": { ro: "Ghiduri", en: "Guides" },
  "nav.screener": { ro: "Screener BVB", en: "BVB Screener" },
  "nav.calculatoare": { ro: "Calculatoare", en: "Calculators" },
  "nav.newsletter": { ro: "Newsletter", en: "Newsletter" },
  "nav.compare": { ro: "Compară brokeri →", en: "Compare brokers →" },
  "nav.menu": { ro: "Meniu", en: "Menu" },

  // ── Footer ──
  "footer.unsubscribe": { ro: "Dezabonare newsletter", en: "Unsubscribe newsletter" },
  "footer.brokeri": { ro: "Brokeri", en: "Brokers" },
  "footer.ghiduri": { ro: "Ghiduri", en: "Guides" },
  "footer.screener": { ro: "Screener BVB", en: "BVB Screener" },
  "footer.calculatoare": { ro: "Calculatoare", en: "Calculators" },
  "footer.newsletter": { ro: "Newsletter", en: "Newsletter" },
  "footer.sentiment": { ro: "Sentiment BVB", en: "BVB Sentiment" },
  "footer.dividende": { ro: "Dividende", en: "Dividends" },
  "footer.glosar": { ro: "Glosar", en: "Glossary" },
  "footer.termeni": { ro: "Termeni", en: "Terms" },
  "footer.disclaimer": { ro: "Disclaimer", en: "Disclaimer" },
  "footer.contact": { ro: "Contact", en: "Contact" },
  "footer.riskDisclaimer": {
    ro: "Investițiile implică riscuri. Conținutul GhidBursa.ro este informativ și nu constituie consultanță financiară. Verificați toate informațiile înainte de a lua decizii de investiție.",
    en: "Investing involves risks. GhidBursa.ro content is informational and does not constitute financial advice. Verify all information before making investment decisions.",
  },

  // ── Cookie consent ──
  "cookie.message": {
    ro: "🍪 Folosim cookie-uri pentru a îmbunătăți experiența ta.",
    en: "🍪 We use cookies to improve your experience.",
  },
  "cookie.privacy": { ro: "Politica de confidențialitate", en: "Privacy policy" },
  "cookie.essential": { ro: "Doar necesare", en: "Essential only" },
  "cookie.accept": { ro: "Accept toate", en: "Accept all" },

  // ── Homepage Hero ──
  "hero.badge": { ro: "100% Independent · Fără PR", en: "100% Independent · No PR" },
  "hero.title1": { ro: "Investește la BVB.", en: "Invest in BVB." },
  "hero.title2": { ro: "Informează-te corect.", en: "Stay informed." },
  "hero.subtitle": {
    ro: "Screener live, comparativ brokeri, ghiduri Fidelis și dividende. Tot ce ai nevoie, gratuit.",
    en: "Live screener, broker comparison, Fidelis guides and dividends. Everything you need, free.",
  },
  "hero.cta1": { ro: "Screener Live →", en: "Live Screener →" },
  "hero.cta2": { ro: "Compară brokeri", en: "Compare brokers" },

  // ── Pain Points ──
  "pain.badge": { ro: "Recunoști vreuna?", en: "Sound familiar?" },
  "pain.title": { ro: "De ce majoritatea pierd bani la bursă", en: "Why most people lose money in the market" },

  // ── Tools Section ──
  "tools.badge": { ro: "INSTRUMENTE · ACCES LIBER", en: "TOOLS · FREE ACCESS" },
  "tools.title1": { ro: "Nu ghici.", en: "Don't guess." },
  "tools.title2": { ro: "Verifică.", en: "Verify." },
  "tools.subtitle": {
    ro: "Șase instrumente construite specific pentru investitorii de pe BVB. Fără înregistrare, toate cu date reale.",
    en: "Six tools built specifically for BVB investors. No registration, all with real data.",
  },

  // ── Brokers Section ──
  "brokers.badge": { ro: "Fără PR · Fără articole plătite", en: "No PR · No paid articles" },
  "brokers.title1": { ro: "Brokerul potrivit", en: "The right broker" },
  "brokers.title2": { ro: "contează.", en: "matters." },
  "brokers.subtitle": {
    ro: "Am analizat piața și selectat brokerii cu cele mai bune condiții. Recomandăm ce am folosi noi înșine.",
    en: "We analyzed the market and selected brokers with the best conditions. We recommend what we'd use ourselves.",
  },
  "brokers.fullCompare": { ro: "Comparativ complet →", en: "Full comparison →" },
  "brokers.seePlatform": { ro: "Vezi platforma →", en: "View platform →" },
  "brokers.readReview": { ro: "Review complet", en: "Full review" },
  "brokers.readReviewAlt": { ro: "Citește review →", en: "Read review →" },
  "brokers.compareAll": { ro: "Comparativ complet brokeri →", en: "Full broker comparison →" },
  "brokers.affiliateNote": {
    ro: "Link-uri de afiliere — poate genera comision. Investițiile implică riscuri.",
    en: "Affiliate links — may generate commission. Investing involves risks.",
  },

  // ── Fear & Greed ──
  "fg.badge": { ro: "EXCLUSIV · CALCULAT ZILNIC", en: "EXCLUSIVE · CALCULATED DAILY" },
  "fg.title": { ro: "Cât de lacom e BVB azi?", en: "How greedy is BVB today?" },
  "fg.subtitle": {
    ro: "Singurul indice de sentiment pentru piața română. Știi în 3 secunde dacă piața e speriată sau euforică.",
    en: "The only sentiment index for the Romanian market. Know in 3 seconds if the market is scared or euphoric.",
  },
  "fg.seeMore": { ro: "Vezi indicele complet →", en: "See full index →" },

  // ── Screener ──
  "screener.badge": { ro: "PREȚURI LIVE · MULTIPLI EVALUAȚI", en: "LIVE PRICES · EVALUATED MULTIPLES" },
  "screener.title1": { ro: "Ce merită cumpărat", en: "What's worth buying" },
  "screener.title2": { ro: "pe BVB azi.", en: "on BVB today." },
  "screener.subtitle": {
    ro: "Filtrează după dividend yield, P/E sau sector. Date live din TradingView + Yahoo Finance.",
    en: "Filter by dividend yield, P/E or sector. Live data from TradingView + Yahoo Finance.",
  },
  "screener.search": { ro: "Ticker sau nume companie...", en: "Ticker or company name..." },
  "screener.sector": { ro: "Toate sectoarele", en: "All sectors" },
  "screener.divMin": { ro: "DIVIDEND MINIM", en: "MIN DIVIDEND" },
  "screener.peMax": { ro: "P/E MAXIM", en: "MAX P/E" },
  "screener.table": { ro: "Tabel", en: "Table" },
  "screener.cards": { ro: "Carduri", en: "Cards" },

  // ── Common ──
  "common.updated": { ro: "Actualizat 2026", en: "Updated 2026" },
  "brokers.count": { ro: "2 brokeri parteneri", en: "2 partner brokers" },
  "brokers.criteria": { ro: "25+ criterii reale", en: "25+ real criteria" },
  "brokers.focus": { ro: "Focus BVB", en: "BVB Focus" },
  "common.home": { ro: "Acasă", en: "Home" },
  "common.tools": { ro: "Instrumente", en: "Tools" },
  "common.guides": { ro: "Ghiduri", en: "Guides" },
  "common.readMore": { ro: "Citește mai mult", en: "Read more" },
  "common.loading": { ro: "Se încarcă...", en: "Loading..." },
  "common.reset": { ro: "Resetează", en: "Reset" },
  "common.search": { ro: "Caută", en: "Search" },
  "common.all": { ro: "Toate", en: "All" },
  "common.confirmed": { ro: "Confirmat", en: "Confirmed" },
  "common.estimated": { ro: "Estimat", en: "Estimated" },
  "common.seeAll": { ro: "Vezi tot →", en: "See all →" },
  "common.dataSource": { ro: "Date actualizate via TradingView", en: "Data updated via TradingView" },
  "common.companies": { ro: "companii", en: "companies" },

  // ── Mobile Bottom Nav ──
  "mobile.home": { ro: "Acasă", en: "Home" },
  "mobile.screener": { ro: "Screener", en: "Screener" },
  "mobile.brokeri": { ro: "Brokeri", en: "Brokers" },
  "mobile.tools": { ro: "Tools", en: "Tools" },
  "mobile.ghiduri": { ro: "Ghiduri", en: "Guides" },

  // ── Back to top ──
  "backToTop": { ro: "Înapoi sus", en: "Back to top" },

  // ── CTA: Telegram ──
  "cta.telegram.title": { ro: "Fii primul care află.", en: "Be the first to know." },
  "cta.telegram.description": {
    ro: "Dividend anunțat, emisiune Fidelis deschisă, date financiare importante — primești notificarea instant pe Telegram. Nu mai ratezi o oportunitate din lipsă de informație.",
    en: "Dividend announced, Fidelis issue open, important financial data — get instant notifications on Telegram. Never miss an opportunity due to lack of information.",
  },
  "cta.telegram.button": { ro: "Urmărește pe Telegram →", en: "Follow on Telegram →" },

  // ── CTA: Final (XTB) ──
  "cta.final.badge": { ro: "0% comision pe BVB", en: "0% commission on BVB" },
  "cta.final.title1": { ro: "Primul pas e", en: "The first step is" },
  "cta.final.title2": { ro: "gratuit și durează 3 minute.", en: "free and takes 3 minutes." },
  "cta.final.description": {
    ro: "Deschizi cont la XTB, primești €100.000 demo pentru practică, și poți cumpăra primele acțiuni BVB fără comision.",
    en: "Open an XTB account, get a €100,000 demo for practice, and buy your first BVB stocks with zero commission.",
  },
  "cta.final.button1": { ro: "Vezi platforma XTB →", en: "View XTB platform →" },
  "cta.final.button2": { ro: "Compară toți brokerii", en: "Compare all brokers" },
  "cta.final.disclaimer": {
    ro: "Investițiile implică riscuri, inclusiv pierderea capitalului investit. Nu constituie consultanță financiară. Link afiliere.",
    en: "Investing involves risks, including loss of invested capital. Not financial advice. Affiliate link.",
  },

  // ── Newsletter Section ──
  "nl.badge": { ro: "Gratuit · O dată pe săptămână", en: "Free · Once a week" },
  "nl.title1": { ro: "Ce s-a mișcat pe BVB.", en: "What moved on BVB." },
  "nl.title2": { ro: "Explicat în 5 minute.", en: "Explained in 5 minutes." },
  "nl.subtitle": {
    ro: "Fără zgomot, fără clickbait. Exact ce a contat săptămâna asta pe piață și ce înseamnă pentru portofoliul tău.",
    en: "No noise, no clickbait. Exactly what mattered this week on the market and what it means for your portfolio.",
  },
  "nl.placeholder": { ro: "emailul@tau.ro", en: "your@email.com" },
  "nl.submit": { ro: "Abonează-te gratuit", en: "Subscribe free" },
  "nl.sending": { ro: "Se trimite...", en: "Sending..." },
  "nl.success": { ro: "Abonat cu succes! Verifică inbox-ul.", en: "Subscribed! Check your inbox." },
  "nl.errorInvalid": { ro: "Introdu o adresă de email validă.", en: "Enter a valid email address." },
  "nl.errorGeneric": { ro: "Eroare. Încearcă din nou.", en: "Error. Please try again." },
  "nl.errorConnection": { ro: "Eroare de conexiune. Încearcă din nou.", en: "Connection error. Please try again." },
  "nl.tag1": { ro: "Rezumat BVB săptămânal", en: "Weekly BVB summary" },
  "nl.tag2": { ro: "Alerte Fidelis", en: "Fidelis alerts" },
  "nl.tag3": { ro: "Dividende BVB", en: "BVB dividends" },
  "nl.stat1num": { ro: "100%", en: "100%" },
  "nl.stat1label": { ro: "Gratuit, oricând dezabonare", en: "Free, unsubscribe anytime" },
  "nl.stat2num": { ro: "1×", en: "1×" },
  "nl.stat2label": { ro: "Pe săptămână, fără spam", en: "Per week, no spam" },
  "nl.stat3num": { ro: "BVB", en: "BVB" },
  "nl.stat3label": { ro: "Focusat pe piața română", en: "Focused on the Romanian market" },

  // ── Guides Section ──
  "guides.badge": { ro: "Gratuite · Fără cont", en: "Free · No account needed" },
  "guides.title": { ro: "Informația care face diferența.", en: "The information that makes the difference." },
  "guides.seeAll": { ro: "Toate ghidurile →", en: "All guides →" },
  "guides.read": { ro: "Citește", en: "Read" },

  // ── Screener table columns & UI ──
  "screener.col.company": { ro: "Companie", en: "Company" },
  "screener.col.sector": { ro: "Sector", en: "Sector" },
  "screener.col.price": { ro: "Preț", en: "Price" },
  "screener.col.change": { ro: "Variație", en: "Change" },
  "screener.col.cap": { ro: "Capitalizare", en: "Mkt Cap" },
  "screener.col.actions": { ro: "Acțiuni", en: "Actions" },
  "screener.openTradingView": { ro: "Deschide în TradingView", en: "Open in TradingView" },
  "screener.openYahoo": { ro: "Deschide în Yahoo Finance", en: "Open in Yahoo Finance" },
  "screener.ctaXTB": { ro: "XTB — cont gratuit →", en: "XTB — free account →" },
  "screener.dataNoteLink": { ro: "Verificați datele oficiale pe", en: "Verify official data at" },
  "screener.dataNoteAfter": { ro: "înainte de orice decizie.", en: "before any decision." },
  "screener.brokerCTA.title": { ro: "Gata să investești?", en: "Ready to invest?" },
  "screener.brokerCTA.subtitle": { ro: "XTB — 0% comision pe acțiunile BVB. Cont gratuit în 5 minute.", en: "XTB — 0% commission on BVB stocks. Free account in 5 minutes." },

  // ── Common extras ──
  "common.avgDiv": { ro: "Div. mediu", en: "Avg. div." },
  "common.avgPE": { ro: "P/E mediu", en: "Avg. P/E" },
  "common.noResults": { ro: "Niciun rezultat", en: "No results" },
  "common.noResultsDesc": { ro: "Nicio companie nu corespunde filtrelor selectate.", en: "No company matches the selected filters." },
  "common.resetFilters": { ro: "Resetează filtrele", en: "Reset filters" },
  "common.livePrice": { ro: "Date live:", en: "Live data:" },
  "common.livePriceDesc": { ro: "Prețurile sunt orientative. ", en: "Prices are indicative. " },
  "common.notFinancialAdvice": { ro: " Nu constituie consultanță financiară.", en: " Not financial advice." },
  "common.financialIndicators": { ro: "Indicatori financiari", en: "Financial indicators" },
  "common.pe": { ro: "P/E (Price/Earnings)", en: "P/E (Price/Earnings)" },
  "common.peDesc": { ro: "Câți ani de profit e prețul acțiunii. Sub 10x e ieftin, peste 20x e scump — în context BVB.", en: "How many years of profit the stock price represents. Below 10x is cheap, above 20x is expensive — in BVB context." },
  "common.divYield": { ro: "Dividend Yield", en: "Dividend Yield" },
  "common.divYieldDesc": { ro: "Dividendul anual ca % din prețul acțiunii. Un yield de 5-8% e atractiv pe BVB.", en: "Annual dividend as % of stock price. A yield of 5-8% is attractive on BVB." },
  "common.roe": { ro: "ROE (Return on Equity)", en: "ROE (Return on Equity)" },
  "common.roeDesc": { ro: "Cât profit generează compania din capitalul propriu. Peste 15% e considerat bun.", en: "How much profit the company generates from equity. Above 15% is considered good." },
  "common.pb": { ro: "P/B (Price/Book)", en: "P/B (Price/Book)" },
  "common.pbDesc": { ro: "Prețul față de valoarea contabilă. Sub 1x poate indica o acțiune subevaluată.", en: "Price vs. book value. Below 1x may indicate an undervalued stock." },
  "common.transparency": { ro: "Transparență:", en: "Transparency:" },
  "common.transparencyDesc": { ro: "unele butoane sunt linkuri afiliate. GhidBursa.ro poate primi un comision dacă deschizi cont prin aceste linkuri, fără cost suplimentar.", en: "some buttons are affiliate links. GhidBursa.ro may receive a commission if you open an account through these links, at no extra cost to you." },

  // ── Footer section headers & tagline ──
  "footer.tagline": { ro: "Sursa ta independentă de informații pentru piața de capital din România. Analize, instrumente și ghiduri pentru investitori.", en: "Your independent source of information about the Romanian capital market. Analysis, tools and guides for investors." },
  "footer.nav": { ro: "Navigație", en: "Navigation" },
  "footer.legal": { ro: "Legal", en: "Legal" },
  "footer.support": { ro: "Suport", en: "Support" },

  // ── Screener Preview (Mini Screener) ──
  "miniScreener.badge": { ro: "Prețuri live · Date zilnice", en: "Live prices · Daily data" },
  "miniScreener.title1": { ro: "Toate acțiunile BVB,", en: "All BVB stocks," },
  "miniScreener.title2": { ro: "filtrate în 10 secunde.", en: "filtered in 10 seconds." },
  "miniScreener.subtitle": {
    ro: "P/E, dividend yield, capitalizare. Filtrezi după sector sau randament și găsești ce cauți instant.",
    en: "P/E, dividend yield, market cap. Filter by sector or yield and find what you need instantly.",
  },
  "miniScreener.fullBtn": { ro: "Screener complet →", en: "Full screener →" },
  "miniScreener.header": { ro: "Top acțiuni BVB", en: "Top BVB stocks" },
  "miniScreener.footerBtn": { ro: "Vezi toate 20 companii cu filtre →", en: "See all 20 companies with filters →" },
};

// ── Nav link keys mapping ──
export const NAV_LINK_KEYS: Record<string, string> = {
  "/brokeri": "nav.brokeri",
  "/ghiduri": "nav.ghiduri",
  "/screener": "nav.screener",
  "/calculatoare": "nav.calculatoare",
  "/newsletter": "nav.newsletter",
};

interface I18nContextType {
  locale: Locale;
  setLocale: (l: Locale) => void;
  t: (key: string) => string;
}

const I18nContext = createContext<I18nContextType>({
  locale: "ro",
  setLocale: () => {},
  t: (key) => key,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>("ro");

  useEffect(() => {
    const saved = localStorage.getItem("ghidbursa-lang") as Locale;
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (saved === "en" || saved === "ro") setLocaleState(saved);
  }, []);

  const setLocale = useCallback((l: Locale) => {
    setLocaleState(l);
    localStorage.setItem("ghidbursa-lang", l);
    document.documentElement.lang = l;
  }, []);

  const t = useCallback(
    (key: string): string => {
      const entry = translations[key];
      if (!entry) return key;
      return entry[locale] || entry.ro || key;
    },
    [locale]
  );

  return (
    <I18nContext.Provider value={{ locale, setLocale, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  return useContext(I18nContext);
}

/**
 * Language toggle button — switches between RO / EN.
 * Designed to be placed in the navbar.
 */
export function LanguageToggle() {
  const { locale, setLocale } = useI18n();

  return (
    <button
      onClick={() => setLocale(locale === "ro" ? "en" : "ro")}
      className="flex items-center gap-1 px-2.5 py-1.5 text-xs font-bold rounded-lg border border-border hover:border-accent-border transition-colors cursor-pointer"
      title={locale === "ro" ? "Switch to English" : "Schimbă în Română"}
    >
      <span className={locale === "ro" ? "text-accent" : "text-text-muted"}>RO</span>
      <span className="text-text-muted">/</span>
      <span className={locale === "en" ? "text-accent" : "text-text-muted"}>EN</span>
    </button>
  );
}
