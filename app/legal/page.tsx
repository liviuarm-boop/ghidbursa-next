import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Termeni și Condiții · Disclaimer | GhidBursa.ro",
  description: "Termeni de utilizare, disclaimer și politica de confidențialitate GhidBursa.ro.",
};

export default function LegalPage() {
  return (
    <div className="section-inner pt-[calc(var(--nav-h)+40px)] pb-20 max-w-3xl">
      <div className="flex items-center gap-2 text-xs text-text-muted mb-6 pt-4">
        <Link href="/" className="hover:text-accent transition-colors">Acasă</Link>
        <span>›</span>
        <span className="text-text-secondary">Legal</span>
      </div>

      <h1 className="font-[family-name:var(--font-display)] text-[clamp(28px,4vw,42px)] font-extrabold leading-[1.1] text-text mb-10">
        Termeni și <span className="gradient-text">informații legale</span>
      </h1>

      <div className="space-y-10 text-base text-text-secondary leading-[1.8]">
        <section id="termeni">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-4">Termeni de utilizare</h2>
          <p>Prin accesarea și utilizarea site-ului GhidBursa.ro, acceptați acești termeni. Conținutul este oferit &quot;as is&quot;, fără garanții de niciun fel.</p>
          <p className="mt-3">Nu suntem autorizați ca firmă de investiții sau consultanți financiari. Tot conținutul publicat pe GhidBursa.ro are scop educativ și informativ.</p>
        </section>

        <section id="disclaimer">
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-4">Disclaimer investiții</h2>
          <div className="bg-bg-card border border-border rounded-xl p-6 text-sm">
            <p><strong className="text-text">Investițiile implică riscuri, inclusiv pierderea capitalului investit.</strong></p>
            <p className="mt-3">Conținutul GhidBursa.ro nu constituie sfat de investiții, recomandare financiară sau îndrumare profesională. Deciziile de investiție sunt responsabilitatea exclusivă a utilizatorului.</p>
            <p className="mt-3">Performanțele trecute ale instrumentelor financiare menționate nu garantează rezultate viitoare.</p>
          </div>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-4">Link-uri de afiliere</h2>
          <p>GhidBursa.ro conține link-uri de afiliere pentru brokerii XTB și Plus500. Dacă deschideți un cont prin aceste link-uri, putem primi un comision — fără cost suplimentar pentru dumneavoastră.</p>
          <p className="mt-3">Aceste relații de afiliere nu influențează conținutul editorial, recenziile sau recomandările noastre. Brokerii Trading 212, Interactive Brokers și eToro sunt recenzați editorial, fără afiliere.</p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-4">Confidențialitate</h2>
          <p>GhidBursa.ro nu colectează date personale în afara celor furnizate voluntar prin formularul de newsletter. Datele de email sunt stocate securizat și nu sunt partajate cu terți.</p>
          <p className="mt-3">Dezabonarea de la newsletter este disponibilă instant prin link-ul din fiecare email.</p>
        </section>

        <section>
          <h2 className="font-[family-name:var(--font-display)] text-2xl font-bold text-text mb-4">Contact</h2>
          <p>Pentru orice întrebare legată de acești termeni: <a href="mailto:contact@ghidbursa.ro" className="text-accent hover:underline">contact@ghidbursa.ro</a></p>
        </section>
      </div>
    </div>
  );
}
